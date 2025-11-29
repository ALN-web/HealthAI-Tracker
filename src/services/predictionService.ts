import type { DailyLog, PredictionResult } from '../types';

export async function getPredictions(input: DailyLog): Promise<PredictionResult> {
  // Simulate API delay for realism
  await new Promise(resolve => setTimeout(resolve, 1500));

  const {
    sleepHours,
    screenTime,
    stressLevel,
    waterIntake,
    workDuration,
    dietType,
    junkFood
  } = input;

  // 1. Calculate Headache Probability (0-100)
  let headacheProb = 10; // Base risk
  if (sleepHours < 6) headacheProb += 20;
  if (sleepHours < 4) headacheProb += 15;
  if (screenTime > 6) headacheProb += (screenTime - 6) * 5;
  if (waterIntake < 2) headacheProb += 20;
  if (stressLevel > 3) headacheProb += (stressLevel - 3) * 10;
  if (junkFood) headacheProb += 5;

  headacheProb = Math.min(Math.max(headacheProb, 5), 98); // Clamp between 5 and 98

  // 2. Calculate Fatigue Score (0-10)
  let fatigue = 10 - sleepHours; // Start with sleep deficit
  if (workDuration > 8) fatigue += (workDuration - 8) * 0.5;
  if (stressLevel > 3) fatigue += 1;
  if (dietType === 'Heavy') fatigue += 1;
  if (waterIntake < 1.5) fatigue += 1;

  fatigue = Math.min(Math.max(fatigue, 1), 9.5); // Clamp

  // 3. Determine Mood Crash Risk
  let moodRisk: 'Low' | 'Medium' | 'High' = 'Low';
  const moodScore = stressLevel + (10 - sleepHours) / 2;

  if (moodScore > 8) moodRisk = 'High';
  else if (moodScore > 5) moodRisk = 'Medium';

  // 4. Determine Concentration Level
  let concentration: 'Low' | 'Medium' | 'High' = 'High';
  const focusScore = sleepHours - (screenTime / 2) - (stressLevel / 2);

  if (focusScore < 3) concentration = 'Low';
  else if (focusScore < 5) concentration = 'Medium';

  // 5. Generate Insights
  const insights: string[] = [];

  if (sleepHours < 6) {
    insights.push("Your sleep debt is increasing. Try to get at least 7 hours tonight to recover.");
  }
  if (screenTime > 8) {
    insights.push("High screen time detected. Use the 20-20-20 rule to prevent eye strain.");
  }
  if (waterIntake < 2) {
    insights.push("Hydration is low. Drinking 500ml of water now will boost your energy.");
  }
  if (stressLevel > 3) {
    insights.push("Stress levels are elevated. A 5-minute breathing exercise is recommended.");
  }
  if (junkFood && dietType === 'Heavy') {
    insights.push("Heavy meal + junk food may cause a 'food coma'. Expect a dip in energy soon.");
  }

  if (insights.length === 0) {
    insights.push("Your stats look great! Keep maintaining this healthy balance.");
    insights.push("Consider a light walk to further boost your mood.");
  }

  // 6. Hydration Recommendation
  let hydrationRec = "Keep drinking water regularly.";
  if (waterIntake < 1.5) hydrationRec = "Critical: Drink 2 glasses of water immediately.";
  else if (waterIntake < 2.5) hydrationRec = "Aim for one more liter of water today.";
  else hydrationRec = "Hydration levels are optimal. Great job!";

  return {
    headacheProbability: Math.round(headacheProb),
    fatigueScore: parseFloat(fatigue.toFixed(1)),
    moodCrashRisk: moodRisk,
    concentrationLevel: concentration,
    hydrationRecommendation: hydrationRec,
    insights: insights.slice(0, 4) // Limit to 4 insights
  };
}
