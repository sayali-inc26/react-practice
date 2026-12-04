
import { CalendarDays, Sparkles, ShieldCheck } from "lucide-react";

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

                <span>
                    <Sparkles size={14} />
                    {date}
                </span>

                <h2>Good Morning, Dr. Ananya Sharma</h2>

                <p>
                    You have 6 appointments scheduled today at Cloudnine Hospital, Shivajinagar, Pune.
                </p>

            </div>

            <button className="viewAppointments">View All Appointments →</button>
        </section>
    );
}
