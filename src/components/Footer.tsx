import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="mt-20 border-t border-white/10 bg-slate-950/50 py-10 backdrop-blur-sm">
            <div className="mx-auto max-w-6xl px-4 flex flex-col items-center justify-between gap-6 md:flex-row">

                {/* Brand */}
                <div className="text-center md:text-left">
                    <h3 className="text-lg font-bold text-slate-50">Digital Twin Health</h3>
                    <p className="text-xs text-slate-400 mt-1">
                        Predicting your well-being, one day at a time.
                    </p>
                </div>

                {/* Copyright & Disclaimer */}
                <div className="flex flex-col items-center gap-2 md:items-end">
                    <p className="text-xs font-medium text-slate-300">
                        © 2025 Digital Twin Health – Academic Project
                    </p>
                    <p className="flex items-center text-[11px] text-slate-500">
                        Made with <Heart className="mx-1 h-3 w-3 text-rose-500 fill-rose-500/20" /> for better health
                    </p>
                    <p className="max-w-xs text-center text-[10px] text-slate-600 md:text-right">
                        Disclaimer: Predictions are experimental and based on AI models.
                        This is not medical advice. Consult a doctor for health concerns.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
