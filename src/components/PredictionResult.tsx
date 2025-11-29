
import type { PredictionResult as PredictionResultType } from "../types";
import { Brain, Battery, Zap, Droplets, CheckCircle2 } from "lucide-react";

interface PredictionResultProps {
    result: PredictionResultType | null;
}

export default function PredictionResult({ result }: PredictionResultProps) {
    if (!result) return null;

    const getScoreBarClass = (score: number, type: "headache" | "fatigue") => {
        if (type === "headache") {
            if (score < 30) return "from-emerald-400 to-emerald-500";
            if (score < 60) return "from-amber-400 to-amber-500";
            return "from-rose-500 to-rose-600";
        }
        // fatigue: 0 good, 10 bad
        if (score < 4) return "from-emerald-400 to-emerald-500";
        if (score < 7) return "from-amber-400 to-amber-500";
        return "from-rose-500 to-rose-600";
    };

    const getRiskBadgeClass = (level: string) => {
        switch (level) {
            case "Low":
                return "border-emerald-400/40 bg-emerald-500/10 text-emerald-200";
            case "High":
                return "border-rose-400/40 bg-rose-500/10 text-rose-200";
            default:
                return "border-amber-400/40 bg-amber-500/10 text-amber-200";
        }
    };

    const headacheWidth = Math.max(
        0,
        Math.min(100, result.headacheProbability)
    );
    const fatigueWidth = Math.max(
        0,
        Math.min(100, (result.fatigueScore ?? 0) * 10)
    );

    return (
        <section
            id="prediction-result"
            className="mx-auto mt-10 max-w-6xl px-4 animate-fade-in-up"
        >
            <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-6 md:p-8 shadow-xl shadow-emerald-500/20 transition-all duration-500 hover:shadow-emerald-500/30">
                {/* Header */}
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-3 animate-pulse-glow">
                            <Brain className="h-6 w-6 text-emerald-300" />
                        </div>
                        <div>
                            <h2 className="text-lg md:text-xl font-semibold text-slate-50">
                                Today&apos;s health prediction
                            </h2>
                            <p className="text-xs text-slate-300">
                                Based on your routine, this is how your next 24 hours look.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Top stat cards */}
                <div className="grid gap-4 md:grid-cols-4">
                    {/* Headache Probability */}
                    <div className="group rounded-2xl border border-white/10 bg-slate-950/70 p-4 transition-all duration-300 hover:bg-slate-900/80 hover:border-white/20 hover:-translate-y-1">
                        <div className="mb-3 flex items-center justify-between gap-2">
                            <p className="text-[11px] font-medium text-slate-300">
                                Headache probability
                            </p>
                            <Zap className="h-4 w-4 text-amber-300 transition-transform group-hover:scale-110" />
                        </div>
                        <p className="text-2xl font-semibold text-slate-50">
                            {Math.round(result.headacheProbability)}%
                        </p>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                            <div
                                className={`h-full bg-gradient-to-r transition-all duration-1000 ease-out ${getScoreBarClass(
                                    result.headacheProbability,
                                    "headache"
                                )}`}
                                style={{ width: `${headacheWidth}%` }}
                            />
                        </div>
                        <p className="mt-2 text-[11px] text-slate-400">
                            Higher when sleep is low and screen time is high.
                        </p>
                    </div>

                    {/* Fatigue Score */}
                    <div className="group rounded-2xl border border-white/10 bg-slate-950/70 p-4 transition-all duration-300 hover:bg-slate-900/80 hover:border-white/20 hover:-translate-y-1">
                        <div className="mb-3 flex items-center justify-between gap-2">
                            <p className="text-[11px] font-medium text-slate-300">
                                Fatigue score
                            </p>
                            <Battery className="h-4 w-4 text-cyan-300 transition-transform group-hover:scale-110" />
                        </div>
                        <div className="flex items-end gap-1">
                            <p className="text-2xl font-semibold text-slate-50">
                                {result.fatigueScore.toFixed(1)}
                            </p>
                            <span className="mb-1 text-[11px] text-slate-400">/ 10</span>
                        </div>
                        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                            <div
                                className={`h-full bg-gradient-to-r transition-all duration-1000 ease-out ${getScoreBarClass(
                                    result.fatigueScore,
                                    "fatigue"
                                )}`}
                                style={{ width: `${fatigueWidth}%` }}
                            />
                        </div>
                        <p className="mt-2 text-[11px] text-slate-400">
                            0 = fresh, 10 = exhausted.
                        </p>
                    </div>

                    {/* Mood & Concentration */}
                    <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4 space-y-3 md:col-span-2 md:row-span-1 transition-all duration-300 hover:bg-slate-900/80 hover:border-white/20 hover:-translate-y-1">
                        <p className="text-[11px] font-medium text-slate-300 mb-1">
                            Mental state overview
                        </p>
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] text-slate-400">
                                Mood crash risk
                            </span>
                            <span
                                className={`rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors ${getRiskBadgeClass(
                                    result.moodCrashRisk
                                )}`}
                            >
                                {result.moodCrashRisk}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] text-slate-400">
                                Concentration level
                            </span>
                            <span
                                className={`rounded-full px-3 py-1 text-[11px] font-semibold border transition-colors ${getRiskBadgeClass(
                                    result.concentrationLevel
                                )}`}
                            >
                                {result.concentrationLevel}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bottom row: hydration + insights */}
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {/* Hydration recommendation */}
                    <div className="group rounded-2xl border border-cyan-400/30 bg-cyan-500/10 p-4 transition-all duration-300 hover:bg-cyan-500/15 hover:border-cyan-400/40">
                        <div className="flex items-start gap-3">
                            <div className="rounded-xl bg-cyan-500/20 p-2 transition-transform group-hover:scale-110">
                                <Droplets className="h-5 w-5 text-cyan-300" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-cyan-100">
                                    Hydration recommendation
                                </p>
                                <p className="mt-1 text-[11px] text-cyan-50">
                                    {result.hydrationRecommendation}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Key insights */}
                    <div className="group rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 transition-all duration-300 hover:bg-emerald-500/15 hover:border-emerald-400/40">
                        <div className="flex items-start gap-3">
                            <div className="rounded-xl bg-emerald-500/20 p-2 transition-transform group-hover:scale-110">
                                <CheckCircle2 className="h-5 w-5 text-emerald-200" />
                            </div>
                            <div>
                                <p className="text-xs font-semibold text-emerald-50">
                                    Key insights
                                </p>
                                <ul className="mt-2 space-y-1.5">
                                    {result.insights.map((insight, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-1 text-[11px] text-emerald-100 animate-slide-in-right"
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            <span className="mt-[3px] h-1 w-1 rounded-full bg-emerald-300" />
                                            <span>{insight}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Disclaimer */}
                <p className="mt-4 text-[10px] text-slate-400">
                    * These predictions are experimental and for educational use only. They
                    are not a substitute for professional medical advice.
                </p>
            </div>
        </section>
    );
}
