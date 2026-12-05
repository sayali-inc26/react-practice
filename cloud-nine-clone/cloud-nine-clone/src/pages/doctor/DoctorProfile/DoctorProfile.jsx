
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

import doctor1 from "../../../assets/homePage/doctor1.jpg";

import "./DoctorProfile.css";

export default function DoctorProfile() {
    return (
        <div className="doctor-profile-page">

            {/* Doctor Profile Header */}
            <div className="doctor-profile-head">

                <div className="profile-cover"></div>

                <div className="profile-head-content">

                    <div className="doctorImg">
                        <img src={doctor1} alt="Dr. Ananya Sharma" />
                    </div>

                    <div className="doctor-main-info">

                        <div className="doctor-name-row">
                            <h2>Dr. Ananya Sharma</h2>

                            <span className="verified-badge">
                                <BadgeCheck size={17} />
                                Verified Doctor
                            </span>
                        </div>

                        <p className="doctor-specialty">
                            Obstetrics & Gynaecology
                        </p>

                        <div className="doctor-extra-info">

                            <span>
                                <GraduationCap size={17} />
                                MBBS, MD (OBG), DNB, FMAS
                            </span>

                            <span>12 years experience</span>

                            <span>
                                <MapPin size={17} />
                                Cloudnine Hospital, Shivajinagar, Pune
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
                            <p>Dr. Ananya Sharma</p>
                        </div>

                        <div className="detail">
                            <label>Email Address</label>
                            <p>ananya.sharma@cloudninecare.com</p>
                        </div>

                        <div className="detail">
                            <label>Phone Number</label>
                            <p>+91 98230 45120</p>
                        </div>

                        <div className="detail">
                            <label>Gender</label>
                            <p>Female</p>
                        </div>

                        <div className="detail">
                            <label>Date of Birth</label>
                            <p>1987-04-18</p>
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
                            <p>Obstetrics & Gynaecology</p>
                        </div>

                        <div className="detail">
                            <label>Qualifications</label>
                            <p>MBBS, MD (OBG), DNB, FMAS</p>
                        </div>

                        <div className="detail">
                            <label>Experience</label>
                            <p>12 Years</p>
                        </div>

                        <div className="detail">
                            <label>Languages Spoken</label>
                            <p>English, Hindi, Marathi</p>
                        </div>

                        <div className="detail">
                            <label>Medical Registration Number</label>
                            <p>MMC-2014-087421</p>
                        </div>

                        <div className="detail">
                            <label>Consultation Fee</label>
                            <p>₹1200</p>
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
                            <p>Cloudnine Hospital</p>
                        </div>

                        <div className="detail">
                            <label>Branch Location</label>
                            <p>Shivajinagar, Pune</p>
                        </div>

                        <div className="detail">
                            <label>Department</label>
                            <p>Maternity, Obstetrics & Gynaecology</p>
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
                            <span className="day active">Mon</span>
                            <span className="day active">Tue</span>
                            <span className="day active">Wed</span>
                            <span className="day active">Thu</span>
                            <span className="day active">Fri</span>
                            <span className="day active">Sat</span>
                            <span className="day">Sun</span>
                        </div>

                        <div className="time-details">

                            <div>
                                <label>Consultation Start</label>
                                <p>09:00</p>
                            </div>

                            <div>
                                <label>Consultation End</label>
                                <p>18:00</p>
                            </div>

                            <div>
                                <label>Break Time</label>
                                <p>13:30 - 14:30</p>
                            </div>

                        </div>

                        <div className="consultation-types">

                            <div className="consultation-box">
                                <Video size={19} />
                                <span>Online Consultation</span>
                                <strong>Available</strong>
                            </div>

                            <div className="consultation-box">
                                <Hospital size={19} />
                                <span>In-clinic Consultation</span>
                                <strong>Available</strong>
                            </div>

                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}
