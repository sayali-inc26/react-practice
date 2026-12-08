
import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { createAppointment } from "../../../services/appointmentService";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import babyImage from "../../../assets/homePage/babyImage.png";

import DoctorCard from "../HomePage/components/doctorCard/DoctorCard";
import { listenDoctors } from "../../../services/doctorService";

import {
    RecaptchaVerifier,
    signInWithPhoneNumber
} from "firebase/auth";

import { auth } from "../../../firebase/firebase";

import "./BookAppointment.css";

export default function BookAppointment() {

    const [doctorsData, setDoctorsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState("");

    const [otpSent, setOtpSent] = useState(false);

    const [sendingOtp, setSendingOtp] = useState(false);
    const [verifyingOtp, setVerifyingOtp] = useState(false);

    const [otpError, setOtpError] = useState("");

    const confirmationResult = useRef(null);

    const [isBooking, setIsBooking] = useState(false);
    const [bookingError, setBookingError] = useState("");
    const [appointmentId, setAppointmentId] = useState("");

    if (import.meta.env.DEV) {
        auth.settings.appVerificationDisabledForTesting = true;
    }
    const recaptchaVerifier = useRef(null);

    const [step, setStep] = useState("intro");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        dob: "",
        gender: "",
        phone: ""
    });

    // Load all doctors from Firestore in real time
    useEffect(() => {

        const unsubscribe = listenDoctors(
            (doctors) => {
                setDoctorsData(doctors);
                setLoading(false);
                setError("");
            },
            (error) => {
                console.error("Doctors loading error:", error);
                setError("Unable to load doctors. Please try again.");
                setLoading(false);
            }
        );

        return () => unsubscribe();

    }, []);

    // Get locations for selected doctor
    const doctorLocations = selectedDoctor
        ? (
            Array.isArray(selectedDoctor.locations) &&
                selectedDoctor.locations.length > 0
                ? selectedDoctor.locations
                : [
                    selectedDoctor.branchName ||
                    selectedDoctor.location ||
                    selectedDoctor.hospitalName
                ].filter(Boolean)
        )
        : [];

    // Get slots for selected doctor
    const availableSlots = selectedDoctor?.availableSlots || [];

    const selectedDay = availableSlots.find(
        (slot) => slot.date === selectedDate
    );

    // Handle registration form
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

    };

    // Handle registration
    const handleSubmit = (e) => {

        e.preventDefault();

        if (
            !formData.name ||
            !formData.email ||
            !formData.dob ||
            !formData.gender
        ) {
            alert("Please fill all the details");
            return;
        }

        setStep("doctors");

    };

    // Select doctor
    const handleDoctorSelection = (doctor) => {

        setSelectedDoctor(doctor);

        setSelectedLocation("");
        setSelectedDate("");
        setSelectedTime("");

        setStep("location");

    };

    // Select location
    const handleLocationSelection = (location) => {

        setSelectedLocation(location);

    };

    // Select date
    const handleDateSelection = (date) => {

        setSelectedDate(date);
        setSelectedTime("");

    };


    // Send OTP to mobile number
    const handleSendOtp = async () => {

        if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
            setOtpError("Please enter a valid 10-digit mobile number.");
            return;
        }

        try {

            setSendingOtp(true);
            setOtpError("");

            const formattedPhone = `+91 ${phoneNumber}`;

            // Create invisible reCAPTCHA only once
            if (!recaptchaVerifier.current) {

                if (import.meta.env.DEV) {
                    auth.settings.appVerificationDisabledForTesting = true;
                }

                recaptchaVerifier.current = new RecaptchaVerifier(
                    auth,
                    "recaptcha-container",
                    {
                        size: "invisible"
                    }
                );

            }

            // Send OTP using Firebase
            const result = await signInWithPhoneNumber(
                auth,
                formattedPhone,
                recaptchaVerifier.current
            );

            confirmationResult.current = result;

            setOtpSent(true);

            alert("OTP sent successfully!");

        } catch (error) {

            console.error("OTP sending error:", error);

            setOtpError(
                error.code === "auth/invalid-phone-number"
                    ? "Invalid phone number."
                    : error.code === "auth/too-many-requests"
                        ? "Too many attempts. Please try again later."
                        : "Unable to send OTP. Please try again."
            );

            // Reset reCAPTCHA after an error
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

        if (!otp || otp.length !== 6) {
            setOtpError("Please enter the 6-digit OTP.");
            return;
        }

        try {

            setVerifyingOtp(true);
            setOtpError("");

            if (!confirmationResult.current) {
                setOtpError("Please request OTP first.");
                return;
            }

            // Verify OTP with Firebase
            await confirmationResult.current.confirm(otp);

            // Save verified mobile number
            setFormData((previousData) => ({
                ...previousData,
                phone: `+91${phoneNumber}`
            }));

            // Clear reCAPTCHA
            if (recaptchaVerifier.current) {
                recaptchaVerifier.current.clear();
                recaptchaVerifier.current = null;
            }

            // Move to profile selection only after successful verification
            setStep("profile");

        } catch (error) {

            console.error("OTP verification error:", error);

            setOtpError(
                error.code === "auth/invalid-verification-code"
                    ? "Incorrect OTP. Please try again."
                    : "OTP verification failed. Please try again."
            );

        } finally {

            setVerifyingOtp(false);

        }

    };


    const handleConfirmAppointment = async () => {

        try {

            setIsBooking(true);
            setBookingError("");

            const newAppointmentId = await createAppointment({

                doctorId: selectedDoctor.id,

                patientName: formData.name,
                patientEmail: formData.email,
                patientDob: formData.dob,
                patientGender: formData.gender,

                appointmentDate: selectedDate,
                appointmentTime: selectedTime,

                consultationType: "In-Clinic"

            });

            setAppointmentId(newAppointmentId);
            setStep("success");

        } catch (error) {

            console.error("Appointment booking error:", error);

            setBookingError(
                error.message || "Unable to book appointment."
            );

        } finally {

            setIsBooking(false);

        }

    };


    useEffect(() => {

        return () => {

            if (recaptchaVerifier.current) {
                recaptchaVerifier.current.clear();
                recaptchaVerifier.current = null;
            }

        };

    }, []);


    return (
        <>
            <HomePageTopbar />
            <HomePageNavbar />

            {/* Appointment Banner */}

            <div className="appointmentBanner">

                <img src={babyImage} alt="Mother and baby" />

                <h1>
                    Book An Appointment Today For A Cloudnine Experience!
                </h1>

            </div>

            {/* Introduction */}

            {step === "intro" && (

                <section className="appointmentIntro">

                    <p>
                        Booking an appointment at Cloudnine is as simple
                        as ABC. Just fill in the details or request a
                        callback right now.
                    </p>

                    <div className="appointmentButtons">

                        <button
                            className="callbackBtn"
                            onClick={() => setStep("profile")}
                        >
                            Request Callback
                        </button>

                        <button
                            className="onlineBtn"
                            onClick={() => setStep("phone")}
                        >
                            Book Online
                        </button>

                    </div>

                </section>
            )}

            {/* Phone Number Verification */}

            {step === "phone" && (

                <section className="phoneVerificationSection">

                    <div className="phoneVerificationCard">

                        <h1>
                            Book An Appointment Today For A
                            Cloudnine Experience!
                        </h1>

                        <div className="phoneVerificationContent">

                            <h2>Hello</h2>

                            <p>
                                Please enter your mobile number
                            </p>

                            {/* Mobile Number */}

                            <div className="phoneInputRow">

                                <div className="phoneIcon">
                                    <i className="fa-solid fa-mobile-screen"></i>
                                </div>

                                <div className="countryCode">
                                    +91
                                </div>

                                <input
                                    type="tel"
                                    placeholder="Enter mobile number"
                                    value={phoneNumber}
                                    maxLength={10}
                                    disabled={otpSent}
                                    onChange={(e) => {
                                        setPhoneNumber(
                                            e.target.value.replace(/\D/g, "")
                                        );
                                        setOtpError("");
                                    }}
                                />

                                {!otpSent && (

                                    <button
                                        className="sendOtpBtn"
                                        onClick={handleSendOtp}
                                        disabled={sendingOtp}
                                    >
                                        {sendingOtp ? "Sending..." : "→"}
                                    </button>

                                )}

                            </div>

                            {/* OTP Input */}

                            {otpSent && (

                                <div className="otpSection">

                                    <p>
                                        OTP sent to +91 {phoneNumber}
                                    </p>

                                    <div className="otpInputRow">

                                        <input
                                            type="text"
                                            placeholder="Enter 6-digit OTP"
                                            value={otp}
                                            maxLength={6}
                                            inputMode="numeric"
                                            onChange={(e) => {
                                                setOtp(
                                                    e.target.value.replace(/\D/g, "")
                                                );
                                                setOtpError("");
                                            }}
                                        />

                                        <button
                                            className="sendOtpBtn"
                                            onClick={handleVerifyOtp}
                                            disabled={verifyingOtp}
                                        >
                                            {verifyingOtp ? "Verifying..." : "→"}
                                        </button>

                                    </div>

                                    <button
                                        className="changeNumberBtn"
                                        onClick={() => {
                                            setOtpSent(false);
                                            setOtp("");
                                            setOtpError("");
                                            confirmationResult.current = null;
                                        }}
                                    >
                                        Change mobile number
                                    </button>

                                </div>

                            )}

                            {/* Error Message */}

                            {otpError && (

                                <p className="otpError">
                                    {otpError}
                                </p>

                            )}

                            <p className="otpInfo">
                                OTP for verification will be sent to this
                                number via SMS.
                            </p>

                            <p className="privacyText">
                                By signing up, I agree to the
                                {" "}
                                <a href="/privacy-policy">Privacy Policy</a>
                                {" "}and{" "}
                                <a href="/terms">Terms and Conditions</a>
                                {" "}of Cloudnine.
                            </p>

                            {/* Firebase reCAPTCHA container */}

                            <div id="recaptcha-container"></div>

                        </div>

                    </div>

                </section>

            )}

            {/* Profile Selection */}

            {step === "profile" && (

                <section className="appointmentForm">

                    <h1>
                        Select the Profile to Book
                        Consultation at Cloudnine
                    </h1>

                    <div className="profileContainer">

                        {/* Existing Customer */}

                        <div className="profileCard">

                            <div className="profileIcon">
                                <i className="fa-regular fa-user"></i>
                            </div>

                            <div>
                                <h3>Existing Customer</h3>
                                <p>Already registered? Select your profile</p>
                            </div>

                        </div>

                        {/* New Customer */}

                        <div
                            className="profileCard"
                            onClick={() => setStep("register")}
                        >

                            <div className="profileIcon">
                                <i className="fa-solid fa-user-plus"></i>
                            </div>

                            <h3>Register New Customer</h3>

                        </div>

                    </div>

                </section>
            )}

            {/* New Customer Registration */}

            {step === "register" && (

                <section className="appointmentForm">

                    <h1>Cloudnine Ecosystem</h1>

                    <div className="newCustomerForm">

                        <form onSubmit={handleSubmit}>

                            <div className="registerInput">

                                <i className="fa-solid fa-user"></i>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="registerInput">

                                <i className="fa-solid fa-envelope"></i>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="registerInput">

                                <i className="fa-solid fa-calendar-days"></i>

                                <input
                                    type="date"
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleChange}
                                    max={new Date().toISOString().split("T")[0]}
                                    required
                                />

                            </div>

                            <div className="genderContainer">

                                <i className="fa-solid fa-venus-mars"></i>

                                <label>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Female"
                                        checked={formData.gender === "Female"}
                                        onChange={handleChange}
                                    />
                                    Female
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Male"
                                        checked={formData.gender === "Male"}
                                        onChange={handleChange}
                                    />
                                    Male
                                </label>

                            </div>

                            {bookingError && (
                                <p className="bookingError">
                                    {bookingError}
                                </p>
                            )}

                            <button
                                className="continueBtn"
                                onClick={handleConfirmAppointment}
                                disabled={isBooking}
                            >
                                {isBooking ? "Booking..." : "Confirm Appointment"}
                            </button>

                            {/* <button
                                type="submit"
                                className="continueBtn"
                            >
                                Continue
                            </button> */}

                        </form>

                    </div>

                </section>
            )}

            {/* Doctor Selection */}

            {step === "doctors" && (

                <section className="appointmentForm">

                    <h1>Experts on Cloudnine</h1>

                    <div className="appointmentDoctorList">

                        {loading ? (

                            <p>Loading doctors...</p>

                        ) : error ? (

                            <p>{error}</p>

                        ) : doctorsData.length > 0 ? (

                            doctorsData.map((doctor) => (

                                <DoctorCard
                                    key={doctor.id}
                                    doctor={doctor}
                                    onBookAppointment={handleDoctorSelection}
                                />

                            ))

                        ) : (

                            <p>No doctors are currently available.</p>

                        )}

                    </div>

                </section>
            )}

            {/* Location Selection */}

            {step === "location" && selectedDoctor && (

                <section className="appointmentForm">

                    <h1>Select Location</h1>

                    <div className="bookingStepContainer">

                        <h2>{selectedDoctor.name}</h2>

                        <p>Please select location to book</p>

                        <div className="bookingOptions">

                            {doctorLocations.length > 0 ? (

                                doctorLocations.map((location) => (

                                    <button
                                        key={location}
                                        className={
                                            selectedLocation === location
                                                ? "selectedBookingOption"
                                                : ""
                                        }
                                        onClick={() =>
                                            handleLocationSelection(location)
                                        }
                                    >
                                        <MapPin size={17} />
                                        {location}
                                    </button>

                                ))

                            ) : (

                                <p>No branch location available for this doctor.</p>

                            )}

                        </div>

                        <button
                            className="continueBtn"
                            disabled={!selectedLocation}
                            onClick={() => setStep("slots")}
                        >
                            Continue
                        </button>

                    </div>

                </section>
            )}

            {/* Slot Selection */}

            {step === "slots" && selectedDoctor && (

                <section className="appointmentForm">

                    <h1>Select A Slot</h1>

                    <div className="bookingStepContainer">

                        <h2>{selectedDoctor.name}</h2>

                        <p>{selectedLocation}</p>

                        <h3>Select Date</h3>

                        {availableSlots.length > 0 ? (

                            <>
                                <div className="bookingOptions">

                                    {availableSlots.map((slot) => (

                                        <button
                                            key={slot.date}
                                            className={
                                                selectedDate === slot.date
                                                    ? "selectedBookingOption"
                                                    : ""
                                            }
                                            onClick={() =>
                                                handleDateSelection(slot.date)
                                            }
                                        >
                                            {new Date(slot.date + "T00:00:00")
                                                .toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short"
                                                })}
                                        </button>

                                    ))}

                                </div>

                                {selectedDay && (

                                    <>
                                        <h3>Morning</h3>

                                        <div className="bookingOptions">

                                            {(selectedDay.morning || []).map((time) => (

                                                <button
                                                    key={time}
                                                    className={
                                                        selectedTime === time
                                                            ? "selectedBookingOption"
                                                            : ""
                                                    }
                                                    onClick={() => setSelectedTime(time)}
                                                >
                                                    {time}
                                                </button>

                                            ))}

                                        </div>

                                        <h3>Afternoon</h3>

                                        <div className="bookingOptions">

                                            {(selectedDay.afternoon || []).map((time) => (

                                                <button
                                                    key={time}
                                                    className={
                                                        selectedTime === time
                                                            ? "selectedBookingOption"
                                                            : ""
                                                    }
                                                    onClick={() => setSelectedTime(time)}
                                                >
                                                    {time}
                                                </button>

                                            ))}

                                        </div>
                                    </>
                                )}

                            </>

                        ) : (

                            <p>
                                Appointment slots have not been added
                                for this doctor yet.
                            </p>

                        )}

                        <button
                            className="continueBtn"
                            disabled={!selectedDate || !selectedTime}
                            onClick={() => setStep("confirmation")}
                        >
                            Book Appointment
                        </button>

                    </div>

                </section>
            )}

            {/* Appointment Confirmation */}

            {step === "confirmation" && selectedDoctor && (

                <section className="appointmentForm">

                    <h1>Appointment Details</h1>

                    <div className="bookingStepContainer">

                        <h2>Appointment Summary</h2>

                        <p>
                            <strong>Customer:</strong> {formData.name}
                        </p>

                        <p>
                            <strong>Email:</strong> {formData.email}
                        </p>

                        <p>
                            <strong>Doctor:</strong> {selectedDoctor.name}
                        </p>

                        <p>
                            <strong>Hospital:</strong> {selectedDoctor.hospitalName || "Not available"}
                        </p>

                        <p>
                            <strong>Location:</strong> {selectedLocation}
                        </p>

                        <p>
                            <strong>Date:</strong> {selectedDate}
                        </p>

                        <p>
                            <strong>Time:</strong> {selectedTime}
                        </p>

                        <button
                            className="continueBtn"
                            onClick={() =>
                                alert("Demo appointment selected successfully!")
                            }
                        >
                            Confirm Appointment
                        </button>

                    </div>

                </section>
            )}

            {step === "success" && (

                <section className="appointmentForm">

                    <div className="bookingStepContainer">

                        <h1>Appointment Booked Successfully!</h1>

                        <p>Your appointment has been saved.</p>

                        <p>
                            <strong>Appointment ID:</strong> {appointmentId}
                        </p>

                        <p>
                            <strong>Doctor:</strong> {selectedDoctor.name}
                        </p>

                        <p>
                            <strong>Date:</strong> {selectedDate}
                        </p>

                        <p>
                            <strong>Time:</strong> {selectedTime}
                        </p>

                    </div>

                </section>

            )}

            <Footer />
        </>
    );
}
