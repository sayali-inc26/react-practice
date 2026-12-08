
import { useEffect, useState } from "react";

import {
    UserRound,
    Stethoscope,
    Building2,
    Clock3,
    Video,
    Hospital,
    BadgeCheck,
    GraduationCap,
    MapPin,
    Pencil
} from "lucide-react";

import { getCurrentStaffProfile } from "../../../services/staffAuthService";

import doctor1 from "../../../assets/homePage/doctor1.jpg";

import "./DoctorProfile.css";

export default function DoctorProfile() {

    const [doctor, setDoctor] = useState(null);
    const [hospital, setHospital] = useState(null);
    const [branch, setBranch] = useState(null);
    const [loading, setLoading] = useState(true);

    // Fetch logged-in doctor's information
    useEffect(() => {

        async function loadDoctorProfile() {

            try {
                const profile = await getCurrentStaffProfile();

                if (profile) {
                    setDoctor(profile.doctorData || null);
                    setHospital(profile.hospitalData || null);
                    setBranch(profile.branchData || null);
                }

            } catch (error) {
                console.error("Doctor profile loading error:", error);
            } finally {
                setLoading(false);
            }
        }

        loadDoctorProfile();

    }, []);

    if (loading) {
        return <p>Loading doctor profile...</p>;
    }

    if (!doctor) {
        return <p>Doctor profile not found.</p>;
    }

    // Format available days
    const availableDays =
        doctor.availableDays || doctor.availability?.days || [];

    return (
        <div className="doctor-profile-page">

            {/* Doctor Profile Header */}
            <div className="doctor-profile-head">

                <div className="profile-cover"></div>

                <div className="profile-head-content">

                    <div className="doctorImg">
                        <img
                            src={doctor.photoUrl || doctor.profileImage || doctor1}
                            alt={doctor.name || "Doctor"}
                        />
                    </div>

                    <div className="doctor-main-info">

                        <div className="doctor-name-row">

                            <h2>
                                {doctor.name || "Doctor Name"}
                            </h2>

                            <span className="verified-badge">
                                <BadgeCheck size={17} />
                                Verified Doctor
                            </span>

                        </div>

                        <p className="doctor-specialty">
                            {doctor.specialty || "Specialty not added"}
                        </p>

                        <div className="doctor-extra-info">

                            <span>
                                <GraduationCap size={17} />
                                {doctor.qualifications || "Qualifications not added"}
                            </span>

                            <span>
                                {doctor.experience || 0} years experience
                            </span>

                            <span>
                                <MapPin size={17} />
                                {hospital?.name || doctor.hospitalName || "Hospital not added"},
                                {" "}
                                {branch?.name || doctor.branchName || "Branch not added"}
                            </span>

                        </div>

                    </div>

                    <button className="edit-profile-btn">
                        <Pencil size={19} />
                        Edit Profile
                    </button>

                </div>
            </div>


            {/* Profile Information Cards */}
            <div className="doctor-profile">

                {/* Personal Information */}
                <div className="profile-card">

                    <div className="profile-heading">

                        <div className="profile-icon purple">
                            <UserRound size={22} />
                        </div>

                        <h3>Personal Information</h3>

                    </div>

                    <div className="profile-details">

                        <div className="detail">
                            <label>Full Name</label>
                            <p>{doctor.name || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Email Address</label>
                            <p>{doctor.email || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Phone Number</label>
                            <p>{doctor.phone || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Gender</label>
                            <p>{doctor.gender || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Date of Birth</label>
                            <p>{doctor.dateOfBirth || "Not added"}</p>
                        </div>

                    </div>
                </div>


                {/* Professional Information */}
                <div className="profile-card">

                    <div className="profile-heading">

                        <div className="profile-icon pink">
                            <Stethoscope size={22} />
                        </div>

                        <h3>Professional Information</h3>

                    </div>

                    <div className="profile-details">

                        <div className="detail">
                            <label>Specialty</label>
                            <p>{doctor.specialty || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Qualifications</label>
                            <p>{doctor.qualifications || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Experience</label>
                            <p>{doctor.experience ? `${doctor.experience} Years` : "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Languages Spoken</label>
                            <p>
                                {Array.isArray(doctor.languages)
                                    ? doctor.languages.join(", ")
                                    : doctor.languages || "Not added"}
                            </p>
                        </div>

                        <div className="detail">
                            <label>Medical Registration Number</label>
                            <p>{doctor.registrationNumber || "Not added"}</p>
                        </div>

                        <div className="detail">
                            <label>Consultation Fee</label>
                            <p>
                                {doctor.fee != null
                                    ? `₹${doctor.fee}`
                                    : "Not added"}
                            </p>
                        </div>

                    </div>
                </div>


                {/* Hospital Information */}
                <div className="profile-card">

                    <div className="profile-heading">

                        <div className="profile-icon purple">
                            <Building2 size={22} />
                        </div>

                        <h3>Hospital Information</h3>

                    </div>

                    <div className="profile-details">

                        <div className="detail">
                            <label>Hospital Name</label>
                            <p>
                                {hospital?.name || doctor.hospitalName || "Not added"}
                            </p>
                        </div>

                        <div className="detail">
                            <label>Branch Location</label>
                            <p>
                                {branch?.name || doctor.branchName || "Not added"}
                            </p>
                        </div>

                        <div className="detail">
                            <label>Department</label>
                            <p>{doctor.department || "Not added"}</p>
                        </div>

                    </div>
                </div>


                {/* Consultation Availability */}
                <div className="profile-card">

                    <div className="profile-heading">

                        <div className="profile-icon green">
                            <Clock3 size={22} />
                        </div>

                        <h3>Consultation Availability</h3>

                    </div>

                    <div className="availability">

                        <label>Available Days</label>

                        <div className="days">

                            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (

                                <span
                                    key={day}
                                    className={`day ${availableDays.includes(day) ? "active" : ""}`}
                                >
                                    {day}
                                </span>

                            ))}

                        </div>

                        <div className="time-details">

                            <div>
                                <label>Consultation Start</label>
                                <p>
                                    {doctor.consultationStart || doctor.availability?.startTime || "Not added"}
                                </p>
                            </div>

                            <div>
                                <label>Consultation End</label>
                                <p>
                                    {doctor.consultationEnd || doctor.availability?.endTime || "Not added"}
                                </p>
                            </div>

                            <div>
                                <label>Break Time</label>
                                <p>
                                    {doctor.breakTime || "Not added"}
                                </p>
                            </div>

                        </div>

                        <div className="consultation-types">

                            <div className="consultation-box">
                                <Video size={19} />
                                <span>Online Consultation</span>
                                <strong>
                                    {doctor.onlineConsultation ? "Available" : "Not available"}
                                </strong>
                            </div>

                            <div className="consultation-box">
                                <Hospital size={19} />
                                <span>In-clinic Consultation</span>
                                <strong>
                                    {doctor.inClinicConsultation === false
                                        ? "Not available"
                                        : "Available"}
                                </strong>
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
