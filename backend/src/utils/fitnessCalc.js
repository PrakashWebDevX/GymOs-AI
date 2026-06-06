import { ACTIVITY_MULTIPLIERS, GOAL_CAL_ADJUSTMENTS } from '../constants/fitness.js';

export function calcBMR({ weight, height, age, gender }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return Math.round(gender === 'male' ? base + 5 : base - 161);
}

export function calcTDEE(bmr, activityLevel) {
  return Math.round(bmr * (ACTIVITY_MULTIPLIERS[activityLevel] ?? 1.55));
}

export function calcTargetCalories(tdee, goal) {
  return tdee + (GOAL_CAL_ADJUSTMENTS[goal] ?? 0);
}

export function calcMacros(targetCals, weight, goal) {
  const multiplier = ['muscle_gain', 'lean_bulk'].includes(goal) ? 2.2 : 2.0;
  const protein    = Math.round(weight * multiplier);
  const fats       = Math.round((targetCals * 0.28) / 9);
  const carbs      = Math.max(50, Math.round((targetCals - protein * 4 - fats * 9) / 4));
  return { protein, fats, carbs };
}

export function calcBMI(weight, height) {
  return Math.round((weight / Math.pow(height / 100, 2)) * 10) / 10;
}

export function calcWater(weight, activityLevel) {
  const bonus = { sedentary: 0, light: 0.3, moderate: 0.5, active: 0.7, very_active: 1.0 };
  return Math.round((weight * 0.033 + (bonus[activityLevel] ?? 0.5)) * 10) / 10;
}

export function generateMetrics(profile) {
  const { weight, height, age, gender, goal, activityLevel } = profile;
  const bmr         = calcBMR({ weight, height, age, gender });
  const tdee        = calcTDEE(bmr, activityLevel);
  const targetCals  = calcTargetCalories(tdee, goal);
  const macros      = calcMacros(targetCals, weight, goal);
  const bmi         = calcBMI(weight, height);
  const water       = calcWater(weight, activityLevel);
  return { bmr, tdee, targetCals, bmi, water, ...macros };
}
