export interface DailyLog {
    date: string;
    sleepHours: number;
    screenTime: number;
    workDuration: number;
    stressLevel: number; // 1-5
    dietType: 'Light' | 'Normal' | 'Heavy';
    junkFood: boolean;
    waterIntake: number;
    location: string;
}

export interface PredictionResult {
    headacheProbability: number; // 0-100
    fatigueScore: number; // 0-10
    moodCrashRisk: 'Low' | 'Medium' | 'High';
    concentrationLevel: 'Low' | 'Medium' | 'High';
    hydrationRecommendation: string;
    insights: string[];
}
