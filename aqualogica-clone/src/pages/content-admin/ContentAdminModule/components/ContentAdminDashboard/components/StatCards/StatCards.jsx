
import "./StatCards.css";

export default function StatCard({
    icon: Icon,
    value,
    label,
    trend,
    tone = "blue"
}) {

    return (

        <article className={`stat-card ${tone}`}>

            {/* Icon */}
            <div className="stat-icon">
                <Icon size={23} />
            </div>

            {/* Label */}
            <span>{label}</span>

            {/* Value */}
            <strong>
                {Number(value || 0).toLocaleString("en-IN")}
            </strong>

            {/* Description */}
            <small>{trend}</small>

        </article>
    );
}
