import React, { useState } from 'react';
import {
    Calendar,
    Moon,
    Monitor,
    Briefcase,
    Activity,
    Utensils,
    Droplets,
    MapPin,
    AlertCircle,
} from 'lucide-react';
import type { DailyLog } from '../types';

interface DailyLogFormProps {
    onSubmit: (data: DailyLog) => void;
    isLoading: boolean;
}

export default function DailyLogForm({ onSubmit, isLoading }: DailyLogFormProps) {
    const [formData, setFormData] = useState<DailyLog>({
        date: new Date().toISOString().split('T')[0],
        sleepHours: 7,
        screenTime: 6,
        workDuration: 8,
        stressLevel: 3,
        dietType: 'Normal',
        junkFood: false,
        waterIntake: 6,
        location: '',
    });

    const [errors, setErrors] = useState<Partial<Record<keyof DailyLog, string>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked :
                type === 'number' ? parseFloat(value) : value,
        }));

        // Clear error on typing
        if (errors[name as keyof DailyLog]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof DailyLog, string>> = {};
        let isValid = true;

        if (formData.sleepHours < 0 || formData.sleepHours > 24) {
            newErrors.sleepHours = 'Sleep hours must be between 0 and 24';
            isValid = false;
        }
        if (formData.screenTime < 0 || formData.screenTime > 24) {
            newErrors.screenTime = 'Screen time must be between 0 and 24';
            isValid = false;
        }
        if (formData.workDuration < 0 || formData.workDuration > 24) {
            newErrors.workDuration = 'Work duration must be between 0 and 24';
            isValid = false;
        }
        if (formData.waterIntake < 0) {
            newErrors.waterIntake = 'Water intake cannot be negative';
            isValid = false;
        }
        if (!formData.location.trim()) {
            newErrors.location = 'Location is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) onSubmit(formData);
    };

    return (
        <section id="log" className="mx-auto mt-14 max-w-6xl px-4 animate-fade-in-up [animation-delay:400ms]">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-xl shadow-black/40 backdrop-blur transition-all duration-500 hover:shadow-emerald-900/10 hover:border-white/15">

                {/* Heading */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-slate-50">Log Your Day</h2>
                    <p className="text-sm text-slate-400">
                        Fill today's routine to update your health digital twin.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit}
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                    {/* ---------------------- DATE ---------------------- */}
                    <FieldWrapper label="Date" error={errors.date}>
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-emerald-400">
                            <Calendar className="w-4 h-4 text-slate-500 group-focus-within:text-emerald-400 transition-colors" />
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 outline-none transition-all focus:border-emerald-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-emerald-500/20"
                            />
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- SLEEP HOURS ---------------------- */}
                    <FieldWrapper label="Sleep hours" error={errors.sleepHours}>
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-indigo-400">
                            <Moon className="w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                            <input
                                type="number"
                                name="sleepHours"
                                value={formData.sleepHours}
                                onChange={handleChange}
                                min={0}
                                max={24}
                                step={0.5}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 outline-none transition-all focus:border-indigo-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-indigo-500/20"
                            />
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- SCREEN TIME ---------------------- */}
                    <FieldWrapper label="Screen Time (hrs)" error={errors.screenTime}>
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-blue-400">
                            <Monitor className="w-4 h-4 text-slate-500 group-focus-within:text-blue-400 transition-colors" />
                            <input
                                type="number"
                                name="screenTime"
                                value={formData.screenTime}
                                onChange={handleChange}
                                min={0}
                                max={24}
                                step={0.5}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 outline-none transition-all focus:border-blue-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-blue-500/20"
                            />
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- WORK DURATION ---------------------- */}
                    <FieldWrapper label="Work / Study (hrs)" error={errors.workDuration}>
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-amber-400">
                            <Briefcase className="w-4 h-4 text-slate-500 group-focus-within:text-amber-400 transition-colors" />
                            <input
                                type="number"
                                name="workDuration"
                                value={formData.workDuration}
                                onChange={handleChange}
                                min={0}
                                max={24}
                                step={0.5}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 outline-none transition-all focus:border-amber-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-amber-500/20"
                            />
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- STRESS LEVEL ---------------------- */}
                    <FieldWrapper label="Stress Level">
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-rose-400">
                            <Activity className="w-4 h-4 text-slate-500 group-focus-within:text-rose-400 transition-colors" />
                            <select
                                name="stressLevel"
                                value={formData.stressLevel}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-300 outline-none transition-all focus:border-rose-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-rose-500/20"
                            >
                                <option value={1}>1 • Very Low</option>
                                <option value={2}>2 • Low</option>
                                <option value={3}>3 • Medium</option>
                                <option value={4}>4 • High</option>
                                <option value={5}>5 • Very High</option>
                            </select>
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- DIET TYPE ---------------------- */}
                    <FieldWrapper label="Diet Type">
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-green-400">
                            <Utensils className="w-4 h-4 text-slate-500 group-focus-within:text-green-400 transition-colors" />
                            <select
                                name="dietType"
                                value={formData.dietType}
                                onChange={handleChange}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-300 outline-none transition-all focus:border-green-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-green-500/20"
                            >
                                <option value="Light">Light</option>
                                <option value="Normal">Normal</option>
                                <option value="Heavy">Heavy</option>
                            </select>
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- WATER INTAKE ---------------------- */}
                    <FieldWrapper label="Water Intake (cups)" error={errors.waterIntake}>
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-cyan-400">
                            <Droplets className="w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                            <input
                                type="number"
                                name="waterIntake"
                                value={formData.waterIntake}
                                onChange={handleChange}
                                min={0}
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 outline-none transition-all focus:border-cyan-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-cyan-500/20"
                            />
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- LOCATION ---------------------- */}
                    <FieldWrapper label="City / Location" error={errors.location}>
                        <div className="group flex items-center gap-2 transition-colors focus-within:text-pink-400">
                            <MapPin className="w-4 h-4 text-slate-500 group-focus-within:text-pink-400 transition-colors" />
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g., Bangalore, Mumbai, Delhi"
                                className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-3 py-2 text-xs text-slate-100 outline-none placeholder-slate-600 transition-all focus:border-pink-500/50 focus:bg-slate-950/80 focus:ring-2 focus:ring-pink-500/20"
                            />
                        </div>
                    </FieldWrapper>

                    {/* ---------------------- JUNK FOOD ---------------------- */}
                    <div className="md:col-span-2 lg:col-span-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/40 p-3 transition-colors hover:bg-slate-900/60 hover:border-white/20">
                        <input
                            type="checkbox"
                            name="junkFood"
                            id="junkFood"
                            checked={formData.junkFood}
                            onChange={handleChange}
                            className="h-5 w-5 rounded border-white/10 bg-slate-950/60 text-emerald-400 focus:ring-emerald-400/40 cursor-pointer"
                        />
                        <label htmlFor="junkFood" className="text-xs font-medium text-slate-300 cursor-pointer select-none">
                            Consumed junk food today?
                        </label>
                    </div>

                    {/* ---------------------- BUTTONS ---------------------- */}
                    <div className="md:col-span-2 lg:col-span-3 mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            className="rounded-xl bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-400 hover:bg-white/10 hover:text-slate-200 transition-all duration-300"
                        >
                            Save Day
                        </button>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`group relative overflow-hidden rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-8 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/40 flex items-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''
                                }`}
                        >
                            <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
                            <span className="relative flex items-center gap-2">
                                {isLoading ? (
                                    <>
                                        <svg
                                            className="animate-spin h-4 w-4 text-slate-900"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Predicting…
                                    </>
                                ) : (
                                    <>
                                        Predict my health
                                        <Activity className="w-4 h-4 transition-transform group-hover:rotate-12" />
                                    </>
                                )}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

/* ---------------------- FIELD WRAPPER ---------------------- */
function FieldWrapper({
    label,
    error,
    children,
}: {
    label: string;
    error?: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-1">
            <label className="text-[11px] font-medium text-slate-300">{label}</label>
            {children}
            {error && (
                <p className="text-[11px] text-rose-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {error}
                </p>
            )}
        </div>
    );
}
