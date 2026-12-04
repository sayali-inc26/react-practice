
import {
    UsersRound,
    CalendarDays,
    ClipboardCheck,
    MapPin
} from "lucide-react";

import WelcomeBanner from "../DoctorDashboardHome/component/WelcomeBanner/WelcomeBanner";
import StatCard from "../DoctorDashboardHome/component/StatCard/StatCard";
import AppointmentSchedule from "../DoctorDashboardHome/component/AppointmentSchedule/AppointmentSchedule";
import AppointmentAnalytics from "../DoctorDashboardHome/component/AppointmentAnalytics/AppointmentAnalytics";

export default function DoctorDashboardHome({
    onNavigate,
    onViewAppointment
}) {

    return (
        <div className="doctor-dashboard-content">

            <WelcomeBanner />

            {/* Statistics */}
            <section className="stats">

                <StatCard
                    icon={UsersRound}
                    value={12842}
                    label="Total Patients"
                    tone="green"
                />

                <StatCard
                    icon={CalendarDays}
                    value={8562}
                    label="Total Appointments"
                />

                <StatCard
                    icon={ClipboardCheck}
                    value={12}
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

            {/* Appointment Schedule */}
            <AppointmentSchedule
                onNavigate={onNavigate}
                onViewAppointment={onViewAppointment}
            />

            

        </div>
    );
}
