import "./HomePageTopbar.css"

import { NavLink, Link, useNavigate } from "react-router-dom";

export default function HomePageTopbar() {

    const navigate = useNavigate();
    
    return (
        <>
            <main className="homeTopbar">
                <div className="contact-bookAppointment">
                    <p>+91 9923135010</p>
                    <button onClick={() => navigate("/bookAppointment")}>Book Appointment</button>
                </div>

                <div className="findDoctor-findCenter">
                    <button onClick={() => navigate("/doctors")}>Find a Doctor</button>
                    <button onClick={() => navigate("/hospitals")}>Find a Center</button>
                </div>
            </main>

        </>
    )
}