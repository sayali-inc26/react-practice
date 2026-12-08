
import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

import { getCurrentStaffProfile } from "../../../../../services/staffAuthService";

import "./WelcomeBanner.css";

export default function WelcomeBanner() {

    const [doctorName, setDoctorName] = useState("");

    // Get logged-in doctor's details
    useEffect(() => {

        async function loadDoctor() {
            try {
                const profile = await getCurrentStaffProfile();

                if (profile) {
                    setDoctorName(
                        profile.doctorData?.name ||
                        profile.credential?.displayName ||
                        "Doctor"
                    );
                }

            } catch (error) {
                console.error("Doctor profile loading error:", error);
            }
        }

        loadDoctor();

    }, []);

    // Get current date
    const date = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <section className="welcome">

            <div className="textContent">

                <span>
                    <Sparkles size={14} />
                    {date}
                </span>

                <h2>
                    Good Morning, {doctorName ? ` ${doctorName}` : "Doctor"}
                </h2>

                <p>
                    Welcome to your Cloudnine Doctor Dashboard.
                </p>

            </div>

            <button className="viewAppointments">
                View All Appointments →
            </button>

        </section>
    );
}
