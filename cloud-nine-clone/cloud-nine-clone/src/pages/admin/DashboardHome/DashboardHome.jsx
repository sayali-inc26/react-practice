import {
    Building2,
    Stethoscope,
    UsersRound,
    CalendarDays,
    ClipboardCheck,
    MapPin
} from "lucide-react";

import StatCard from "../components/StatCard/StatCard";
import WelcomeBanner from "../components/WelcomeBanner/WelcomeBanner";
import AppointmentAnalytics from "../components/AppointmentAnalytics/AppointmentAnalytics";
import HospitalDistribution from "../components/HospitalDistribution/HospitalDistribution";
import PendingApprovals from "../components/PendingApprovals/PendingApprovals";
import RecentActivities from "../components/RecentActivities/RecentActivities";

import "./DashboardHome.css";

export default function DashboardHome({
    data,
    pending,
    activities,
    search,
    decide,
    exportReport
}) {

    return (

        <div className="dashboard-content">

            <WelcomeBanner />

            {/* Statistics */}
            <section className="stats">

                <StatCard
                    icon={Building2}
                    value={data.hospitals.length || 24}
                    label="Total Hospitals"
                />

                <StatCard
                    icon={Stethoscope}
                    value={data.doctors.length || 486}
                    label="Total Doctors"
                    tone="blue"
                />

                <StatCard
                    icon={UsersRound}
                    value={data.patients.length || 12842}
                    label="Total Patients"
                    tone="green"
                />

                <StatCard
                    icon={CalendarDays}
                    value={data.appointments.length || 8562}
                    label="Total Appointments"
                />

                <StatCard
                    icon={ClipboardCheck}
                    value={pending}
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

            {/* Analytics */}
            <section className="grid">

                <AppointmentAnalytics />

                <HospitalDistribution
                    hospitals={data.hospitals}
                />

            </section>

            {/* Bottom Section */}
            <section className="grid lower">

                <PendingApprovals
                    doctors={data.doctors}
                    hospitals={data.hospitals}
                    onDecision={decide}
                    search={search}
                />

                <RecentActivities
                    activities={activities}
                />

            </section>

        </div>
    );
}