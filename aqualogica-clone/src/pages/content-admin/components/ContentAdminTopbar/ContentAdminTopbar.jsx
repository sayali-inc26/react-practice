
import {
    Bell,
    Search
} from "lucide-react";

import "./ContentAdminTopbar.css";

export default function ContentAdminTopbar() {

    const pending = 3;

    return (

        <header className="topbar">

            {/* Search */}
            <div className="contentAdmin-search">

                <Search size={17} />

                <input
                    placeholder="Search anything..."
                />

            </div>

            {/* Right Actions */}
            <div className="top-actions">

                {/* Notifications */}
                <button className="bell">
                    <Bell size={21} />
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
