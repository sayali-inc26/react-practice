
import { useMemo, useState } from "react";

import {
    Eye,
    MoreHorizontal,
    ArrowUpDown,
    ShieldCheck
} from "lucide-react";

import {
    PageHeader,
    ActionButton,
    AddButton,
    ExportButton,
    SearchBar,
    Status,
    Pagination
} from "../components/Common/Common";

import "./DoctorManagement.css";

// Doctor Data
const doctorData = [
    { id: "DOC-001", name: "Dr. Ananya Sharma", initials: "AS", specialty: "Obstetrics & Gynaecology", hospital: "Cloudnine Hospital, Jayanagar", verification: "Approved", status: "Active" },
    { id: "DOC-002", name: "Dr. Rahul Mehta", initials: "RM", specialty: "Paediatrics", hospital: "Cloudnine Hospital, Malad", verification: "Pending", status: "Active" },
    { id: "DOC-003", name: "Dr. Priya Nair", initials: "PN", specialty: "Fertility & IVF", hospital: "Cloudnine Hospital, T. Nagar", verification: "Approved", status: "Active" },
    { id: "DOC-004", name: "Dr. Vikram Rao", initials: "VR", specialty: "Neonatology", hospital: "Cloudnine Hospital, Whitefield", verification: "Approved", status: "Active" },
    { id: "DOC-005", name: "Dr. Sneha Kapoor", initials: "SK", specialty: "Obstetrics & Gynaecology", hospital: "Cloudnine Hospital, Sector 14", verification: "Rejected", status: "Active" },
    { id: "DOC-006", name: "Dr. Anjali Pohekar", initials: "AP", specialty: "Physiotherapist", hospital: "Cloudnine Hospital, Sector 14", verification: "Approved", status: "Active" }
];

export default function DoctorManagement({ onNavigate }) {

    // State Management
    const [doctors] = useState(doctorData);

    const [search, setSearch] = useState("");
    const [specialty, setSpecialty] = useState("All specialties");
    const [hospital, setHospital] = useState("All hospitals");
    const [verification, setVerification] = useState("All verification");
    const [status, setStatus] = useState("All statuses");

    const [page, setPage] = useState(1);
    const [menu, setMenu] = useState("");

    const pageSize = 5;

    // Unique Filter Options
    const specialties = [...new Set(doctors.map(x => x.specialty))];
    const hospitals = [...new Set(doctors.map(x => x.hospital))];

    // Dashboard Counts
    const activeCount = doctors.filter(
        x => x.status === "Active"
    ).length;

    const pendingCount = doctors.filter(
        x => x.verification === "Pending"
    ).length;

    // Filter Doctors
    const filtered = useMemo(() => {

        return doctors.filter((doctor) => {

            const matchesSearch =
                `${doctor.name} ${doctor.id} ${doctor.specialty} ${doctor.hospital}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesSpecialty =
                specialty === "All specialties" ||
                doctor.specialty === specialty;

            const matchesHospital =
                hospital === "All hospitals" ||
                doctor.hospital === hospital;

            const matchesVerification =
                verification === "All verification" ||
                doctor.verification === verification;

            const matchesStatus =
                status === "All statuses" ||
                doctor.status === status;

            return (
                matchesSearch &&
                matchesSpecialty &&
                matchesHospital &&
                matchesVerification &&
                matchesStatus
            );

        });

    }, [doctors, search, specialty, hospital, verification, status]);

    // Pagination
    const pages = Math.max(
        1,
        Math.ceil(filtered.length / pageSize)
    );

    const visible = filtered.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    // Export Doctor Data
    function exportData() {

        const rows = [
            "Doctor ID,Doctor Name,Specialty,Hospital,Verification,Status",

            ...filtered.map((x) =>
                `"${x.id}","${x.name}","${x.specialty}","${x.hospital}","${x.verification}","${x.status}"`
            )
        ];

        const file = new Blob(
            [rows.join("\n")],
            { type: "text/csv" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(file);
        link.download = "doctors.csv";

        link.click();

        URL.revokeObjectURL(link.href);
    }

    // Reset Pagination When Filters Change
    function resetPage(callback) {
        callback();
        setPage(1);
    }

    return (

        <div className="doctor-page">

            {/* Page Header */}
            <PageHeader
                title="Doctor Management"
                description="Manage medical professionals, credentials and hospital assignments."
            >

                <ExportButton onClick={exportData} />

                <ActionButton onClick={() => onNavigate?.("Doctor Approvals")}>
                    <ShieldCheck size={17} />
                    Approvals
                    <span className="approval-count">{pendingCount}</span>
                </ActionButton>

                <AddButton onClick={() => onNavigate?.("Add Doctor")}>
                    Add Doctor
                </AddButton>

            </PageHeader>

            {/* Doctor Tabs */}
            <div className="doctor-tabs">

                <button className="doctor-tab active">
                    All doctors <b>{doctors.length}</b>
                </button>

                <span>{activeCount} active</span>

                <span className="awaiting-text">
                    {pendingCount} awaiting verification
                </span>

            </div>

            {/* Doctor Table Card */}
            <div className="doctor-table-card">

                {/* Search and Filters */}
                <div className="doctor-table-tools">

                    <SearchBar
                        value={search}
                        onChange={(value) =>
                            resetPage(() => setSearch(value))
                        }
                        placeholder="Search doctors..."
                    />

                    <select
                        value={specialty}
                        onChange={(e) =>
                            resetPage(() => setSpecialty(e.target.value))
                        }
                    >
                        <option>All specialties</option>

                        {specialties.map(x => (
                            <option key={x}>{x}</option>
                        ))}
                    </select>

                    <select
                        value={hospital}
                        onChange={(e) =>
                            resetPage(() => setHospital(e.target.value))
                        }
                    >
                        <option>All hospitals</option>

                        {hospitals.map(x => (
                            <option key={x}>{x}</option>
                        ))}
                    </select>

                    <select
                        value={verification}
                        onChange={(e) =>
                            resetPage(() => setVerification(e.target.value))
                        }
                    >
                        <option>All verification</option>
                        <option>Approved</option>
                        <option>Pending</option>
                        <option>Rejected</option>
                    </select>

                    <select
                        value={status}
                        onChange={(e) =>
                            resetPage(() => setStatus(e.target.value))
                        }
                    >
                        <option>All statuses</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>

                </div>

                {/* Doctor Table */}
                <div className="doctor-table-scroll">

                    <table className="doctor-data-table">

                        <thead>
                            <tr>

                                {[
                                    "Doctor",
                                    "Specialty",
                                    "Hospital",
                                    "Verification",
                                    "Status"
                                ].map(x => (

                                    <th key={x}>
                                        {x}
                                        <ArrowUpDown size={14} />
                                    </th>

                                ))}

                                <th>Actions</th>

                            </tr>
                        </thead>

                        <tbody>

                            {visible.map((doctor, index) => (

                                <tr key={doctor.id}>

                                    {/* Doctor Details */}
                                    <td>

                                        <div className="doctor-info">

                                            <div className={`doctor-avatar doctor-avatar-${index % 3}`}>
                                                {doctor.initials}
                                            </div>

                                            <div className="doctor-details">

                                                <strong>{doctor.name}</strong>

                                                <small>{doctor.id}</small>

                                            </div>

                                        </div>

                                    </td>

                                    {/* Specialty */}
                                    <td>{doctor.specialty}</td>

                                    {/* Hospital */}
                                    <td>{doctor.hospital}</td>

                                    {/* Verification */}
                                    <td>
                                        <Status value={doctor.verification} />
                                    </td>

                                    {/* Status */}
                                    <td>
                                        <Status value={doctor.status} />
                                    </td>

                                    {/* Actions */}
                                    <td>

                                        <div className="doctor-row-actions">

                                            <button
                                                title="View doctor"
                                                onClick={() => alert(`Viewing ${doctor.name}`)}
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                title="More actions"
                                                onClick={() =>
                                                    setMenu(menu === doctor.id ? "" : doctor.id)
                                                }
                                            >
                                                <MoreHorizontal size={19} />
                                            </button>

                                            {menu === doctor.id && (

                                                <div className="doctor-action-menu">

                                                    <button onClick={() => alert(`Edit ${doctor.name}`)}>
                                                        Edit
                                                    </button>

                                                    <button onClick={() => alert(`View ${doctor.name}`)}>
                                                        View Details
                                                    </button>

                                                </div>

                                            )}

                                        </div>

                                    </td>

                                </tr>

                            ))}

                            {/* Empty State */}
                            {visible.length === 0 && (

                                <tr>
                                    <td colSpan="6" className="doctor-empty-row">
                                        No doctors found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

                {/* Pagination */}
                <Pagination
                    page={page}
                    pages={pages}
                    onChange={setPage}
                    start={filtered.length ? (page - 1) * pageSize + 1 : 0}
                    end={Math.min(page * pageSize, filtered.length)}
                    total={filtered.length}
                    itemName="doctors"
                />

            </div>

            {/* Footer */}
            <div className="doctor-page-note">
                © 2026 Cloudnine Healthcare. All rights reserved.
            </div>

        </div>

    );
}
