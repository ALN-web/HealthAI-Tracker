import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar
} from 'recharts';

const DashboardSection: React.FC = () => {

    // Dummy 7-day data
    const data = [
        { day: 'Mon', sleep: 6.5, stress: 3, screen: 9 },
        { day: 'Tue', sleep: 7.0, stress: 2, screen: 7 },
        { day: 'Wed', sleep: 5.5, stress: 4, screen: 10 },
        { day: 'Thu', sleep: 8.0, stress: 2, screen: 5 },
        { day: 'Fri', sleep: 7.5, stress: 3, screen: 6 },
        { day: 'Sat', sleep: 9.0, stress: 1, screen: 4 },
        { day: 'Sun', sleep: 8.5, stress: 1, screen: 5 }
    ];

    return (
        <section id="dashboard" className="mx-auto mt-20 max-w-6xl px-4 animate-fade-in-up [animation-delay:600ms]">
            <div className="mb-8">
                <h2 className="text-xl font-semibold text-slate-50">Weekly Trends</h2>
                <p className="text-sm text-slate-400">
                    Track your health patterns over the last 7 days.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Sleep Trend Chart */}
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:bg-slate-900/90 hover:border-white/20 hover:shadow-2xl">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-slate-200">Sleep Quality</h3>
                        <div className="rounded-lg bg-indigo-500/10 px-2 py-1 text-[10px] font-medium text-indigo-300">
                            Avg: 6.8 hrs
                        </div>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorSleep" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis
                                    dataKey="day"
                                    stroke="#94a3b8"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    dx={-10}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#0f172a",
                                        borderColor: "#1e293b",
                                        borderRadius: "12px",
                                        fontSize: "12px",
                                        color: "#f1f5f9",
                                    }}
                                    itemStyle={{ color: "#818cf8" }}
                                    cursor={{ stroke: "#6366f1", strokeWidth: 1, strokeDasharray: "4 4" }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="sleep"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorSleep)"
                                    activeDot={{ r: 6, strokeWidth: 0, fill: "#818cf8" }}
                                    animationDuration={1500}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Stress & Screen Time Chart */}
                <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur transition-all duration-300 hover:bg-slate-900/90 hover:border-white/20 hover:shadow-2xl">
                    <div className="mb-6 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-slate-200">
                            Stress vs. Screen Time
                        </h3>
                        <div className="flex gap-2">
                            <span className="flex items-center gap-1 text-[10px] text-slate-400">
                                <span className="h-2 w-2 rounded-full bg-rose-500" /> Stress
                            </span>
                            <span className="flex items-center gap-1 text-[10px] text-slate-400">
                                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Screen
                            </span>
                        </div>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                <XAxis
                                    dataKey="day"
                                    stroke="#94a3b8"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    dy={10}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                    dx={-10}
                                />
                                <Tooltip
                                    cursor={{ fill: "#1e293b", opacity: 0.4 }}
                                    contentStyle={{
                                        backgroundColor: "#0f172a",
                                        borderColor: "#1e293b",
                                        borderRadius: "12px",
                                        fontSize: "12px",
                                        color: "#f1f5f9",
                                    }}
                                />
                                <Bar
                                    dataKey="stress"
                                    fill="#f43f5e"
                                    radius={[4, 4, 0, 0]}
                                    barSize={12}
                                    animationDuration={1500}
                                />
                                <Bar
                                    dataKey="screen"
                                    fill="#10b981"
                                    radius={[4, 4, 0, 0]}
                                    barSize={12}
                                    animationDuration={1500}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Simple Table */}
            <div className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-xl backdrop-blur transition-all duration-300 hover:border-white/20">
                <div className="p-6">
                    <h3 className="text-sm font-semibold text-slate-200">Recent Logs</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-[11px] text-slate-400">
                        <thead className="bg-slate-950/50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Day</th>
                                <th className="px-6 py-3 font-medium">Sleep</th>
                                <th className="px-6 py-3 font-medium">Screen Time</th>
                                <th className="px-6 py-3 font-medium">Stress</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {data.map((row, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-3 font-medium text-slate-300">
                                        {row.day}
                                    </td>
                                    <td className="px-6 py-3">{row.sleep} hrs</td>
                                    <td className="px-6 py-3">{row.screen} hrs</td>
                                    <td className="px-6 py-3">
                                        <span
                                            className={`rounded px-1.5 py-0.5 font-medium ${row.stress > 3
                                                ? "bg-rose-500/10 text-rose-400"
                                                : "bg-emerald-500/10 text-emerald-400"
                                                }`}
                                        >
                                            {row.stress}/5
                                        </span>
                                    </td>
                                    <td className="px-6 py-3">
                                        {row.sleep < 6 || row.stress > 3 ? (
                                            <span className="text-amber-400">Needs Care</span>
                                        ) : (
                                            <span className="text-emerald-400">Optimal</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default DashboardSection;
