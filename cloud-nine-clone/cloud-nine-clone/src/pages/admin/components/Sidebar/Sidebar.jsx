
import {
    Bell,
    Building2,
    CalendarDays,
    ChartNoAxesCombined,
    ClipboardList,
    Grid2X2,
    HeartPulse,
    LogOut,
    Settings2,
    ShieldCheck,
    Stethoscope,
    UserRound,
    UserRoundCog,
    X
} from "lucide-react";

import "./Sidebar.css";

const groups = [
    {
        title: "ADMIN WORKSPACE",
        items: [
            { name: "Dashboard", icon: Grid2X2 },
            { name: "Hospital Management", icon: Building2 },
            { name: "Doctor Management", icon: Stethoscope, count: "12" },
            { name: "Patient Management", icon: UserRound },
            { name: "Staff Accounts", icon: UserRoundCog },
            { name: "Appointment Management", icon: CalendarDays },
            // { name: "Specialties Management", icon: HeartPulse },
            // { name: "Reports & Analytics", icon: ChartNoAxesCombined }
        ]
    },
    {
        title: "ADMINISTRATION",
        items: [
            { name: "Notifications", icon: Bell, count: "4" },
            // { name: "Audit Logs", icon: ClipboardList },
            { name: "Security & Settings", icon: ShieldCheck },
            // { name: "System Settings", icon: Settings2 }
        ]
    }
];

export default function Sidebar({
    collapsed,
    active,
    setActive,
    mobile,
    setMobile
}) {

    // Check Active Menu
    function isActive(itemName) {

        if (active === itemName) {
            return true;
        }

        const hospitalPages = [
            "Add Hospital",
            "Branch Management",
            "Manage Branches",
            "All Hospitals"
        ];

        if (
            hospitalPages.includes(active) &&
            itemName === "Hospital Management"
        ) {
            return true;
        }

        return false;
    }

    return (
        <>

            {/* Mobile Background */}
            <div
                className={`backdrop ${mobile ? "show" : ""}`}
                onClick={() => setMobile(false)}
            />

            {/* Sidebar */}
            <aside
                className={`sidebar 
                    ${collapsed ? "collapsed" : ""}
                    ${mobile ? "mobile-show" : ""}
                `}
            >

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

                {/* Navigation */}
                <nav className="side-nav">

                    {groups.map((group) => (

                        <section
                            className="nav-group"
                            key={group.title}
                        >

                            <h5>{group.title}</h5>

                            {group.items.map((item) => {

                                const Icon = item.icon;

                                return (

                                    <button
                                        key={item.name}
                                        title={collapsed ? item.name : ""}
                                        className={`nav-link ${
                                            isActive(item.name) ? "active" : ""
                                        }`}
                                        onClick={() => {
                                            setActive(item.name);
                                            setMobile(false);
                                        }}
                                    >

                                        <Icon size={20} />

                                        <span className="nav-text">
                                            {item.name}
                                        </span>

                                        {item.count && (
                                            <small className="nav-count">
                                                {item.count}
                                            </small>
                                        )}

                                    </button>

                                );
                            })}

                        </section>

                    ))}

                </nav>

                {/* Bottom */}
                <div className="side-bottom">

                    <button
                        className="nav-link logout"
                        onClick={() => {
                            window.dispatchEvent(
                                new Event("cloudnine-logout")
                            );
                        }}
                    >
                        <LogOut size={20} />
                        <span className="nav-text">Logout</span>
                    </button>

                    <small className="version">
                        ● Cloudnine Admin v1.0
                    </small>

                </div>

            </aside>

        </>
    );
}
