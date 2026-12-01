
import { useState } from "react";

import {
    Area,
    AreaChart,
    CartesianGrid,
    Legend,
    Line,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

import "./AppointmentAnalytics.css";

const chart = {
    Daily: [
        ["1:00", 20, 15],
        ["5:00", 28, 21],
        ["9:00", 24, 19],
        ["13:00", 35, 26],
        ["17:00", 30, 23],
        ["21:00", 39, 29]
    ],

    Weekly: [
        ["Week 1", 85, 62],
        ["Week 2", 110, 79],
        ["Week 3", 96, 72],
        ["Week 4", 132, 94]
    ],

    Monthly: [
        ["01 Nov", 180, 130],
        ["05 Nov", 245, 190],
        ["10 Nov", 215, 165],
        ["15 Nov", 330, 240],
        ["20 Nov", 280, 205],
        ["25 Nov", 375, 265],
        ["30 Nov", 350, 280]
    ]
};

export default function AppointmentAnalytics() {

    const [period, setPeriod] = useState("Monthly");

    const data = chart[period].map(
        ([date, current, previous]) => ({
            date,
            current,
            previous
        })
    );

    return (
        <section className="panel analytics">

            {/* Header */}
            <div className="analytics-head">

                <div>
                    <h3>Appointment Analytics</h3>

                    <p>
                        Appointment trends across your healthcare network
                    </p>
                </div>

                {/* Period Selection */}
                <div className="period">

                    {Object.keys(chart).map((item) => (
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
                            top: 12,
                            right: 0,
                            left: 0,
                            bottom: 0
                        }}
                    >

                        {/* Gradient Fill */}
                        <defs>
                            <linearGradient
                                id="currentGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#984b98"
                                    stopOpacity={0.10}
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#984b98"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        {/* Grid */}
                        <CartesianGrid
                            stroke="#eee7ef"
                            strokeDasharray="4 5"
                            vertical={false}
                        />

                        {/* X Axis */}
                        <XAxis
                            dataKey="date"
                            tick={{
                                fill: "#898594",
                                fontSize: 11
                            }}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={12}
                        />

                        {/* Y Axis */}
                        <YAxis
                            domain={[0, 400]}
                            ticks={[0, 100, 200, 300, 400]}
                            tick={{
                                fill: "#898594",
                                fontSize: 11
                            }}
                            axisLine={false}
                            tickLine={false}
                            tickMargin={10}
                            width={34}
                        />

                        <Tooltip />

                        {/* Current Period Area */}
                        <Area
                            type="monotone"
                            dataKey="current"
                            name="Current period"
                            stroke="#984b98"
                            strokeWidth={3}
                            fill="url(#currentGradient)"
                            dot={false}
                            activeDot={{ r: 5 }}
                        />

                        {/* Previous Period Line */}
                        <Line
                            type="monotone"
                            dataKey="previous"
                            name="Previous period"
                            stroke="#d8acd7"
                            strokeWidth={2.5}
                            strokeDasharray="6 6"
                            dot={false}
                            activeDot={{ r: 4 }}
                        />

                        {/* Legend */}
                        <Legend
                            verticalAlign="bottom"
                            align="center"
                            iconType="circle"
                            iconSize={9}
                            wrapperStyle={{
                                fontSize: 12,
                                color: "#898594",
                                paddingTop: 15
                            }}
                        />

                    </AreaChart>

                </ResponsiveContainer>

            </div>

        </section>
    );
}
