import {
    Menu,
    Search,
    Bell,
    ChevronDown,
    Cloud
} from "lucide-react";

import "./HospitalTopbar.css";

export default function HospitalTopbar({
    active,
    search,
    setSearch,
    setMobile,
    userName,
    accountName
}) {
    return (
        <header className="hospital-topbar">

            <div className="hospital-topbar-left">
                <button
                    className="hospital-menu-btn"
                    onClick={() => setMobile(true)}
                >
                    <Menu size={21} />
                </button>

                <h3>{active}</h3>
            </div>

            <div className="hospital-topbar-right">

                <div className="hospital-search">
                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search branches or doctors"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <button className="hospital-bell">
                    <Bell size={21} />
                    <span>3</span>
                </button>

                <button className="hospital-admin">
                    <div className="admin-logo">
                        <Cloud size={22} fill="white" />
                    </div>

                    <div className="admin-info">
                        <strong>{accountName || "Hospital Account"}</strong>
                        <small>{userName || "Staff"}</small>
                    </div>

                    <ChevronDown size={17} />
                </button>

            </div>

        </header>
    );
}