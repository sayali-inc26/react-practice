
import {
    LayoutDashboard,
    Building2,
    Stethoscope,
    CalendarDays,
    HeartPulse,
    UsersRound,
    Bell,
    ChartNoAxesColumn,
    Settings,
    LogOut,
    X,
    Cloud
} from "lucide-react";

import "./HospitalSidebar.css";

const groups = [
    {
        title: "OVERVIEW",
        items: [
            { name: "Dashboard", icon: LayoutDashboard }
        ]
    },
    {
        title: "HOSPITAL MANAGEMENT",
        items: [
            { name: "Branch Management", icon: Building2 },
            { name: "Doctor Management", icon: Stethoscope },
            // { name: "Appointment Management", icon: CalendarDays },
            
        ]
    },
    {
        title: "ADMINISTRATION",
        items: [
            // { name: "Staff Management", icon: UsersRound },
            { name: "Notifications", icon: Bell },
            // { name: "Reports & Analytics", icon: ChartNoAxesColumn },
            { name: "Settings", icon: Settings }
        ]
    }
];

export default function HospitalSidebar({
    active,
    setActive,
    mobile,
    setMobile,
    onLogout
}) {
    return (
        <>
            {mobile && (
                <div
                    className="hospital-overlay"
                    onClick={() => setMobile(false)}
                />
            )}

            <aside className={`hospital-sidebar ${mobile ? "show" : ""}`}>

                {/* <div className="hospital-brand">
                    <div className="hospital-logo">
                        <Cloud size={24} fill="white" />
                    </div>

                    <div>
                        <h3>Cloudnine</h3>
                        <small>Hospital Admin</small>
                    </div>
                </div> */}

                {/* Logo */}
                <div className="brand">

                    <HeartPulse className="logo-icon" size={34} />

                    <div className="brand-text">
                        <b>cloud<span>nine</span></b>
                        <small>YOUR CARE. OUR COMMITMENT.</small>
                    </div>

                    <button
                        className="close-side"
                        onClick={() => setMobile(false)}
                    >
                        <X size={21} />
                    </button>

                </div>

                <nav className="hospital-nav">

                    {groups.map((group) => (
                        <section className="hospital-nav-group" key={group.title}>

                            <h5>{group.title}</h5>

                            {group.items.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <button
                                        key={item.name}
                                        className={`hospital-nav-link ${
                                            active === item.name ? "active" : ""
                                        }`}
                                        onClick={() => {
                                            setActive(item.name);
                                            setMobile(false);
                                        }}
                                    >
                                        <Icon size={18} />
                                        <span>{item.name}</span>

                                        {item.name === "Notifications" && (
                                            <small className="hospital-notification-count">
                                                3
                                            </small>
                                        )}
                                    </button>
                                );
                            })}

                        </section>
                    ))}

                </nav>

                <div className="hospital-sidebar-bottom">
                    <button
                        className="hospital-nav-link"
                        onClick={onLogout}
                    >
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>

            </aside>
        </>
    );
}
