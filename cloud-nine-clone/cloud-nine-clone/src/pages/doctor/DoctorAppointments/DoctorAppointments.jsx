
import { useState, useEffect } from "react";

import {
    UsersRound,
    CalendarDays,
    ClipboardCheck,
    MapPin
} from "lucide-react";

import StatCard from "../DoctorDashboardHome/component/StatCard/StatCard";

import AppointmentDetails from "../DoctorAppointments/components/AppointmentDetails/AppointmentDetails";
import AppointmentFilters from "../DoctorAppointments/components/AppointmentFilter/AppointmentFilter";
import AppointmentTable from "../DoctorAppointments/components/AppointmentTable/AppointmentTable";

import { getCurrentStaffProfile } from "../../../services/staffAuthService";
import { listenDoctorAppointments, updateAppointment } from "../../../services/appointmentService";

const initialFilters = {
    tab: "All",
    search: "",
    status: "All",
    type: "All",
    startDate: "",
    endDate: ""
};

export default function DoctorAppointments() {

    const [appointments, setAppointments] = useState([]);
    const [selectedAppointment, setSelectedAppointment] = useState(null);
    const [filters, setFilters] = useState(initialFilters);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Load only the logged-in doctor's appointments
    useEffect(() => {

        let unsubscribe = null;
        let cancelled = false;

        async function loadAppointments() {

            try {

                const profile = await getCurrentStaffProfile();

                if (cancelled) return;

                if (!profile || profile.role !== "doctor") {
                    setError("Doctor account not found.");
                    setLoading(false);
                    return;
                }

                const doctorId = profile.doctorData?.id;

                if (!doctorId) {
                    setError("Doctor profile ID not found.");
                    setLoading(false);
                    return;
                }

                unsubscribe = listenDoctorAppointments(
                    doctorId,

                    (doctorAppointments) => {
                        setAppointments(doctorAppointments);
                        setLoading(false);
                    },

                    (error) => {
                        setError(error.message);
                        setLoading(false);
                    }
                );

            } catch (error) {

                console.error(error);
                setError("Unable to load appointments.");
                setLoading(false);

            }
        }

        loadAppointments();

        return () => {
            cancelled = true;

            if (unsubscribe) {
                unsubscribe();
            }
        };

    }, []);

    // Filter appointments
    const filteredAppointments = appointments.filter((item) => {

        const searchMatch =
            `${item.patientName || ""} ${item.id || ""}`
                .toLowerCase()
                .includes(filters.search.toLowerCase());

        const statusMatch =
            filters.status === "All" ||
            item.status === filters.status;

        const typeMatch =
            filters.type === "All" ||
            item.consultationType === filters.type ||
            item.type === filters.type;

        const startMatch =
            !filters.startDate ||
            item.appointmentDate >= filters.startDate ||
            item.date >= filters.startDate;

        const endMatch =
            !filters.endDate ||
            item.appointmentDate <= filters.endDate ||
            item.date <= filters.endDate;

        const tabMatch =
            filters.tab === "All" ||
            (
                filters.tab === "Upcoming" &&
                ["Confirmed", "Pending", "Scheduled"].includes(item.status)
            ) ||
            (
                filters.tab === "Completed" &&
                item.status === "Completed"
            ) ||
            (
                filters.tab === "Cancelled" &&
                item.status === "Cancelled"
            );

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

        Upcoming: appointments.filter(item =>
            ["Confirmed", "Pending", "Scheduled"].includes(item.status)
        ).length,

        Completed: appointments.filter(item =>
            item.status === "Completed"
        ).length,

        Cancelled: appointments.filter(item =>
            item.status === "Cancelled"
        ).length
    };

    async function handleAppointmentUpdate(updatedFields) {

        try {

            await updateAppointment(
                selectedAppointment.id,
                updatedFields
            );

            // Update selected appointment in the details modal
            setSelectedAppointment(previous => ({
                ...previous,
                ...updatedFields
            }));

        } catch (error) {

            console.error("Failed to update appointment:", error);

            alert("Unable to update appointment. Please try again.");

            throw error;
        }
    }

    const totalPatients = new Set(
        appointments.map(item => item.patientId).filter(Boolean)
    ).size;

    const pendingAppointments = appointments.filter(
        item => item.status === "Pending"
    ).length;

    return (
        <>
            <h1>My Appointments</h1>
            <h4>View and manage your patient appointments.</h4>

            <section className="stats">

                <StatCard
                    icon={UsersRound}
                    value={totalPatients}
                    label="Total Patients"
                    tone="green"
                />

                <StatCard
                    icon={CalendarDays}
                    value={appointments.length}
                    label="Total Appointments"
                />

                <StatCard
                    icon={ClipboardCheck}
                    value={pendingAppointments}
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

                {loading && (
                    <p>Loading your appointments...</p>
                )}

                {!loading && error && (
                    <p>{error}</p>
                )}

                {!loading && !error && (
                    <AppointmentTable
                        appointments={appointments}
                        onView={(item) => setSelectedAppointment(item)}
                        onMore={(item) => setSelectedAppointment(item)}
                    />
                )}

                {selectedAppointment && (
                    <AppointmentDetails
                        appointment={selectedAppointment}
                        onClose={() => setSelectedAppointment(null)}
                        onUpdate={handleAppointmentUpdate}
                    />
                )}

            </div>
        </>
    );
}
