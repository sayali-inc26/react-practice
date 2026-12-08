
import { useState } from "react";
import { useSelector } from "react-redux";
import {
    Stethoscope,
    MapPin,
    Languages
} from "lucide-react";

import HomePageTopbar from "../../../utils/topbar/HomePageTopbar";
import HomePageNavbar from "../HomePage/components/homepageNavbar/HomePageNavbar";
import Footer from "../../../utils/footer/Footer";

import "./DoctorDetails.css";

export default function DoctorDetails() {

    const doctor = useSelector(
        (state) => state.doctor.selectedDoctor
    );

    const [activeTab, setActiveTab] = useState("about");
    const [activePage, setActivePage] = useState(1);
    const [openFaq, setOpenFaq] = useState(null);
    const [showDescription, setShowDescription] = useState(false);

    if (!doctor) {
        return (
            <>
                <HomePageTopbar />
                <HomePageNavbar />

                <div className="doctorDetailsNotFound">
                    <h2>Doctor details not found!</h2>
                    <p>Please go back and select a doctor.</p>
                </div>

                <Footer />
            </>
        );
    }

    return (
        <>
            <HomePageTopbar />
            <HomePageNavbar />

            {/* DOCTOR PROFILE */}

            <section className="doctorProfile">

                <div className="profileLeft">

                    <img
                        src={doctor.profileImageUrl || doctor.image || ""}
                        alt={doctor.name || "Doctor"}
                    />

                    <div className="profileInfo">

                        <h1>{doctor.name || "Doctor Name"}</h1>

                        <h3>
                            {doctor.specialty || doctor.speciality || "Speciality not added"}
                        </h3>

                        <p>
                            <Stethoscope size={20} />
                            {doctor.qualifications || doctor.qualification || "Qualification not added"}
                        </p>

                        <p>
                            <MapPin size={20} />
                            {doctor.branchName || doctor.location || "Branch not added"}
                        </p>

                        <p>
                            <MapPin size={20} />
                            {doctor.hospitalName || "Hospital not added"}
                        </p>

                        <p>
                            <Languages size={20} />

                            {Array.isArray(doctor.languages)
                                ? doctor.languages.join(", ")
                                : doctor.languages || "Languages not added"}
                        </p>

                    </div>

                </div>

                <div className="profileRight">

                    <button>
                        Book Appointment
                    </button>

                    <button>
                        Book Online Consultation
                    </button>

                    <button>
                        Request A Callback
                    </button>

                </div>

            </section>

            <Footer />
        </>
    );
}
