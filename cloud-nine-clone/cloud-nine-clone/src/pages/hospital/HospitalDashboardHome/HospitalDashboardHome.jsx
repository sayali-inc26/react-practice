
import {
    Building2,
    Stethoscope,
    UsersRound,
    CalendarCheck
} from "lucide-react";

import WelcomeBanner from "./components/WelcomeBanner/WelcomeBanner";
import StatCard from "./components/StatCard/StatCard";
import BranchOverview from "./components/BranchOverview/BranchOverview";
import HospitalAnalytics from "./components/HospitalAnalytics/HospitalAnalytics";

import "./HospitalDashboardHome.css";

export default function HospitalDashboardHome({ search, setActive }) {

    return (
        <div className="hospital-dashboard-home">

            <WelcomeBanner />

            <section className="hospital-stats">

                <StatCard
                    icon={Building2}
                    value="4"
                    label="Total Branches"
                    note="3 active"
                    color="purple"
                />

                <StatCard
                    icon={Stethoscope}
                    value="15"
                    label="Total Doctors"
                    note="11 active"
                    color="pink"
                />

                <StatCard
                    icon={UsersRound}
                    value="359"
                    label="Total Patients"
                    note="+10 new this month"
                    color="blue"
                />

                <StatCard
                    icon={CalendarCheck}
                    value="1033"
                    label="Total Appointments"
                    note="+4% vs previous 30 days"
                    color="green"
                />

            </section>


            <BranchOverview
                search={search}
                setActive={setActive}
            />

        
            <HospitalAnalytics />

        </div>
    );
}
