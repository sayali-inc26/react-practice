
import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import { signOut } from "firebase/auth";


// import BranchDetail from "../components/BranchDetail/BranchDetail";
// import BranchManagement from "../HospitalBranchManagement/HospitalBranchManagement";

import Sidebar from "../../admin/components/Sidebar/Sidebar";
import Topbar from "../../admin/components/Topbar/Topbar";

import DashboardHome from "../DashboardHome/DashboardHome";
import HospitalManagement from "../HospitalManagement/HospitalManagement";
import AddHospital from "../AddHospital/AddHospital";
import BranchManagement from "../BranchManagement/BranchManagement";
import DoctorManagement from "../DoctorManagement/DoctorManagement";
import AddDoctor from "../../../components/common/AddDoctor/AddDoctor";
import AppointmentManagement from "../AppointmentManagement/AppointmentManagement";

import { exportReport } from "../../../utils/exportReport";
import "./Dashboard.css";

const empty = {
    hospitals: [],
    doctors: [],
    patients: [],
    appointments: [],
    activities: []
};

export default function Dashboard() {

    const [data, setData] = useState(empty);
    const [search, setSearch] = useState("");

    const [collapsed, setCollapsed] = useState(false);
    const [mobile, setMobile] = useState(false);

    const [active, setActive] = useState("Dashboard");

    const [toast, setToast] = useState("");
    const [error, setError] = useState("");

    const [selectedBranch, setSelectedBranch] = useState(null);

    // Open selected branch details
    function handleViewBranch(branch) {
        setSelectedBranch(branch);
        setActive("Branch Management");
    }

    // Back to branch list
    function handleBackToBranches() {
        setSelectedBranch(null);
    }

    // Sidebar navigation
    function handleNavigate(page) {
        setActive(page);

        if (page === "Branch Management" || page === "Manage Branches") {
            setSelectedBranch(null);
        }
    }

    // Logout
    useEffect(() => {

        const fn = () => {
            signOut(auth);
        };

        window.addEventListener("cloudnine-logout", fn);

        return () => {
            window.removeEventListener("cloudnine-logout", fn);
        };

    }, []);

    // Hide Toast
    useEffect(() => {

        if (!toast) return;

        const timer = setTimeout(() => {
            setToast("");
        }, 3500);

        return () => clearTimeout(timer);

    }, [toast]);

    // Pending Approvals
    const pending =
        data.doctors.filter(x => x.status === "pending").length +
        data.hospitals.filter(x => x.status === "pending").length;

    // Recent Activities Search
    const activities = useMemo(() => {

        return data.activities.filter(x =>
            `${x.title || ""} ${x.description || ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [data.activities, search]);

    // Approve or Reject
    async function decide(item, status) {

        const key = item.type === "Doctor" ? "doctors" : "hospitals";

        setData(old => ({
            ...old,
            [key]: old[key].map(x =>
                x.id === item.id ? { ...x, status } : x
            )
        }));

        setToast(`${item.title || item.name} ${status}.`);

    }

    // Page Navigation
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
                return <HospitalManagement onNavigate={handleNavigate} />;

            case "Add Hospital":
                return <AddHospital onNavigate={handleNavigate} />;

            case "Branch Management":
            case "Manage Branches":

                // Show branch details if a branch is selected
                if (selectedBranch) {
                    return (
                        <BranchDetail
                            branch={selectedBranch}
                            onBack={handleBackToBranches}
                            onManageDoctors={() => {
                                setSelectedBranch(null);
                                setActive("Doctor Management");
                            }}
                        />
                    );
                }

                // Otherwise show branch list
                return (
                    <BranchManagement
                        onNavigate={handleNavigate}
                        onViewBranch={handleViewBranch}
                    />
                );

            case "Doctor Management":
                return <DoctorManagement onNavigate={handleNavigate} />;

            case "Add Doctor":
                return <AddDoctor onNavigate={handleNavigate} />;

            case "Appointment Management":
                return <AppointmentManagement onNavigate={handleNavigate} />;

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

            <Sidebar
                collapsed={collapsed}
                active={active}
                setActive={handleNavigate}
                mobile={mobile}
                setMobile={setMobile}
            />

            <main className="main">

                <Topbar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    setMobile={setMobile}
                    search={search}
                    setSearch={setSearch}
                    pending={pending}
                    active={active}
                />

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
    );
}
