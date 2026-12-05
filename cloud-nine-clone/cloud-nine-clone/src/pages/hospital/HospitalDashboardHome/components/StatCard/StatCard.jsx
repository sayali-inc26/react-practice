
import "./StatCard.css";

export default function StatCard({
    icon: Icon,
    value,
    label,
    note,
    color
}) {
    return (
        <div className="hospital-stat-card">

            <div className={`stat-icon ${color}`}>
                <Icon size={24} />
            </div>

            <div className="stat-info">
                <h2>{value}</h2>
                <p>{label}</p>
                <small>{note}</small>
            </div>

        </div>
    );
}
