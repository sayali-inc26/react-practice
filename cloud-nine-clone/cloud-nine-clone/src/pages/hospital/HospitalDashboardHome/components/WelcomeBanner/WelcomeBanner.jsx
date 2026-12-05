
import { CalendarDays } from "lucide-react";
import "./WelcomeBanner.css";

export default function WelcomeBanner() {

    const today = new Date();

    const date = today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <section className="hospital-welcome">

            <div>
                <p>Cloudnine Hospital</p>

                <h1>Welcome Back, Hospital Admin</h1>

                <span>
                    Manage your branches, the doctors in each branch,
                    and every appointment from one place.
                </span>
            </div>

            <div className="welcome-date">
                <CalendarDays size={17} />
                <span>{date}</span>
            </div>

        </section>
    );
}
