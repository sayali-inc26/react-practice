import { useEffect, useState } from "react";

import {
    Stethoscope,
    UsersRound,
    CalendarDays,
    UserRoundCheck,
    ArrowLeft
} from "lucide-react";

import StatCard from "../HospitalDashboardHome/components/StatCard/StatCard";

import BranchInfo from "./components/BranchInfo/BranchInfo";
import BranchDoctorCard from "./components/BranchDoctorCard/BranchDoctorCard";

import "./BranchDetail.css";

const sampleDoctors = [
    {
        id: 1,
        name: "Dr. Lakshmi Menon",
        specialty: "Obstetrics & Gynaecology",
        status: "On Leave",
        qualification: "MBBS, MS (OBG)",
        experience: 9,
        fee: 850
    },
    {
        id: 2,
        name: "Dr. Karthik Reddy",
        specialty: "Paediatrics",
        status: "On Leave",
        qualification: "MBBS, MD (Paediatrics)",
        experience: 7,
        fee: 700
    }
];

export default function BranchDetail({
    branch,
    onBack,
    onEditBranch,
    onManageDoctors
}) {
    const [currentBranch, setCurrentBranch] = useState(branch);

    useEffect(() => {
        setCurrentBranch(branch);
    }, [branch]);

    if (!currentBranch) return null;

    // Temporary sample doctors for the BR-004 screenshot
    const doctors = currentBranch.doctorList ||
        (currentBranch.code === "BR-004" ? sampleDoctors : []);

    const activeDoctors = doctors.filter(
        (doctor) => doctor.status === "Available"
    ).length;

    function toggleStatus() {
        setCurrentBranch((previous) => ({
            ...previous,
            status:
                previous.status?.toLowerCase() === "active"
                    ? "Inactive"
                    : "Active"
        }));
    }

    return (
        <div className="branch-detail-page">

            <button className="back-branch-btn" onClick={onBack}>
                <ArrowLeft size={17} />
                Back to Branch Management
            </button>

            <BranchInfo
                branch={currentBranch}
                onEdit={() => onEditBranch?.(currentBranch)}
                onToggleStatus={toggleStatus}
            />

            <section className="branch-detail-stats">

                <StatCard
                    icon={Stethoscope}
                    value={currentBranch.doctors || doctors.length}
                    label="Total Doctors"
                    color="purple"
                />

                <StatCard
                    icon={UsersRound}
                    value={currentBranch.patients || 0}
                    label="Total Patients"
                    color="blue"
                />

                <StatCard
                    icon={CalendarDays}
                    value={currentBranch.appointments || 0}
                    label="Total Appointments"
                    color="pink"
                />

                <StatCard
                    icon={UserRoundCheck}
                    value={activeDoctors}
                    label="Active Doctors"
                    color="green"
                />

            </section>

            <section className="branch-doctors-section">

                <div className="branch-doctors-heading">
                    <div>
                        <h2>Doctors Assigned to This Branch</h2>
                        <p>
                            {doctors.length} doctors belong to {currentBranch.name}.
                        </p>
                    </div>

                    <div className="branch-doctors-actions">
                        <button
                            className="manage-doctors-btn"
                            onClick={onManageDoctors}
                        >
                            Manage Doctors
                        </button>

                        <button
                            className="add-doctor-btn"
                            onClick={onManageDoctors}
                        >
                            + Add Doctor to This Branch
                        </button>
                    </div>
                </div>

                <div className="branch-doctors-list">
                    {doctors.length > 0 ? (
                        doctors.map((doctor) => (
                            <BranchDoctorCard
                                key={doctor.id}
                                doctor={doctor}
                                onViewDoctor={onManageDoctors}
                            />
                        ))
                    ) : (
                        <p className="no-branch-doctors">
                            No doctors are assigned to this branch yet.
                        </p>
                    )}
                </div>

            </section>

        </div>
    );
}