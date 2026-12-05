
import { useState } from "react";

import HospitalSidebar from "../components/HospitalSidebar/HospitalSidebar";
import HospitalTopbar from "../components/HospitalTopbar/HospitalTopbar";
import HospitalDashboardHome from "../HospitalDashboardHome/HospitalDashboardHome";
import HospitalBranchManagement from "../HospitalBranchManagement/HospitalBranchManagement";
import HospitalDoctorsManagement from "../HospitalDoctorsManagement/HospitalDoctorsManagement";
import "./HospitalDashboard.css";

export default function HospitalDashboard() {
    const [active, setActive] = useState("Dashboard");
    const [mobile, setMobile] = useState(false);
    const [search, setSearch] = useState("");

    function renderPage() {
        switch (active) {
            case "Dashboard":
                return (
                    <HospitalDashboardHome
                        search={search}
                        setActive={setActive}
                    />
                );

            case "Branch Management":
                return <HospitalBranchManagement setActive={setActive} />;

            case "Doctor Management":
                return (
                    <HospitalDoctorsManagement onNavigate={setActive} />
                );

            default:
                return (
                    <div className="hospital-coming-soon">
                        <h2>{active}</h2>
                        <p>This section is coming soon.</p>
                    </div>
                );
        }
    }

    return (
        <div className="hospital-layout">

            <HospitalSidebar
                active={active}
                setActive={setActive}
                mobile={mobile}
                setMobile={setMobile}
                onLogout={() => {
                    window.dispatchEvent(
                        new Event("cloudnine-logout")
                    );
                }}
            />

            <main className="hospital-main">

                <HospitalTopbar
                    active={active}
                    search={search}
                    setSearch={setSearch}
                    setMobile={setMobile}
                />

                <div className="hospital-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}
