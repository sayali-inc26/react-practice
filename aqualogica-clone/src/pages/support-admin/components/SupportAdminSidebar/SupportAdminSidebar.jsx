
import {
    LayoutDashboard,
    Shapes,
    Package,
    Images,
    UserRound,
    LogOut
} from "lucide-react";

import logo from "../../../../assets/homePage/Aqualogica_LOGO.svg";

import "./SupportAdminSidebar.css";

const groups = [
    {
        title: "CONTENT WORKSPACE",
        items: [
            { name: "Dashboard", icon: LayoutDashboard },
            { name: "Customer Queries", icon: Shapes },
            { name: "Order Support", icon: Package },
            { name: "Cancellation Request", icon: Images },
            { name: "Customer Information", icon: Images }
        ]
    },
    {
        title: "ACCOUNT",
        items: [
            { name: "My Profile", icon: UserRound },
            { name: "Logout", icon: LogOut }
        ]
    }
];

export default function SupportAdminSidebar({ active, setActive }) {

    return (

        <aside className="sidebar-main-contentAdmin">

            {/* Logo */}
            <div className="brand">
                <img src={logo} alt="Aqualogica Logo" />
                <p>Support Admin</p>
            </div>

            {/* Sidebar Navigation */}
            <nav className="side-nav">

                {groups.map((group) => (

                    <section className="nav-group" key={group.title}>

                        <h5>{group.title}</h5>

                        {group.items.map((item) => {

                            const Icon = item.icon;

                            return (

                                <button
                                    key={item.name}
                                    className={`nav-link ${active === item.name ? "active" : ""}`}
                                    onClick={() => setActive(item.name)}
                                >

                                    <Icon size={20} />

                                    <span className="nav-text">
                                        {item.name}
                                    </span>

                                </button>

                            );

                        })}

                    </section>

                ))}

            </nav>

        </aside>
    );
}
