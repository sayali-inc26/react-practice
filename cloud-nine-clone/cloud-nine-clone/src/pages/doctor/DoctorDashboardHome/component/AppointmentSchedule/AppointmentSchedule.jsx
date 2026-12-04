
import {
    Clock,
    CalendarDays,
    Eye,
    ArrowRight,
    UserRound,
    Video,
    Building2
} from "lucide-react";

import AppointmentAnalytics from "../AppointmentAnalytics/AppointmentAnalytics";

import "./AppointmentSchedule.css";

const todayAppointments = [
    {
        id: "CN-2026-1041",
        name: "Meera Deshmukh",
        initials: "MD",
        age: 29,
        gender: "Female",
        time: "09:30 AM",
        type: "In-clinic",
        reason: "Second Trimester Antenatal Checkup",
        status: "Confirmed"
    },
    {
        id: "CN-2026-1042",
        name: "Priya Kulkarni",
        initials: "PK",
        age: 32,
        gender: "Female",
        time: "10:15 AM",
        type: "Online",
        reason: "PCOS Follow-up & Lab Review",
        status: "Pending"
    },
    {
        id: "CN-2026-1043",
        name: "Sneha Joshi",
        initials: "SJ",
        age: 27,
        gender: "Female",
        time: "11:00 AM",
        type: "In-clinic",
        reason: "First Trimester Ultrasound Review",
        status: "Completed"
    },
    {
        id: "CN-2026-1044",
        name: "Ritu Agarwal",
        initials: "RA",
        age: 35,
        gender: "Female",
        time: "12:00 PM",
        type: "Online",
        reason: "Postnatal Recovery Consultation",
        status: "Scheduled"
    },
    {
        id: "CN-2026-1045",
        name: "Kavita Nair",
        initials: "KN",
        age: 31,
        gender: "Female",
        time: "03:00 PM",
        type: "In-clinic",
        reason: "High-Risk Pregnancy Monitoring",
        status: "Confirmed"
    },
    {
        id: "CN-2026-1046",
        name: "Aarti Gokhale",
        initials: "AG",
        age: 38,
        gender: "Female",
        time: "04:30 PM",
        type: "In-clinic",
        reason: "Annual Preventive Gynaecology Exam",
        status: "Pending"
    }
];

const upcomingAppointments = [
    {
        id: "CN-2026-1047",
        name: "Neha Patil",
        date: "2026-12-05",
        time: "10:00 AM",
        type: "Online",
        status: "Scheduled"
    },
    {
        id: "CN-2026-1048",
        name: "Shruti Menon",
        date: "2026-12-05",
        time: "11:30 AM",
        type: "In-clinic",
        status: "Confirmed"
    },
    {
        id: "CN-2026-1049",
        name: "Pooja Chavan",
        date: "2026-12-06",
        time: "09:45 AM",
        type: "Online",
        status: "Pending"
    }
];

export default function AppointmentSchedule({
    onNavigate,
    onViewAppointment
}) {

    function viewAppointment(item) {
        if (onViewAppointment) {
            onViewAppointment(item);
        } else {
            onNavigate?.("My Appointments");
        }
    }

    return (
        <div className="doctor-home">

            {/* Dashboard Cards */}
            <div className="doctor-home-grid">

                <div className="doctor-left-cards">
                    {/* Today's Schedule */}
                    <section className="schedule-card">

                        <div className="card-heading">
                            <div>
                                <h3>Today's Appointment Schedule</h3>
                                <p>6 consultations scheduled for today</p>
                            </div>

                            <button
                                className="view-all"
                                onClick={() => onNavigate?.("My Appointments")}
                            >
                                View All <ArrowRight size={17} />
                            </button>
                        </div>

                        <div className="schedule-list">

                            {todayAppointments.map((item) => (

                                <div className="schedule-item" key={item.id}>

                                    <div className="schedule-patient">

                                        <div className="schedule-avatar">
                                            {item.initials}
                                        </div>

                                        <div className="schedule-details">
                                            <div className="schedule-name">
                                                <strong>{item.name}</strong>
                                                <small>
                                                    {item.age} yrs · {item.gender}
                                                </small>
                                            </div>

                                            <p>{item.reason}</p>
                                        </div>

                                    </div>

                                    <div className="schedule-info">

                                        <span className="schedule-time">
                                            <Clock size={15} />
                                            {item.time}
                                        </span>

                                        <span className={`appointment-type ${item.type === "Online" ? "online" : "clinic"}`}>
                                            {item.type === "Online" ? (
                                                <Video size={14} />
                                            ) : (
                                                <Building2 size={14} />
                                            )}
                                            {item.type}
                                        </span>

                                        <span className={`appointment-status ${item.status.toLowerCase()}`}>
                                            <span className="dot"></span>
                                            {item.status}
                                        </span>

                                        <button
                                            className="view-details"
                                            onClick={() => viewAppointment(item)}
                                        >
                                            <Eye size={16} />
                                            View Details
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    </section>

                    <AppointmentAnalytics />


                </div>

                {/* Right Side Cards */}
                <div className="doctor-right-cards">

                    {/* Quick Actions */}
                    <section className="quick-card">

                        <div className="card-heading">
                            <div>
                                <h3>Quick Actions</h3>
                                <p>Jump directly to your daily tasks</p>
                            </div>
                        </div>

                        <div className="quick-list">

                            <button onClick={() => onNavigate?.("My Appointments")}>
                                <CalendarDays size={18} />
                                <span>View All Appointments</span>
                                <ArrowRight size={18} />
                            </button>

                            <button onClick={() => onNavigate?.("My Profile")}>
                                <UserRound size={18} />
                                <span>View My Profile</span>
                                <ArrowRight size={18} />
                            </button>

                            <button onClick={() => onNavigate?.("Settings")}>
                                <Clock size={18} />
                                <span>Manage Availability</span>
                                <ArrowRight size={18} />
                            </button>

                        </div>

                    </section>

                    {/* Upcoming Appointments */}
                    <section className="upcoming-card">

                        <div className="card-heading">
                            <h3>Upcoming Appointments</h3>

                            <button
                                className="view-all"
                                onClick={() => onNavigate?.("My Appointments")}
                            >
                                See all
                            </button>
                        </div>

                        <div className="upcoming-list">

                            {upcomingAppointments.map((item) => (

                                <div className="upcoming-item" key={item.id}>

                                    <div className="upcoming-top">
                                        <strong>{item.name}</strong>

                                        <span className={`appointment-status ${item.status.toLowerCase()}`}>
                                            <span className="dot"></span>
                                            {item.status}
                                        </span>
                                    </div>

                                    <div className="upcoming-bottom">
                                        <p>{item.date} · {item.time}</p>

                                        <span className={`appointment-type ${item.type === "Online" ? "online" : "clinic"}`}>
                                            {item.type === "Online" ? (
                                                <Video size={13} />
                                            ) : (
                                                <Building2 size={13} />
                                            )}
                                            {item.type}
                                        </span>
                                    </div>

                                </div>

                            ))}

                        </div>

                    </section>

                </div>

            </div>

        </div>
    );
}
