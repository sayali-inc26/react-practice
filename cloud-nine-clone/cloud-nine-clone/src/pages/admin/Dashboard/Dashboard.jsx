
import { useEffect, useMemo, useState } from "react";

import { X } from "lucide-react";

import { signOut } from "firebase/auth";
// import { auth, useFirebase } from "../../../firebase/firebase";

import Sidebar from "../../admin/components/Sidebar/Sidebar";
import Topbar from "../../admin/components/Topbar/Topbar";

import DashboardHome from "../DashboardHome/DashboardHome";
import HospitalManagement from "../HospitalManagement/HospitalManagement";
import AddHospital from "../AddHospital/AddHospital";
import BranchManagement from "../BranchManagement/BranchManagement";

import DoctorManagement from "../DoctorManagement/DoctorManagement"
import AddDoctor from "../AddDoctor/AddDoctor";

// import {
//     subscribeDashboard,
//     updateApproval
// } from "../../../services/adminService";

import { exportReport } from "../../../utils/exportReport";

import "./Dashboard.css";

// Initial dashboard data
const empty = {
    hospitals: [],
    doctors: [],
    patients: [],
    appointments: [],
    activities: []
};

export default function Dashboard() {

    // State Management
    const [data, setData] = useState(empty);
    const [search, setSearch] = useState("");

    const [collapsed, setCollapsed] = useState(false);
    const [mobile, setMobile] = useState(false);

    const [active, setActive] = useState("Dashboard");

    const [toast, setToast] = useState("");
    const [error, setError] = useState("");

    // // Subscribe to Dashboard Data
    // useEffect(() => {
    //     return subscribeDashboard(setData, setError);
    // }, []);

    // Handle Logout
    useEffect(() => {

        const fn = () => {
            if (useFirebase && auth) {
                signOut(auth);
            }
        };

        window.addEventListener("cloudnine-logout", fn);

        return () => {
            window.removeEventListener("cloudnine-logout", fn);
        };

    }, []);

    // Hide Toast Automatically
    useEffect(() => {

        if (!toast) return;

        const t = setTimeout(() => {
            setToast("");
        }, 3500);

        return () => clearTimeout(t);

    }, [toast]);

    // Calculate Pending Approvals
    const pending =
        data.doctors.filter(x => x.status === "pending").length +
        data.hospitals.filter(x => x.status === "pending").length;

    // Filter Activities
    const activities = useMemo(() => {

        return data.activities.filter(x =>
            `${x.title || ""} ${x.description || ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [data.activities, search]);

    // Approve or Reject Hospital / Doctor
    async function decide(item, status) {

        try {

            // await updateApproval(item.type, item.id, status);

            if (!useFirebase) {

                const key =
                    item.type === "Doctor" ? "doctors" : "hospitals";

                setData(old => ({
                    ...old,
                    [key]: old[key].map(x =>
                        x.id === item.id ? { ...x, status } : x
                    )
                }));

            }

            setToast(`${item.title || item.name} ${status}.`);

        } catch (e) {

            setToast(`Update failed: ${e.message}`);

        }
    }

    // Render Selected Page

    function renderPage() {

        switch (active) {

            case "Dashboard":
                return (
                    <DashboardHome
                        data={data}
                        pending={pending}
                        activities={activities}
                        search={search}
                        decide={decide}
                        exportReport={exportReport}
                    />
                );

            case "Hospital Management":
            case "All Hospitals":
                return (
                    <HospitalManagement
                        onNavigate={setActive}
                    />
                );

            case "Add Hospital":
                return (
                    <AddHospital
                        onNavigate={setActive}
                    />
                );

            case "Branch Management":
            case "Manage Branches":
                return (
                    <BranchManagement
                        onNavigate={setActive}
                    />
                );

            case "Doctor Management":
                return <DoctorManagement onNavigate={setActive} />;

            case "Add Doctor":
                return <AddDoctor onNavigate={setActive} />;
            case "Patient Management":
                return <PatientManagement />;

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

        <div className={`shell ${collapsed ? "is-collapsed" : ""}`}>

            {/* Sidebar */}
            <Sidebar
                collapsed={collapsed}
                active={active}
                setActive={setActive}
                mobile={mobile}
                setMobile={setMobile}
            />

            {/* Main Content */}
            <main className="main">

                {/* Common Topbar */}
                <Topbar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    setMobile={setMobile}
                    search={search}
                    setSearch={setSearch}
                    pending={pending}
                    active={active}
                />

                {/* Page Content */}
                <div className="page-content">

                    {error && (
                        <p className="error">{error}</p>
                    )}

                    {renderPage()}

                </div>

            </main>

            {/* Toast Notification */}
            {toast && (

                <div className="toast">

                    {toast}

                    <button onClick={() => setToast("")}>
                        <X size={14} />
                    </button>

                </div>

            )}

        </div>
    );
}
