
import { useState } from "react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentStaffProfile } from "../../../services/staffAuthService";

import HospitalSidebar from "../components/HospitalSidebar/HospitalSidebar";
import HospitalTopbar from "../components/HospitalTopbar/HospitalTopbar";
import HospitalDashboardHome from "../HospitalDashboardHome/HospitalDashboardHome";
import HospitalBranchManagement from "../HospitalBranchManagement/HospitalBranchManagement";
import HospitalDoctorsManagement from "../HospitalDoctorsManagement/HospitalDoctorsManagement";
import AddDoctor from "../../../components/common/AddDoctor/AddDoctor";

import "./HospitalDashboard.css";

export default function HospitalDashboard() {
    const [active, setActive] = useState("Dashboard");
    const [mobile, setMobile] = useState(false);
    const [search, setSearch] = useState("");
    // const [hospitalData, setHospitalData] = useState(null);
    // const [staffData, setStaffData] = useState(null);

    const navigate = useNavigate();

    const [hospitalData, setHospitalData] = useState(null);
    const [staffData, setStaffData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        async function loadStaffProfile() {

            try {

                const profile = await getCurrentStaffProfile();

                if (!profile) {
                    navigate("/staffLogin", { replace: true });
                    return;
                }

                // Doctors should not access Hospital Dashboard
                if (profile.role === "doctor") {
                    navigate("/doctorDashboard", { replace: true });
                    return;
                }

                setHospitalData(profile.hospitalData);
                setStaffData(profile.credential);

            } catch (error) {

                console.error("Profile loading error:", error);
                navigate("/staffLogin", { replace: true });

            } finally {
                setLoading(false);
            }
        }

        loadStaffProfile();

    }, [navigate]);

    function handleNavigate(page) {
        setActive(page);

        // if (page === "Branch Management" || page === "Manage Branches") {
        //     setSelectedBranch(null);
        // }
    }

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
                return <HospitalBranchManagement  hospitalId={hospitalData?.id} setActive={setActive} />;

            case "Doctor Management":
                return (
                    <HospitalDoctorsManagement hospitalId={hospitalData?.id} onNavigate={setActive} />
                );

            case "Add Doctor":
                return <AddDoctor onNavigate={handleNavigate} />;

            default:
                return (
                    <div className="hospital-coming-soon">
                        <h2>{active}</h2>
                        <p>This section is coming soon.</p>
                    </div>
                );
        }
    }
    if (loading) {
        return <div>Loading dashboard...</div>;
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
                    accountName={hospitalData?.name}
                    userName={staffData?.name}
                />

                <div className="hospital-content">
                    {renderPage()}
                </div>

            </main>

        </div>
    );
}
