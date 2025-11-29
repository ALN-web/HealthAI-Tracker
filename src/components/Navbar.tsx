import { Menu } from "lucide-react";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-md">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 font-bold">
                        DT
                    </div>
                    <div className="leading-tight">
                        <p className="text-sm font-semibold tracking-tight">
                            Digital Twin
                        </p>
                        <p className="text-[11px] text-slate-400">
                            AI Health Predictor
                        </p>
                    </div>
                </div>

                {/* Desktop links */}
                <div className="hidden gap-6 text-xs font-medium text-slate-300 md:flex">
                    <a href="#hero" className="hover:text-emerald-400 transition-colors">
                        Home
                    </a>
                    <a href="#log" className="hover:text-emerald-400 transition-colors">
                        Daily Log
                    </a>
                    <a href="#dashboard" className="hover:text-emerald-400 transition-colors">
                        Dashboard
                    </a>
                    <a href="#about" className="hover:text-emerald-400 transition-colors">
                        About
                    </a>
                </div>

                {/* Mobile icon only (you can wire a drawer later) */}
                <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 md:hidden">
                    <Menu className="h-4 w-4" />
                </button>
            </nav>
        </header>
    );
}
