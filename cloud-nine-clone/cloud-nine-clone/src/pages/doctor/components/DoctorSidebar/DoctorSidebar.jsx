import {
    Grid2X2,
    Calendar,
    UserRound,
    Bell,
    ShieldCheck,
    HeartPulse,
    LogOut,
    X
} from "lucide-react";

import "./DoctorSidebar.css"

const groups = [
    {
        title: "CLINICAL MENU",
        items: [
            { name: "Dashboard",icon:Grid2X2 },
            { name: "My Appointments", icon: Calendar},
            { name: "My Profile",icon:UserRound}
        ]
    },
    {
        title:"PREFERENCES",
        items: [
            { name: "Notifications", icon: Bell, count: "4" },
            { name: "Settings", icon: ShieldCheck },
        ]
    }
]

export default function DoctorSidebar(
    collapsed,
    active,
    setActive,
    mobile,
    setMobile
) {

     function isActive(itemName) {

        if (active === itemName) {
            return true;
        }

       

        

        return false;
    }
    return (
        <>
            <aside
                className="sidebar-main"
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
    )
}