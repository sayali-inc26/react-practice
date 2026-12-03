import { useMemo, useState } from "react";

import {
    Eye,
    MoreHorizontal,
    ArrowUpDown,
    ShieldCheck
} from "lucide-react"

import { PageHeader, ActionButton, ExportButton, SearchBar, Status, Pagination } from "../components/Common/Common";

import "./PatientManagement.css";

const patientData = [
    { id: "PAT-001", name: "Aditi Verma", initials: "AV", email: "aditi.v@example.com", phone: "+91 •••••• 3210", appointments: "8", registered: "2026-11-26", status: "Active" },
    { id: "PAT-002", name: "Neha Gupta", initials: "NG", email: "neha.g@example.com", phone: "+91 ••••••  8211", appointments: "12", registered: "2026-11-25", status: "Active" },
    { id: "PAT-003", name: "Riya Patel", initials: "RP", email: "riya.p@example.com", phone: "+91 •••••• 4452", appointments: "3", registered: "2026-11-24", status: "Active" },
    { id: "PAT-004", name: "Kavya Iyer", initials: "KI", email: "kavya.i@example.com", phone: "+91 •••••• 6753", appointments: "6", registered: "2026-11-22", status: "Inactive" },
    { id: "PAT-005", name: "Sana Khan", initials: "SK", email: "sana.k@example.com", phone: "+91 •••••• 2344", appointments: "4", registered: "2026-11-20", status: "Active" }
]

export default function PatientManagement({ onNavigate }) {

    const [patient] = useState(patientData);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All stauses");
    const [date, setDate] = useState("");

    const [page, setPage] = useState(1);
    const [menu, setMenu] = useState("");

    const pageSize = 5;

    const registered = [...new Set(patient.map(x => x.registered))];

    const activeCount = patient.filter(
        x => x.status === "Active"
    ).length;

    const filtered = useMemo(() => {
        return patient.filter((patient) => {
            const matchesSearch =
                `${patient.name} ${patient.id} ${patient.email} ${patient.phone}`
                    .toLowerCase()
                    .includes(search.toLowerCase());

            const matchesStatus =
                status === "All statuses" ||
                patient.status === status;

            return (
                matchesSearch &&
                matchesStatus
            );
        });
    }, [patient, search, registered, status]);

    const pages = Math.max(
        1,
        Math.ceil(filtered.length / pageSize)
    );

    const visible = filtered.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    function exportData() {

        const rows = [
            "Patient ID, Patient Name, Patient Email, Appointments, Registered, Status",

            ...filtered.map((x) =>
                `"${x.id}",${x.name}, ${x.appointments}, ${x.registered}, ${x.status}`
            )
        ];

        const file = new Blob(
            [rows.join("\n")],
            { type: "text/csv" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(file);
        link.download = "patients.csv";

        link.click();

        URL.revokeObjectURL(link.href);
    }

    function resetPage(callback) {
        callback();
        setPage(1);
    }


    return (
        <>

            <div className="patient-page">

                <PageHeader
                    title="Patient Management"
                    description="View patient accounts and appointment history with privacy in mind."
                >
                    <ExportButton onClick={exportData} />

                </PageHeader>

                <div className="patient-tabs">
                    <button className="patient-tab active">
                        All Patients <b>{patient.length}</b>
                    </button>

                    <span>{activeCount} active</span>

                </div>

                <div className="patient-table-card">
                    <div className="patient-table-tools">
                        <SearchBar
                            value={search}
                            onChange={(value) => resetPage(() => setSearch(value))}

                            placeholder="Search patients..."
                        />

                        <select
                            value={status}
                            onChange={(e) =>
                                resetPage(() => setStatus(e.target.value))
                            }
                        >
                            <option value="">All statuses</option>
                            <option value="">Active</option>
                            <option value="">Inactive</option>
                        </select>
                    </div>

                    <div className="patient-table-scroll">
                        <table className="doctor-data-table">
                            <thead>
                                <tr>
                                    {[
                                        "Patients",
                                        "Email address",
                                        "Phone Number",
                                        "Appointments",
                                        "Registered",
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

                                {visible.map((patient, index) => (
                                    <tr key={patient.id}>
                                        <td>
                                            <div className="patient-info">

                                                <div className={`patient-avatat patient-avatr-${index % 3}`}>
                                                    {patient.initials}
                                                </div>

                                                <div className="patient-details">
                                                    <strong>{patient.name}</strong>
                                                    <small>{patient.id}</small>
                                                </div>

                                            </div>
                                        </td>

                                        <td>{patient.email}</td>

                                        <td>{patient.phone}</td>

                                        <td>{patient.appointments}</td>

                                        <td>{patient.registered}</td>

                                        <td>
                                            <Status value={patient.status} />
                                        </td>

                                        <td>
                                            <div className="patient-row-actions">
                                                <button
                                                    title="View Patient"
                                                    onClick={() => alert(`Viewing ${patient.name}`)}
                                                >
                                                    <Eye size={18} />
                                                </button>

                                                <button
                                                    title="More actions"
                                                    onClick={() =>
                                                        setMenu(menu === patient.id ? "" : patient.id)
                                                    }
                                                >
                                                    <MoreHorizontal size={19} />

                                                </button>

                                                {
                                                    menu === patient.id && (
                                                        <div className="patient-action-menu">
                                                            <button onClick={() => alert(`Edit ${patient.name}`)}>Edit</button>
                                                            <button onClick={() => alert(`View ${patient.name}`)}>View Details</button>
                                                        </div>
                                                    )
                                                }
                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {visible.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="patient-empty-row">
                                            No patients found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>
                    </div>
                    <Pagination
                        page={page}
                        pages={pages}
                        onChange={setPage}
                        start={filtered.length ? (page -1)*pageSize +1:0}
                        end={Math.min(page *pageSize,filtered.length)}
                        total={filtered.length}
                        itemName="patients"
                    />

                </div>

                <div className="doctor-page-note">
                     © 2026 Cloudnine Healthcare. All rights reserved.
                </div>
            </div>

        </>
    )
}