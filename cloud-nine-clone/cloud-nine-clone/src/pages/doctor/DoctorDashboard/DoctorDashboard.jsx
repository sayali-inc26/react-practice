import { useEffect, useMemo, useState } from "react";

import { X } from "lucide-react"

import "./DoctorDashboard.css"

import DoctorSidebar from "../components/DoctorSidebar/DoctorSidebar"
import DoctorTopbar from "../components/DoctorTopbar/DoctorTopbar";

import DoctorDashboardHome from "../DoctorDashboardHome/DoctorDashboardHome";
import DoctorAppointments from "../DoctorAppointments/DoctorAppointments";


const empty = {
    appointments: []
}


export default function DoctorDashboard() {

    const [data, setData] = useState(empty);
    const [search, setSearch] = useState("");

    const [collapsed, setCollapsed] = useState(false);
    const [mobile, setMobile] = useState(false);

    const [active, setActive] = useState("Dashboard");

    const [toast, setToast] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {

        if (!toast) return;

        const t = setTimeout(() => {
            setToast("");
        }, 3500);

        return () => clearTimeout(t);

    }, [toast]);

    function renderPage() {

        switch (active) {

            case "Doctor DashboardHome":
                return (
                    <DoctorDashboardHome />
                );

            case "Doctor Appointments":
                return <DoctorAppointments onNavigate={setActive} />;


            default:
                return (
                    <div className="empty-page">
                        <h2>{active}</h2>
                        <p>This section is under development.</p>
                    </div>
                );
        }
    }
    return (
        <>
            

            <div className="mainDoctorDoashboard">
                <DoctorSidebar />

                <main className="doctorMain">
                    <DoctorTopbar />
                    <div className="page-content">

                        {error && (
                            <p className="error">{error}</p>
                        )}

                        {renderPage()}

                    </div>
                </main>
                {toast && (

                    <div className="toast">

                        {toast}

                        <button onClick={() => setToast("")}>
                            <X size={14} />
                        </button>

                    </div>

                )}
            </div>


        </>
    )
}