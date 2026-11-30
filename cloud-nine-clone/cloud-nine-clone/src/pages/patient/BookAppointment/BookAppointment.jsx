
import { useState } from "react";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import { MapPin } from "lucide-react";

import babyImage from "../../../assets/homePage/babyImage.png";

import doctorsData from "../HomePage/data/doctorData";
import DoctorCard from "../HomePage/components/doctorCard/DoctorCard";

import "./BookAppointment.css";

export default function BookAppointment() {

    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedLocation, setSelectedLocation] = useState("");
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const [step, setStep] = useState("intro");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        dob: "",
        gender: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email ||
            !formData.dob || !formData.gender) {
            alert("Please fill all the details");
            return;
        }

        setStep("doctors");

        // Next step: Mobile number verification / appointment booking
    };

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
                            onClick={() => setStep("profile")}
                        >
                            Book Online
                        </button>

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

                            {/* Name */}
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

                            {/* Email */}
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

                            {/* Date of Birth */}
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

                            {/* Gender */}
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

                            {/* Continue */}
                            <button
                                type="submit"
                                className="continueBtn"
                            >
                                Continue
                            </button>

                        </form>

                    </div>

                </section>
            )}


            {/* Doctor Selection */}

            {step === "doctors" && (

                <section className="appointmentForm">

                    <h1>Experts on Cloudnine</h1>

                    <div className="appointmentDoctorList">

                        {doctorsData.map((doctor) => (

                            <DoctorCard
                                key={doctor.id}
                                doctor={doctor}
                                onBookAppointment={(selected) => {
                                    setSelectedDoctor(selected);
                                    setStep("location");
                                }}
                            />

                        ))}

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

                            {selectedDoctor.locations.map((location) => (

                                <button
                                    key={location}
                                    className={
                                        selectedLocation === location
                                            ? "selectedBookingOption"
                                            : ""
                                    }
                                    onClick={() => setSelectedLocation(location)}
                                >
                                    <MapPin size={17} />
                                    {location}
                                </button>

                            ))}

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

                        <div className="bookingOptions">

                            {selectedDoctor.availableSlots.map((slot) => (

                                <button
                                    key={slot.date}
                                    className={
                                        selectedDate === slot.date
                                            ? "selectedBookingOption"
                                            : ""
                                    }
                                    onClick={() => {
                                        setSelectedDate(slot.date);
                                        setSelectedTime("");
                                    }}
                                >
                                    {new Date(slot.date + "T00:00:00")
                                        .toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "short"
                                        })}
                                </button>

                            ))}

                        </div>

                        {selectedDate && (

                            <>
                                <h3>Morning</h3>

                                <div className="bookingOptions">

                                    {selectedDoctor.availableSlots
                                        .find(slot => slot.date === selectedDate)
                                        .morning.map((time) => (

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

                                    {selectedDoctor.availableSlots
                                        .find(slot => slot.date === selectedDate)
                                        .afternoon.map((time) => (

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

            {step === "confirmation" && (

                <section className="appointmentForm">

                    <h1>Appointment Details</h1>

                    <div className="bookingStepContainer">

                        <h2>Appointment Summary</h2>

                        <p><strong>Customer:</strong> {formData.name}</p>

                        <p><strong>Email:</strong> {formData.email}</p>

                        <p><strong>Doctor:</strong> {selectedDoctor.name}</p>

                        <p><strong>Location:</strong> {selectedLocation}</p>

                        <p><strong>Date:</strong> {selectedDate}</p>

                        <p><strong>Time:</strong> {selectedTime}</p>

                        <button
                            className="continueBtn"
                            onClick={() => alert("Demo appointment selected successfully!")}
                        >
                            Confirm Appointment
                        </button>

                    </div>

                </section>

            )}


            <Footer />
        </>
    );
}
