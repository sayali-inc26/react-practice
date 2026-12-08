
// import { useState } from "react";

import DoctorSidebar from "../components/DoctorSidebar/DoctorSidebar";
import DoctorTopbar from "../components/DoctorTopbar/DoctorTopbar";

import DoctorDashboardHome from "../DoctorDashboardHome/DoctorDashboardHome";
import DoctorAppointments from "../DoctorAppointments/DoctorAppointments";
import DoctorProfile from "../DoctorProfile/DoctorProfile";

import { useEffect, useState } from "react";

import {
    listenDoctorAppointments
} from "../../../services/appointmentService";

import "./DoctorDashboard.css";

export default function DoctorDashboard() {

    const [active, setActive] = useState("Dashboard");
    const [selectedAppointment, setSelectedAppointment] = useState(null);

    const [collapsed, setCollapsed] = useState(false);
    const [mobile, setMobile] = useState(false);

    // Display selected page
    function renderPage() {

        switch (active) {

            case "Dashboard":
                return (
                    <DoctorDashboardHome
                        onNavigate={setActive}
                        onViewAppointment={(item) => {
                            setSelectedAppointment(item);
                            setActive("My Appointments");
                        }}
                    />
                );

            case "My Appointments":
                return <DoctorAppointments onNavigate={setActive} />;

            case "My Profile":
                return <DoctorProfile />;

            case "Notifications":
                return (
                    <div className="empty-page">
                        <h2>Notifications</h2>
                        <p>Notifications section is under development.</p>
                    </div>
                );

            case "Settings":
                return (
                    <div className="empty-page">
                        <h2>Settings</h2>
                        <p>Settings section is under development.</p>
                    </div>
                );

            default:
                return <DoctorDashboardHome />;
        }
    }

    return (

        <div className={`mainDoctorDashboard ${collapsed ? "is-collapsed" : ""}`}>

            {/* Sidebar */}
            <DoctorSidebar
                collapsed={collapsed}
                active={active}
                setActive={setActive}
                mobile={mobile}
                setMobile={setMobile}
            />

            {/* Main Content */}
            <main className="doctorMain">

                <DoctorTopbar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    setMobile={setMobile}
                    active={active}
                />

                <div className="page-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}
