
import {
    Building2,
    ClipboardCheck,
    MapPin,
    UserRound,
    ArrowRight
} from "lucide-react";

import "./RecentActivities.css";

// Icons for different activity types
const icons = {
    hospital: Building2,
    doctor: ClipboardCheck,
    patient: UserRound,
    branch: MapPin
};

export default function RecentActivities({ activities }) {
    return (
        <section className="panel activities">

            {/* Panel Header */}
            <div className="panel-head">
                <div>
                    <h3>Recent Activities</h3>
                    <p>The latest updates from your network</p>
                </div>

                <span className="view-all">
                    View all
                    <ArrowRight size={15} />
                </span>
            </div>

            {/* Activity List */}
            <div className="activity-list">

                {activities.slice(0, 5).map((x, i) => {

                    const Icon = icons[x.type] || ClipboardCheck;

                    return (
                        <div
                            className="activity"
                            key={x.id || i}
                        >
                            {/* Activity Icon */}
                            <div
                                className={`activity-icon ${x.type || ""}`}
                            >
                                <Icon size={16} />
                            </div>

                            {/* Activity Details */}
                            <div>
                                <strong>
                                    {x.title || "Network update"}
                                </strong>

                                <span>
                                    {x.description || x.name || "New update"}
                                </span>

                                <small>
                                    {x.time ||
                                        (x.createdAt?.toDate
                                            ? x.createdAt.toDate().toLocaleString()
                                            : "Recently")}
                                </small>
                            </div>
                        </div>
                    );
                })}

                {/* Empty State */}
                {!activities.length && (
                    <p className="no-activity">
                        No recent activity yet.
                    </p>
                )}

            </div>
        </section>
    );
}
