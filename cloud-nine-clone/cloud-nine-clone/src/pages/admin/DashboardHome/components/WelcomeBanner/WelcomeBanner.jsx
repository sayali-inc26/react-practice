
import { CalendarDays, ShieldCheck } from "lucide-react";

import welcomeBanner from "../../../../../assets/admin/welcome-banner.png"

import "./WelcomeBanner.css";

export default function WelcomeBanner() {

    // Get current date
    const date = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <section className="welcome">

            {/* Welcome Message */}
            <div className="textContent">
                <small>
                    A little oversight. A world of better care.
                </small>

                <h2>Welcome back, Super Admin</h2>

                <p>
                    Here’s what’s happening across your healthcare network today.
                </p>

                {/* Date and System Status */}
                <footer>

                    <span>
                        <CalendarDays size={14} />
                        {date}
                    </span>

                    <i />

                    <span>
                        <ShieldCheck size={14} />
                        All systems operational
                    </span>

                </footer>
            </div>

            {/* Welcome Illustration */}
            <div className="welcome-art">
                <img src={welcomeBanner} alt="" />
                {/* <div>✚</div>
                <b>♡</b> */}
            </div>

        </section>
    );
}
