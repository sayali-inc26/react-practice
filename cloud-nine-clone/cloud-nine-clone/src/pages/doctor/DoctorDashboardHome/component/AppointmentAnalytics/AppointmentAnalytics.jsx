
import { useState } from "react";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

import "./AppointmentAnalytics.css";

const chartData = {

    Daily: [
        { day: "Mon", completed: 14, pending: 2 },
        { day: "Tue", completed: 17, pending: 3 },
        { day: "Wed", completed: 15, pending: 2 },
        { day: "Thu", completed: 12, pending: 5 },
        { day: "Fri", completed: 16, pending: 4 },
        { day: "Sat", completed: 11, pending: 3 }
    ],

    Weekly: [
        { day: "Week 1", completed: 45, pending: 12 },
        { day: "Week 2", completed: 55, pending: 15 },
        { day: "Week 3", completed: 48, pending: 10 },
        { day: "Week 4", completed: 65, pending: 18 }
    ],

    Monthly: [
        { day: "Jan", completed: 120, pending: 25 },
        { day: "Feb", completed: 145, pending: 30 },
        { day: "Mar", completed: 135, pending: 22 },
        { day: "Apr", completed: 170, pending: 35 },
        { day: "May", completed: 155, pending: 28 },
        { day: "Jun", completed: 190, pending: 40 }
    ]

};

export default function AppointmentAnalytics() {

    const [period, setPeriod] = useState("Daily");

    const data = chartData[period];

    const completed = data.reduce(
        (total, item) => total + item.completed,
        0
    );

    const pending = data.reduce(
        (total, item) => total + item.pending,
        0
    );

    return (

        <div className="analytics-card">

            {/* Heading */}
            <div className="analytics-header">

                <div>
                    <h3>Appointment Analytics</h3>

                    <p>
                        Completed vs pending consultations ·
                        {" "}{completed} completed,
                        {" "}{pending} pending
                    </p>
                </div>

                {/* Period Buttons */}
                <div className="analytics-tabs">

                    {["Daily", "Weekly", "Monthly"].map((item) => (

                        <button
                            key={item}
                            className={period === item ? "selected" : ""}
                            onClick={() => setPeriod(item)}
                        >
                            {item}
                        </button>

                    ))}

                </div>

            </div>

            {/* Chart */}
            <div className="analytics-chart">

                <ResponsiveContainer width="100%" height="100%">

                    <AreaChart
                        data={data}
                        margin={{
                            top: 20,
                            right: 12,
                            left: 0,
                            bottom: 5
                        }}
                    >

                        <defs>

                            <linearGradient
                                id="completedGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#9637ad"
                                    stopOpacity={0.22}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#9637ad"
                                    stopOpacity={0.02}
                                />

                            </linearGradient>

                            <linearGradient
                                id="pendingGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#ec55a5"
                                    stopOpacity={0.16}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#ec55a5"
                                    stopOpacity={0.01}
                                />

                            </linearGradient>

                        </defs>

                        <CartesianGrid
                            stroke="#eadfed"
                            strokeDasharray="4 4"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="day"
                            tick={{ fill: "#76647f", fontSize: 13 }}
                            axisLine={false}
                            tickLine={false}
                        />

                        <YAxis
                            tick={{ fill: "#76647f", fontSize: 13 }}
                            axisLine={false}
                            tickLine={false}
                            width={35}
                            allowDecimals={false}
                        />

                        <Tooltip
                            contentStyle={{
                                borderRadius: "10px",
                                border: "1px solid #eadfed",
                                fontSize: "13px"
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="completed"
                            name="Completed"
                            stroke="#9637ad"
                            strokeWidth={2.5}
                            fill="url(#completedGradient)"
                            activeDot={{ r: 5 }}
                        />

                        <Area
                            type="monotone"
                            dataKey="pending"
                            name="Pending"
                            stroke="#ec55a5"
                            strokeWidth={2.5}
                            fill="url(#pendingGradient)"
                            activeDot={{ r: 5 }}
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </div>

            {/* Legend */}
            <div className="analytics-legend">

                <span>
                    <i className="completed-dot"></i>
                    Completed
                </span>

                <span>
                    <i className="pending-dot"></i>
                    Pending
                </span>

            </div>

        </div>

    );

}
