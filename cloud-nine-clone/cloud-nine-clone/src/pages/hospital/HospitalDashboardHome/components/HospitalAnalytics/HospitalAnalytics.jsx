
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LineChart,
    Line
} from "recharts";

import "./HospitalAnalytics.css";

const doctorData = [
    { name: "Baner", doctors: 5, color: "#8736bd" },
    { name: "Kalyani Nagar", doctors: 4, color: "#e94fa2" },
    { name: "Malad", doctors: 4, color: "#9995e9" },
    { name: "Whitefield", doctors: 2, color: "#29b4bd" }
];

const appointmentData = [
    { branch: "Baner", completed: 310, scheduled: 45, cancelled: 34 },
    { branch: "Kalyani Nagar", completed: 295, scheduled: 42, cancelled: 41 },
    { branch: "Malad", completed: 210, scheduled: 35, cancelled: 21 }
];

const monthlyData = [
    { month: "Jul 26", baner: 53, kalyani: 56, malad: 35, whitefield: 0 },
    { month: "Aug 26", baner: 66, kalyani: 66, malad: 48, whitefield: 0 },
    { month: "Sep 26", baner: 82, kalyani: 69, malad: 47, whitefield: 0 },
    { month: "Oct 26", baner: 73, kalyani: 76, malad: 53, whitefield: 0 },
    { month: "Nov 26", baner: 63, kalyani: 61, malad: 41, whitefield: 0 },
    { month: "Dec 26", baner: 52, kalyani: 48, malad: 42, whitefield: 0 }
];

export default function HospitalAnalytics() {
    return (
        <section className="hospital-analytics">

            <h2>Analytics</h2>

            {/* First Row Charts */}
            <div className="analytics-top">

                {/* Doctors by Branch */}
                <div className="analytics-card">

                    <div className="analytics-heading">
                        <h3>Doctors by Branch</h3>
                        <p>How your doctors are spread across branches</p>
                    </div>

                    <div className="analytics-chart donut-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={doctorData}
                                    dataKey="doctors"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius="39%"
                                    outerRadius="70%"
                                    paddingAngle={3}
                                >
                                    {doctorData.map((item) => (
                                        <Cell
                                            key={item.name}
                                            fill={item.color}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip />
                                <Legend
                                    verticalAlign="bottom"
                                    iconType="square"
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                </div>


                {/* Appointments by Branch */}
                <div className="analytics-card">

                    <div className="analytics-heading">
                        <h3>Appointments by Branch</h3>
                        <p>Completed, scheduled and cancelled</p>
                    </div>

                    <div className="analytics-chart">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                                data={appointmentData}
                                barSize={48}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#eee8f2"
                                />

                                <XAxis
                                    dataKey="branch"
                                    hide
                                />

                                <YAxis hide />

                                <Tooltip />

                                <Legend
                                    verticalAlign="bottom"
                                    iconType="square"
                                />

                                <Bar
                                    dataKey="completed"
                                    name="Completed"
                                    stackId="a"
                                    fill="#8736bd"
                                />

                                <Bar
                                    dataKey="scheduled"
                                    name="Scheduled"
                                    stackId="a"
                                    fill="#e94fa2"
                                />

                                <Bar
                                    dataKey="cancelled"
                                    name="Cancelled"
                                    stackId="a"
                                    fill="#9995e9"
                                    radius={[3, 3, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                </div>

            </div>


            {/* Monthly Trends */}
            <div className="analytics-card monthly-chart-card">

                <div className="analytics-heading">
                    <h3>Monthly Appointment Trends</h3>
                    <p>Appointments per branch over the last six months</p>
                </div>

                <div className="analytics-chart monthly-chart">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyData}>

                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke="#eee8f2"
                            />

                            <XAxis
                                dataKey="month"
                                tick={{ fill: "#81748f", fontSize: 12 }}
                                axisLine={false}
                                tickLine={false}
                            />

                            <YAxis
                                domain={[0, 100]}
                                ticks={[0, 25, 50, 75, 100]}
                                tick={{ fill: "#81748f", fontSize: 12 }}
                                axisLine={false}
                                tickLine={false}
                            />

                            <Tooltip />

                            <Legend
                                verticalAlign="bottom"
                                iconType="square"
                            />

                            <Line
                                type="monotone"
                                dataKey="baner"
                                name="Baner"
                                stroke="#8736bd"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "#8736bd" }}
                            />

                            <Line
                                type="monotone"
                                dataKey="kalyani"
                                name="Kalyani Nagar"
                                stroke="#e94fa2"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "#e94fa2" }}
                            />

                            <Line
                                type="monotone"
                                dataKey="malad"
                                name="Malad"
                                stroke="#9995e9"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "#9995e9" }}
                            />

                            <Line
                                type="monotone"
                                dataKey="whitefield"
                                name="Whitefield"
                                stroke="#29b4bd"
                                strokeWidth={2.5}
                                dot={{ r: 3, fill: "#29b4bd" }}
                            />

                        </LineChart>
                    </ResponsiveContainer>
                </div>

            </div>

        </section>
    );
}
