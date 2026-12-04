
import "./StatCard.css";

export default function StatCard({
    icon: Icon,
    value,
    label,
    trend,
    tone = "purple"
}) {

    return (
        <article className="stat-card">

            {/* Stat Card Icon */}
            <div className={`stat-icon ${tone}`}>
                <Icon size={20} />
            </div>

            {/* Statistic Value */}
            <strong>
                {Number(value || 0).toLocaleString("en-IN")}
            </strong>

            {/* Statistic Label */}
            <span>{label}</span>

            {/* Trend Information */}
            <small>{trend}</small>

        </article>
    );
}
