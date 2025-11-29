import React from "react";
import { Activity, Brain, ShieldCheck } from "lucide-react";

const AboutSection: React.FC = () => {
    return (
        <section id="about" className="mx-auto mt-24 max-w-6xl px-4 pb-20 animate-fade-in-up [animation-delay:800ms]">
            <div className="mb-12 text-center">
                <h2 className="text-2xl font-semibold text-slate-50 md:text-3xl">
                    How It Works
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
                    We use Google's Gemini AI to analyze your daily habits and predict
                    potential health dips before they happen.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                {/* Step 1 */}
                <div className="group relative rounded-3xl border border-white/10 bg-slate-900/40 p-8 text-center backdrop-blur transition-all duration-300 hover:bg-slate-900/60 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl">
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <Activity className="h-7 w-7 text-emerald-400" />
                    </div>
                    <h3 className="mb-3 text-lg font-semibold text-slate-100">
                        1. Log Your Day
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                        Input simple metrics like sleep hours, screen time, stress levels,
                        and water intake. It takes less than 30 seconds.
                    </p>
                </div>

                {/* Step 2 */}
                <div className="group relative rounded-3xl border border-white/10 bg-slate-900/40 p-8 text-center backdrop-blur transition-all duration-300 hover:bg-slate-900/60 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl [animation-delay:200ms]">
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <Brain className="h-7 w-7 text-indigo-400" />
                    </div>
                    <h3 className="mb-3 text-lg font-semibold text-slate-100">
                        2. AI Analysis
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                        Our Gemini-powered model cross-references your data with health
                        patterns to calculate risks for headaches, fatigue, and mood.
                    </p>
                </div>

                {/* Step 3 */}
                <div className="group relative rounded-3xl border border-white/10 bg-slate-900/40 p-8 text-center backdrop-blur transition-all duration-300 hover:bg-slate-900/60 hover:-translate-y-2 hover:border-white/20 hover:shadow-2xl [animation-delay:400ms]">
                    <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <ShieldCheck className="h-7 w-7 text-cyan-400" />
                    </div>
                    <h3 className="mb-3 text-lg font-semibold text-slate-100">
                        3. Get Insights
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                        Receive instant, actionable advice to prevent burnout or dehydration
                        and optimize your next 24 hours.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
