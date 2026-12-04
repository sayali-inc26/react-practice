
import {
    Pie,
    PieChart,
    Cell,
    ResponsiveContainer,
    Tooltip
} from "recharts";

import "./HospitalDistribution.css";

export default function HospitalDistribution({ hospitals }) {

    // Calculate total hospitals
    const total = hospitals.length || 24;

    // Calculate active hospitals
    const active = hospitals.length
        ? hospitals.filter((x) =>
            ["active", "approved"].includes(
                (x.status || "").toLowerCase()
            )
        ).length
        : 21;

    // Calculate inactive hospitals
    const inactive = hospitals.length
        ? hospitals.filter((x) =>
            ["inactive", "disabled"].includes(
                (x.status || "").toLowerCase()
            )
        ).length
        : 3;

    // Prepare data for Pie Chart
    const data = [
        {
            name: "Active hospitals",
            value: active
        },
        {
            name: "Inactive hospitals",
            value: inactive
        }
    ];

    return (
        <section className="panel distribution">

            {/* Panel Header */}
            <div className="panel-head">

                <div>
                    <h3>Hospital Distribution</h3>

                    <p>
                        Hospital network by operational status
                    </p>
                </div>

                <b>↗</b>

            </div>

            {/* Donut Chart */}
            <div className="donut">

                <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                        <Pie
                            data={data}
                            dataKey="value"
                            innerRadius="65%"
                            outerRadius="84%"
                            paddingAngle={2}
                            stroke="none"
                        >

                            {data.map((x, i) => (
                                <Cell
                                    key={x.name}
                                    fill={i ? "#dcb5dc" : "#984b98"}
                                />
                            ))}

                        </Pie>

                        <Tooltip />

                    </PieChart>

                </ResponsiveContainer>

                {/* Center Label */}
                <div className="donut-label">

                    <strong>{total}</strong>

                    <span>Total hospitals</span>

                </div>

            </div>

            {/* Chart Legend */}
            <div className="legend">

                <span>● Active hospitals</span>

                <span>● Inactive hospitals</span>

            </div>

            {/* Distribution Footer */}
            <div className="distribution-foot">

                <span>
                    Active <b>{active}</b>
                </span>

                <span>
                    Inactive <b>{inactive}</b>
                </span>

                <span>
                    Branches <b>58</b>
                </span>

            </div>

        </section>
    );
}
