
import { useEffect, useRef, useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

import { auth } from "../../../firebase/firebase";
import { listenDoctors } from "../../../services/doctorService";
import { createAppointment } from "../../../services/appointmentService";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import AppointmentBanner from "./components/AppointmentBanner/AppointmentBanner";
import AppointmentIntro from "./components/AppointmentIntro/AppointmentIntro";
import PhoneVerification from "./components/PhoneVerification/PhoneVerification";
import PatientProfileForm from "./components/PatientProfileForm/PatientProfileForm";
import DoctorSelection from "./components/DoctorSelection/DoctorSelection";
import LocationSelection from "./components/LocationSelection/LocationSelection";
import CommonSlotBooking from "./components/CommonSlotBooking/CommonSlotBooking";
import AppointmentConfirmation from "./components/AppointmentConfirmation/AppointmentConfirmation";
import BookingSuccess from "./components/BookingSuccess/BookingSuccess";

import "./BookAppointment.css";

export default function BookAppointment() {

    const [step, setStep] = useState("intro");

    const [doctorsData, setDoctorsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [doctorError, setDoctorError] = useState("");

    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [otpSent, setOtpSent] = useState(false);
    const [otpError, setOtpError] = useState("");

    const [sendingOtp, setSendingOtp] = useState(false);
    const [verifyingOtp, setVerifyingOtp] = useState(false);

    const confirmationResult = useRef(null);
    const recaptchaVerifier = useRef(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        dob: "",
        gender: "",
        phone: ""
    });

    const [isBooking, setIsBooking] = useState(false);
    const [bookingError, setBookingError] = useState("");
    const [appointmentId, setAppointmentId] = useState("");

    // Load doctors only once
    useEffect(() => {

        const unsubscribe = listenDoctors(
            (doctors) => {
                setDoctorsData(doctors);
                setLoading(false);
                setDoctorError("");
            },
            (error) => {
                console.error("Doctor loading error:", error);
                setDoctorError("Unable to load doctors.");
                setLoading(false);
            }
        );

        return () => unsubscribe();

    }, []);

    // Clear reCAPTCHA when the page is removed
    useEffect(() => {

        return () => {
            if (recaptchaVerifier.current) {
                recaptchaVerifier.current.clear();
                recaptchaVerifier.current = null;
            }
        };

    }, []);

    // Send OTP
    const handleSendOtp = async () => {

        if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
            setOtpError("Enter a valid 10-digit mobile number.");
            return;
        }

        try {

            setSendingOtp(true);
            setOtpError("");

            if (!recaptchaVerifier.current) {

                recaptchaVerifier.current = new RecaptchaVerifier(
                    auth,
                    "recaptcha-container",
                    { size: "invisible" }
                );

                await recaptchaVerifier.current.render();
            }

            const result = await signInWithPhoneNumber(
                auth,
                `+91${phoneNumber}`,
                recaptchaVerifier.current
            );

            confirmationResult.current = result;
            setOtpSent(true);

        } catch (error) {

            console.error("OTP sending error:", error);

            setOtpError(
                error.code === "auth/invalid-phone-number"
                    ? "Invalid phone number."
                    : error.code === "auth/too-many-requests"
                        ? "Too many attempts. Try again later."
                        : error.code === "auth/billing-not-enabled"
                            ? "Firebase billing is required to send real SMS OTPs."
                            : error.message || "Unable to send OTP."
            );

            if (recaptchaVerifier.current) {
                recaptchaVerifier.current.clear();
                recaptchaVerifier.current = null;
            }

        } finally {
            setSendingOtp(false);
        }
    };

    // Verify OTP
    const handleVerifyOtp = async () => {

        if (!/^\d{6}$/.test(otp)) {
            setOtpError("Enter the 6-digit OTP.");
            return;
        }

        if (!confirmationResult.current) {
            setOtpError("Please request OTP first.");
            return;
        }

        try {

            setVerifyingOtp(true);
            setOtpError("");

            await confirmationResult.current.confirm(otp);

            setFormData((previous) => ({
                ...previous,
                phone: `+91${phoneNumber}`
            }));

            confirmationResult.current = null;

            if (recaptchaVerifier.current) {
                recaptchaVerifier.current.clear();
                recaptchaVerifier.current = null;
            }

            // Only move to profile after successful verification
            setStep("profile");

        } catch (error) {

            console.error("OTP verification error:", error);

            setOtpError(
                error.code === "auth/invalid-verification-code"
                    ? "Incorrect OTP. Please try again."
                    : "OTP verification failed."
            );

        } finally {
            setVerifyingOtp(false);
        }
    };

    // Change patient profile form values
    const handleProfileChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Select doctor
    const handleDoctorSelection = (doctor) => {

        setSelectedDoctor(doctor);
        setSelectedLocation("");
        setSelectedDate("");
        setSelectedTime("");
        setBookingError("");

        setStep("location");
    };

    // Book appointment
    const handleConfirmAppointment = async () => {

        if (!selectedDoctor?.id) {
            setBookingError("Please select a doctor.");
            setStep("doctors");
            return;
        }

        if (!selectedDate || !selectedTime || !selectedLocation) {
            setBookingError("Please select a location, date and time.");
            return;
        }

        try {

            setIsBooking(true);
            setBookingError("");

            const newAppointmentId = await createAppointment({

                doctorId: selectedDoctor.id,
                doctorCode: selectedDoctor.doctorCode,

                hospitalId: selectedDoctor.hospitalId,
                branchId: selectedDoctor.branchId,

                patientName: formData.name,
                patientEmail: formData.email,
                patientPhone: formData.phone,
                patientDob: formData.dob,
                patientGender: formData.gender,

                appointmentDate: selectedDate,
                appointmentTime: selectedTime,
                location: selectedLocation,

                consultationType: "In-Clinic"

            });

            setAppointmentId(newAppointmentId);
            setStep("success");

        } catch (error) {

            console.error("Appointment booking error:", error);
            setBookingError(error.message || "Unable to book appointment.");

        } finally {
            setIsBooking(false);
        }
    };

    return (
        <>
            <HomePageTopbar />
            <HomePageNavbar />

            <AppointmentBanner />

            {step === "intro" && (
                <AppointmentIntro
                    onBookOnline={() => setStep("phone")}
                    onCallback={() => setStep("profile")}
                />
            )}

            {step === "phone" && (
                <PhoneVerification
                    phoneNumber={phoneNumber}
                    setPhoneNumber={setPhoneNumber}
                    otp={otp}
                    setOtp={setOtp}
                    otpSent={otpSent}
                    otpError={otpError}
                    sendingOtp={sendingOtp}
                    verifyingOtp={verifyingOtp}
                    onSendOtp={handleSendOtp}
                    onVerifyOtp={handleVerifyOtp}
                    onChangeNumber={() => {
                        setOtpSent(false);
                        setOtp("");
                        setOtpError("");
                        confirmationResult.current = null;

                        if (recaptchaVerifier.current) {
                            recaptchaVerifier.current.clear();
                            recaptchaVerifier.current = null;
                        }
                    }}
                />
            )}

            {step === "profile" && (
                <PatientProfileForm
                    formData={formData}
                    onChange={handleProfileChange}
                    onContinue={() => {
                        if (
                            !formData.name ||
                            !formData.email ||
                            !formData.dob ||
                            !formData.gender
                        ) {
                            alert("Please fill all the details.");
                            return;
                        }

                        setStep("doctors");
                    }}
                />
            )}

            {step === "doctors" && (
                <DoctorSelection
                    doctors={doctorsData}
                    loading={loading}
                    error={doctorError}
                    onSelectDoctor={handleDoctorSelection}
                />
            )}

            {step === "location" && selectedDoctor && (
                <LocationSelection
                    doctor={selectedDoctor}
                    selectedLocation={selectedLocation}
                    onSelectLocation={setSelectedLocation}
                    onContinue={() => setStep("slots")}
                />
            )}

            {step === "slots" && selectedDoctor && (
                <section className="appointmentForm">

                    <CommonSlotBooking
                        doctorId={selectedDoctor.id}
                        doctorName={selectedDoctor.name}
                        selectedDate={selectedDate}
                        selectedTime={selectedTime}
                        onDateChange={setSelectedDate}
                        onTimeChange={setSelectedTime}
                        onContinue={() => setStep("confirmation")}
                    />

                </section>
            )}

            {step === "confirmation" && selectedDoctor && (
                <AppointmentConfirmation
                    doctor={selectedDoctor}
                    formData={formData}
                    location={selectedLocation}
                    date={selectedDate}
                    time={selectedTime}
                    error={bookingError}
                    isBooking={isBooking}
                    onConfirm={handleConfirmAppointment}
                />
            )}

            {step === "success" && (
                <BookingSuccess
                    appointmentId={appointmentId}
                    doctor={selectedDoctor}
                    date={selectedDate}
                    time={selectedTime}
                />
            )}

            <Footer />
        </>
    );
}
