

import { useEffect, useMemo, useState } from "react";

import {
    Eye,
    MoreHorizontal,
    ArrowUpDown,
    ShieldCheck
} from "lucide-react";

import DoctorTable from "../../../components/common/DoctorTable/DoctorTable";

import {
    PageHeader,
    ActionButton,
    AddButton,
    ExportButton,
    SearchBar,
    Status,
    Pagination
} from "../components/Common/Common";


import { listenDoctors } from "../../../services/doctorService";

import "./DoctorManagement.css";

// Doctor Data
// const doctorData = [
//     { id: "DOC-001", name: "Dr. Ananya Sharma", initials: "AS", fees: 900, specialty: "Obstetrics & Gynaecology", hospital: "Cloudnine Hospital, Jayanagar", verification: "Approved", status: "Active" },
//     { id: "DOC-002", name: "Dr. Rahul Mehta", initials: "RM", fees: 900, specialty: "Paediatrics", hospital: "Cloudnine Hospital, Malad", verification: "Pending", status: "Active" },
//     { id: "DOC-003", name: "Dr. Priya Nair", initials: "PN", fees: 900, specialty: "Fertility & IVF", hospital: "Cloudnine Hospital, T. Nagar", verification: "Approved", status: "Active" },
//     { id: "DOC-004", name: "Dr. Vikram Rao", initials: "VR", fees: 900, specialty: "Neonatology", hospital: "Cloudnine Hospital, Whitefield", verification: "Approved", status: "Active" },
//     { id: "DOC-005", name: "Dr. Sneha Kapoor", initials: "SK", fees: 900, specialty: "Obstetrics & Gynaecology", hospital: "Cloudnine Hospital, Sector 14", verification: "Rejected", status: "Active" },
//     { id: "DOC-006", name: "Dr. Anjali Pohekar", initials: "AP", fees: 900, specialty: "Physiotherapist", hospital: "Cloudnine Hospital, Sector 14", verification: "Approved", status: "Active" }
// ];

export default function DoctorManagement({ onNavigate }) {


    const [doctors, setDoctors] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");
    // State Management
    // const [doctors] = useState(doctorData);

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

    useEffect(() => {

        const unsubscribe = listenDoctors(

            (data) => {

                setDoctors(data);

                setLoading(false);

            },

            (error) => {

                setError(error.message);

                setLoading(false);

            }

        );

        return () => unsubscribe();

    }, []);

    if (loading) {
        return <div className="doctor-page">Loading doctors...</div>;
    }

    if (error) {
        return <div className="doctor-page">{error}</div>;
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


                <DoctorTable doctors={doctors} />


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
