import { useState } from "react";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import DailyLogForm from "./components/DailyLogForm";
import PredictionResult from "./components/PredictionResult";
import DashboardSection from "./components/DashboardSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

import { getPredictions } from "./services/predictionService";

import type {
    DailyLog,
    PredictionResult as PredictionResultType,
} from "./types";

function App() {
    const [prediction, setPrediction] = useState<PredictionResultType | null>(
        null
    );
    const [isLoading, setIsLoading] = useState(false);

    const handleLogSubmit = async (data: DailyLog) => {
        setIsLoading(true);
        setPrediction(null);

        // Smooth scroll to prediction section container
        setTimeout(() => {
            const element = document.getElementById("prediction-result");
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }, 150);

        try {
            const result = await getPredictions(data);
            setPrediction(result);
        } catch (error) {
            console.error("Error getting predictions:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
            {/* NAVBAR */}
            <Navbar />

            {/* PAGE CONTENT */}
            <main>
                {/* HERO */}
                <HeroSection />

                {/* DAILY LOG FORM */}
                <DailyLogForm onSubmit={handleLogSubmit} isLoading={isLoading} />

                {/* PREDICTION RESULT */}
                <div id="prediction-result">
                    <PredictionResult result={prediction} />
                </div>

                {/* DASHBOARD */}
                <DashboardSection />

                {/* ABOUT */}
                <AboutSection />
            </main>

            {/* FOOTER */}
            <Footer />
        </div>
    );
}

export default App;
