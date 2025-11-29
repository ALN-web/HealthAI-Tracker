export default function HeroSection() {
    return (
        <section
            id="hero"
            className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-24 pb-12 md:flex-row md:items-center"
        >
            {/* Left text column */}
            <div className="flex-1 space-y-6 animate-fade-in-up">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    AI-Powered Health Predictions
                </div>

                <h1 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl lg:text-5xl leading-tight">
                    Digital Twin of your{" "}
                    <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Everyday Health
                    </span>
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-[15px]">
                    Log your sleep, screen time and stress. Your personal digital twin
                    predicts headaches, fatigue and mood crashes for the next 24 hours –
                    so you can fix problems <span className="font-semibold text-emerald-300">before</span> they hit.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                        href="#log"
                        className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/40 focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950"
                    >
                        Start logging today
                        <span className="text-base transition-transform group-hover:translate-x-1">→</span>
                    </a>
                    <a
                        href="#dashboard"
                        className="rounded-xl px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:text-emerald-300 hover:bg-white/5"
                    >
                        View sample dashboard
                    </a>
                </div>
            </div>

            {/* Right preview card */}
            <div className="flex-1 animate-fade-in-up [animation-delay:200ms]">
                <div className="mx-auto w-full max-w-xs rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl shadow-black/50 backdrop-blur-md animate-float hover:border-emerald-500/30 transition-colors duration-500">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                            Live Health Twin
                        </p>
                        <div className="flex items-center gap-1.5">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-[10px] font-medium text-emerald-400">Active</span>
                        </div>
                    </div>

                    <div className="space-y-3 text-[11px]">
                        <MetricRow label="Sleep quality" value="7.5 hrs" tag="Good" />
                        <MetricRow label="Screen time" value="8.2 hrs" tag="High" danger />
                        <MetricRow label="Stress level" value="4 / 5" tag="Elevated" danger />
                        <div className="pt-2 border-t border-white/5">
                            <div className="flex justify-between items-end mb-1.5">
                                <p className="text-[11px] text-slate-400">
                                    Headache probability
                                </p>
                                <p className="text-[11px] font-bold text-rose-300">68%</p>
                            </div>
                            <div className="relative h-2 overflow-hidden rounded-full bg-slate-800">
                                <div className="h-full w-[68%] bg-gradient-to-r from-amber-400 to-rose-500 rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
                            </div>
                            <p className="mt-1.5 text-[10px] font-medium text-rose-400/80 text-right">
                                High risk in next 24h
                            </p>
                        </div>
                    </div>

                    <p className="mt-4 text-[9px] text-slate-500 text-center">
                        * Prototype predictions. Not medical advice.
                    </p>
                </div>
            </div>
        </section>
    );
}

function MetricRow({
    label,
    value,
    tag,
    danger,
}: {
    label: string;
    value: string;
    tag: string;
    danger?: boolean;
}) {
    return (
        <div className="group flex items-center justify-between rounded-2xl bg-slate-900/40 px-3 py-2.5 border border-transparent hover:border-white/5 transition-all duration-300 hover:bg-slate-900/60">
            <div>
                <p className="text-[10px] text-slate-400 group-hover:text-slate-300 transition-colors">{label}</p>
                <p className="text-xs font-semibold text-slate-100">{value}</p>
            </div>
            <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all duration-300 ${danger
                    ? "bg-rose-500/10 text-rose-300 border border-rose-500/20 group-hover:bg-rose-500/20 group-hover:border-rose-500/30"
                    : "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/30"
                    }`}
            >
                {tag}
            </span>
        </div>
    );
}
