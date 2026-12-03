
import {
    Bell,
    ChevronDown,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    Search
} from "lucide-react";

import "./DoctorTopbar.css";

export default function DoctorTopbar({
    collapsed,
    setCollapsed,
    setMobile,
    search,
    setSearch,
    pending
}) {

    return (
        <header className="topbar">

            {/* Left Section */}
            <div className="heading">

                <button
                    className="collapse"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
                </button>

                <button
                    className="mobile-menu"
                    onClick={() => setMobile(true)}
                >
                    <Menu />
                </button>

                <div>
                    <h1>Dashboard</h1>
                    <p>
                        Admin <span>›</span> <b>Dashboard</b>
                    </p>
                </div>

            </div>

            {/* Right Section */}
            <div className="top-actions">

                {/* Search Bar */}
                <label className="search">
                    <Search size={17} />

                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search anything..."
                    />

                    {search && (
                        <button onClick={() => setSearch("")}>
                            ×
                        </button>
                    )}
                </label>

                {/* Notifications */}
                <button
                    className="bell"
                    onClick={() =>
                        window.dispatchEvent(
                            new Event("cloudnine-notifications")
                        )
                    }
                >
                    <Bell />
                    <i>{pending}</i>
                </button>

                {/* Admin Profile */}
                <div className="profile">
                    <b>AS</b>

                    <div>
                        <strong>Aarushi Sharma</strong>
                        <small>Super Admin</small>
                    </div>

                    <ChevronDown size={15} />
                </div>

            </div>

        </header>
    );
}
