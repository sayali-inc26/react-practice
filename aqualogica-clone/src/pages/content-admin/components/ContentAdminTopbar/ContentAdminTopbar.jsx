
import { useState } from "react";

import {
    Bell,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    Search
} from "lucide-react";

import "./ContentAdminTopbar.css";

export default function ContentAdminTopbar({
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

                {/* Search */}
                <label className="contentAdmin-search">
                    <Search size={17} />

                    <input
                        value={search}
                        // onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search anything..."
                    />

                    {/* {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                        >
                            ×
                        </button>
                    )} */}
                </label>

                {/* Notifications */}
                <button className="bell">
                    <Bell />
                    <i>{pending}</i>
                </button>

                {/* Admin Profile */}
                <div className="profile">
                    <b>SY</b>

                    <div>
                        <strong>Sayali</strong>
                        <small>Content Admin</small>
                    </div>
                </div>

            </div>

        </header>
    );
}
