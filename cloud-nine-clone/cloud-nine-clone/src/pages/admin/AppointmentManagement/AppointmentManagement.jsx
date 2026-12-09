
import { useEffect, useMemo, useState } from "react";

import {
    Eye,
    ArrowUpDown,
    CalendarDays,
    Building2,
    Stethoscope
} from "lucide-react";

import {
    PageHeader,
    ExportButton,
    SearchBar,
    Status,
    Pagination
} from "../components/Common/Common";

import { listenAllAppointments } from "../../../services/appointmentService";

import "./AppointmentManagement.css";

export default function AppointmentManagement() {

    const [appointments, setAppointments] = useState([]);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All statuses");
    const [date, setDate] = useState("");

    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const pageSize = 10;

    // Get all appointments from Firestore
    useEffect(() => {

        const unsubscribe = listenAllAppointments(
            (data) => {
                setAppointments(data);
                setLoading(false);
                setError("");
            },
            (error) => {
                setError(error.message || "Unable to load appointments.");
                setLoading(false);
            }
        );

        return () => unsubscribe();

    }, []);

    // Get appointment date
    function getAppointmentDate(item) {
        return item.appointmentDate || item.date || "";
    }

    // Get appointment time
    function getAppointmentTime(item) {
        return item.appointmentTime || item.time || "Not available";
    }

    // Get patient name
    function getPatientName(item) {
        return item.patientName || "Unknown patient";
    }

    // Get consultation type
    function getConsultationType(item) {
        return item.consultationType || item.type || "In-clinic";
    }

    // Status counts
    const pendingCount = appointments.filter(
        item => item.status === "Pending"
    ).length;

    const confirmedCount = appointments.filter(
        item => item.status === "Confirmed"
    ).length;

    const completedCount = appointments.filter(
        item => item.status === "Completed"
    ).length;

    // Filter appointments
    const filtered = useMemo(() => {

        return appointments.filter((item) => {

            const searchText = `
                ${item.id || ""}
                ${item.patientName || ""}
                ${item.patientEmail || ""}
                ${item.patientPhone || ""}
                ${item.doctorName || ""}
                ${item.doctorId || ""}
                ${item.hospitalName || ""}
                ${item.branchName || ""}
            `.toLowerCase();

            const matchesSearch =
                searchText.includes(search.toLowerCase());

            const matchesStatus =
                status === "All statuses" ||
                item.status === status;

            const matchesDate =
                !date || getAppointmentDate(item) === date;

            return matchesSearch && matchesStatus && matchesDate;
        });

    }, [appointments, search, status, date]);

    // Pagination
    const pages = Math.max(
        1,
        Math.ceil(filtered.length / pageSize)
    );

    const visible = filtered.slice(
        (page - 1) * pageSize,
        page * pageSize
    );

    // Reset page when filters change
    function resetPage(callback) {
        callback();
        setPage(1);
    }

    // Export appointment data
    function exportData() {

        const headings = [
            "Appointment ID",
            "Patient Name",
            "Patient Email",
            "Patient Phone",
            "Doctor Name",
            "Doctor ID",
            "Hospital Name",
            "Branch Name",
            "Appointment Date",
            "Appointment Time",
            "Consultation Type",
            "Status"
        ];

        const rows = filtered.map((item) => [

            item.id,
            item.patientName,
            item.patientEmail,
            item.patientPhone,
            item.doctorName,
            item.doctorId,
            item.hospitalName,
            item.branchName,
            getAppointmentDate(item),
            getAppointmentTime(item),
            getConsultationType(item),
            item.status

        ]);

        const csv = [headings, ...rows]
            .map(row =>
                row.map(value =>
                    `"${String(value ?? "").replace(/"/g, '""')}"`
                ).join(",")
            )
            .join("\n");

        const file = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const link = document.createElement("a");

        link.href = URL.createObjectURL(file);
        link.download = "appointments.csv";

        link.click();

        URL.revokeObjectURL(link.href);
    }

    // View appointment details
    function viewAppointment(item) {

        alert(
            `Appointment ID: ${item.id}\n\n` +
            `Patient: ${getPatientName(item)}\n` +
            `Doctor: ${item.doctorName || "Not available"}\n` +
            `Branch: ${item.branchName || "Not available"}\n` +
            `Hospital: ${item.hospitalName || "Not available"}\n` +
            `Date: ${getAppointmentDate(item)}\n` +
            `Time: ${getAppointmentTime(item)}\n` +
            `Status: ${item.status || "Pending"}`
        );
    }

    return (

        <div className="patient-page">

            <PageHeader
                title="Appointment Management"
                description="View and monitor all patient appointments across doctors, branches and hospitals."
            >
                <ExportButton onClick={exportData} />
            </PageHeader>

            {/* Appointment Summary */}
            <div className="patient-tabs">

                <button className="patient-tab active">
                    All Appointments <b>{appointments.length}</b>
                </button>

                <span>{pendingCount} pending</span>
                <span>{confirmedCount} confirmed</span>
                <span>{completedCount} completed</span>

            </div>

            {/* Appointment Table */}
            <div className="patient-table-card">

                <div className="patient-table-tools">

                    <SearchBar
                        value={search}
                        onChange={(value) =>
                            resetPage(() => setSearch(value))
                        }
                        placeholder="Search patient, doctor, branch or appointment ID..."
                    />

                    <select
                        value={status}
                        onChange={(e) =>
                            resetPage(() => setStatus(e.target.value))
                        }
                    >
                        <option value="All statuses">All statuses</option>
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Rejected">Rejected</option>
                    </select>

                    <input
                        type="date"
                        value={date}
                        onChange={(e) =>
                            resetPage(() => setDate(e.target.value))
                        }
                    />

                </div>

                {loading && (
                    <p className="patient-empty-row">
                        Loading appointments...
                    </p>
                )}

                {error && (
                    <p className="patient-empty-row">
                        {error}
                    </p>
                )}

                {!loading && !error && (

                    <div className="patient-table-scroll">

                        <table className="patient-data-table">

                            <thead>
                                <tr>
                                    {[
                                        // "Appointment ID",
                                        "Patient",
                                        "Doctor",
                                        "Hospital / Branch",
                                        "Date",
                                        "Time",
                                        "Type",
                                        "Status"
                                    ].map((heading) => (
                                        <th key={heading}>
                                            {heading}
                                            <ArrowUpDown size={14} />
                                        </th>
                                    ))}

                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {visible.map((item, index) => (

                                    <tr key={item.id}>

                                        {/* Appointment ID
                                        <td>
                                            <strong>{item.id}</strong>
                                        </td> */}

                                        {/* Patient */}
                                        <td>
                                            <div className="patient-info">

                                                <div className={`patient-avatar patient-avatr-${index % 3}`}>
                                                    {(item.patientName || "P")
                                                        .split(" ")
                                                        .filter(Boolean)
                                                        .map(word => word[0])
                                                        .join("")
                                                        .slice(0, 2)
                                                        .toUpperCase()}
                                                </div>

                                                <div className="patient-details">
                                                    <strong>
                                                        {getPatientName(item)}
                                                    </strong>

                                                    <small>
                                                        {item.patientPhone || item.patientEmail || "No contact details"}
                                                    </small>
                                                </div>

                                            </div>
                                        </td>

                                        {/* Doctor */}
                                        <td>
                                            <div className="patient-details">
                                                <strong>
                                                    <Stethoscope size={14} />
                                                    {" "}{item.doctorName || "Not available"}
                                                </strong>

                                                <small>
                                                    ID: {item.doctorId || "Not available"}
                                                </small>
                                            </div>
                                        </td>

                                        {/* Hospital and Branch */}
                                        <td>
                                            <div className="patient-details">
                                                <strong>
                                                    <Building2 size={14} />
                                                    {" "}{item.hospitalName || "Not available"}
                                                </strong>

                                                <small>
                                                    Branch: {item.branchName || "Not available"}
                                                </small>
                                            </div>
                                        </td>

                                        {/* Date */}
                                        <td>
                                            {getAppointmentDate(item)}
                                        </td>

                                        {/* Time */}
                                        <td>
                                            {getAppointmentTime(item)}
                                        </td>

                                        {/* Type */}
                                        <td>
                                            {getConsultationType(item)}
                                        </td>

                                        {/* Status */}
                                        <td>
                                            <Status
                                                value={item.status || "Pending"}
                                            />
                                        </td>

                                        {/* Actions */}
                                        <td>
                                            <div className="patient-row-actions">

                                                <button
                                                    title="View Appointment"
                                                    onClick={() => viewAppointment(item)}
                                                >
                                                    <Eye size={18} />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))}

                                {visible.length === 0 && (

                                    <tr>
                                        <td
                                            colSpan="9"
                                            className="patient-empty-row"
                                        >
                                            No appointments found.
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

                {!loading && !error && (
                    <Pagination
                        page={page}
                        pages={pages}
                        onChange={setPage}
                        start={filtered.length ? (page - 1) * pageSize + 1 : 0}
                        end={Math.min(page * pageSize, filtered.length)}
                        total={filtered.length}
                        itemName="appointments"
                    />
                )}

            </div>

            <div className="patient-page-note">
                © 2026 Cloudnine Healthcare. All rights reserved.
            </div>

        </div>
    );
}
