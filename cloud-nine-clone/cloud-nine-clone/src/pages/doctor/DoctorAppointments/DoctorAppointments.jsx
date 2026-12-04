import StatCard from "../DoctorDashboardHome/component/StatCard/StatCard";
import { useState } from "react";

import AppointmentDetailsModal from "../DoctorAppointments/components/AppointmentDetails/AppointmentDetails";
import AppointmentFilters from "../DoctorAppointments/components/AppointmentFilter/AppointmentFilter";
import AppointmentTable from "..//DoctorAppointments/components/AppointmentTable/AppointmentTable";

const appointmentData = [
    {
        id: "CN-2026-1041",
        patientName: "Meera Deshmukh",
        initials: "MD",
        age: 29,
        gender: "Female",
        date: "2026-12-03",
        time: "09:30 AM",
        type: "In-clinic",
        reason: "Second Trimester Antenatal Care",
        status: "Confirmed"
    },
    {
        id: "CN-2026-1042",
        patientName: "Priya Kulkarni",
        initials: "PK",
        age: 32,
        gender: "Female",
        date: "2026-12-03",
        time: "10:15 AM",
        type: "Online",
        reason: "PCOS Follow-up & Lab Review",
        status: "Pending"
    },
    {
        id: "CN-2026-1043",
        patientName: "Sneha Joshi",
        initials: "SJ",
        age: 27,
        gender: "Female",
        date: "2026-12-03",
        time: "11:00 AM",
        type: "In-clinic",
        reason: "First Trimester Ultrasound Review",
        status: "Completed"
    },
    {
        id: "CN-2026-1044",
        patientName: "Ritu Agarwal",
        initials: "RA",
        age: 35,
        gender: "Female",
        date: "2026-12-04",
        time: "12:00 PM",
        type: "Online",
        reason: "Postnatal Recovery Consultation",
        status: "Scheduled"
    },
    {
        id: "CN-2026-1045",
        patientName: "Kavita Nair",
        initials: "KN",
        age: 31,
        gender: "Female",
        date: "2026-12-05",
        time: "03:00 PM",
        type: "In-clinic",
        reason: "High-Risk Pregnancy Monitoring",
        status: "Confirmed"
    },
    {
        id: "CN-2026-1046",
        patientName: "Aarti Gokhale",
        initials: "AG",
        age: 38,
        gender: "Female",
        date: "2026-12-06",
        time: "04:30 PM",
        type: "In-clinic",
        reason: "Annual Preventive Gynaecology",
        status: "Cancelled"
    }
];

const initialFilters = {
    tab: "All",
    search: "",
    status: "All",
    type: "All",
    startDate: "",
    endDate: ""
};

import {
    UsersRound,
    CalendarDays,
    ClipboardCheck,
    MapPin
} from "lucide-react";

export default function DoctorAppointments() {

    const [appointments, setAppointments] = useState(appointmentData);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [filters, setFilters] = useState(initialFilters);

    // Filter appointments
    const filteredAppointments = appointments.filter((item) => {

        const searchMatch =
            `${item.patientName} ${item.id}`
                .toLowerCase()
                .includes(filters.search.toLowerCase());

        const statusMatch =
            filters.status === "All" ||
            item.status === filters.status;

        const typeMatch =
            filters.type === "All" ||
            item.type === filters.type;

        const startMatch =
            !filters.startDate || item.date >= filters.startDate;

        const endMatch =
            !filters.endDate || item.date <= filters.endDate;

        const tabMatch =
            filters.tab === "All" ||
            (filters.tab === "Upcoming" &&
                ["Confirmed", "Pending", "Scheduled"].includes(item.status)) ||
            (filters.tab === "Completed" &&
                item.status === "Completed") ||
            (filters.tab === "Cancelled" &&
                item.status === "Cancelled");

        return (
            searchMatch &&
            statusMatch &&
            typeMatch &&
            startMatch &&
            endMatch &&
            tabMatch
        );
    });

    // Tab counts
    const counts = {
        All: appointments.length,
        Upcoming: appointments.filter(x =>
            ["Confirmed", "Pending", "Scheduled"].includes(x.status)
        ).length,
        Completed: appointments.filter(x =>
            x.status === "Completed"
        ).length,
        Cancelled: appointments.filter(x =>
            x.status === "Cancelled"
        ).length
    };

    function viewAppointment(item) {
        alert(`Viewing appointment: ${item.id}`);
    }

    function moreActions(item) {
        alert(`More actions for: ${item.patientName}`);
    }

    function updateAppointment(updatedAppointment) {

        setAppointments(oldAppointments =>
            oldAppointments.map(item =>
                item.id === updatedAppointment.id
                    ? updatedAppointment
                    : item
            )
        );

        setSelectedAppointment(updatedAppointment);
    }

    return (
        <>
            <h1>My Appointments</h1>
            <h4>View and manage your patient appointments.</h4>

            <section className="stats">

                <StatCard
                    icon={UsersRound}
                    // value={data.patients.length || 12842}
                    label="Total Patients"
                    tone="green"
                />

                <StatCard
                    icon={CalendarDays}
                    // value={data.appointments.length || 8562}
                    label="Total Appointments"
                />

                <StatCard
                    icon={ClipboardCheck}
                    // value={pending}
                    label="Pending Approvals"
                    tone="yellow"
                />

                <StatCard
                    icon={MapPin}
                    value={58}
                    label="Active Branches"
                    tone="green"
                />

            </section>

            <div className="doctor-appointments">

                <AppointmentFilters
                    filters={filters}
                    onFilterChange={setFilters}
                    counts={counts}
                />

                <AppointmentTable
                    appointments={filteredAppointments}
                    onView={(item) => setSelectedAppointment(item)}
                />

                {selectedAppointment && (
                    <AppointmentDetailsModal
                        appointment={selectedAppointment}
                        onClose={() => setSelectedAppointment(null)}
                        onUpdate={updateAppointment}
                    />
                )}

            </div>
        </>
    )
}