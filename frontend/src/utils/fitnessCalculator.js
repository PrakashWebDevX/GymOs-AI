// ─── Fitness Calculator Utilities ────────────────────────────────────────────

import { GOALS, ACTIVITY_LEVELS, XP_LEVELS } from '../constants/fitness.js';

/**
 * Calculate Basal Metabolic Rate using Mifflin-St Jeor equation
 */
export function calcBMR({ weight, height, age, gender }) {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return Math.round(gender === 'male' ? base + 5 : base - 161);
}

/**
 * Calculate Total Daily Energy Expenditure
 */
export function calcTDEE(bmr, activityLevel) {
  const level = ACTIVITY_LEVELS.find(a => a.value === activityLevel);
  const multiplier = level?.multiplier ?? 1.55;
  return Math.round(bmr * multiplier);
}

/**
 * Calculate target calories based on goal
 */
export function calcTargetCalories(tdee, goal) {
  const g = GOALS.find(g => g.value === goal);
  return tdee + (g?.calAdjust ?? 0);
}

/**
 * Calculate macronutrient targets
 */
export function calcMacros(targetCals, weight, goal) {
  // Protein: 2–2.4g per kg for muscle gain, 1.8–2g for fat loss
  const proteinMultiplier = ['muscle_gain', 'lean_bulk'].includes(goal) ? 2.2 : 2.0;
  const protein = Math.round(weight * proteinMultiplier);

  // Fat: 25–30% of calories
  const fatPercent = goal === 'fat_loss' ? 0.25 : 0.28;
  const fats = Math.round((targetCals * fatPercent) / 9);

  // Carbs: remainder
  const carbs = Math.round((targetCals - protein * 4 - fats * 9) / 4);

  return { protein, fats, carbs: Math.max(carbs, 50) };
}

/**
 * Calculate BMI
 */
export function calcBMI(weight, height) {
  const bmi = weight / Math.pow(height / 100, 2);
  return Math.round(bmi * 10) / 10;
}

/**
 * Get BMI category
 */
export function getBMICategory(bmi) {
  if (bmi < 18.5) return { label: 'Underweight', color: '#448aff', level: 'low' };
  if (bmi < 25)   return { label: 'Normal',       color: '#00e676', level: 'good' };
  if (bmi < 30)   return { label: 'Overweight',   color: '#ff8c42', level: 'warn' };
  return           { label: 'Obese',              color: '#ff4d2e', level: 'high' };
}

/**
 * Calculate daily water intake recommendation
 */
export function calcWaterIntake(weight, activityLevel) {
  const base = weight * 0.033;
  const activityBonus = { sedentary: 0, light: 0.3, moderate: 0.5, active: 0.7, very_active: 1.0 };
  const total = base + (activityBonus[activityLevel] ?? 0.5);
  return Math.round(total * 10) / 10;
}

/**
 * Calculate lean body mass (if body fat provided)
 */
export function calcLBM(weight, bodyFatPct) {
  if (!bodyFatPct) return null;
  return Math.round(weight * (1 - bodyFatPct / 100) * 10) / 10;
}

/**
 * Calculate ideal weight range (Devine formula)
 */
export function calcIdealWeight(height, gender) {
  const baseHeight = gender === 'male' ? 50 : 45.5;
  const ideal = baseHeight + 2.3 * ((height / 2.54) - 60);
  return { min: Math.round(ideal * 0.9), max: Math.round(ideal * 1.1) };
}

/**
 * Calculate fitness score (0–100)
 */
export function calcFitnessScore({ exp, consistency = 0.8, macroAdherence = 0.75, waterIntake = 0.7, sleep = 0.75 }) {
  const base = { beginner: 60, intermediate: 72, advanced: 84 }[exp] ?? 60;
  const bonus = Math.round(
    consistency * 15 +
    macroAdherence * 12 +
    waterIntake * 8 +
    sleep * 5
  );
  return Math.min(100, base + bonus);
}

/**
 * Get XP level info
 */
export function getXPLevel(xp) {
  let current = XP_LEVELS[0];
  let next = XP_LEVELS[1];
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i].minXP) {
      current = XP_LEVELS[i];
      next = XP_LEVELS[i + 1] || null;
      break;
    }
  }
  const progress = next
    ? ((xp - current.minXP) / (next.minXP - current.minXP)) * 100
    : 100;
  return { current, next, progress: Math.round(progress), xpToNext: next ? next.minXP - xp : 0 };
}

/**
 * Calculate protein per rupee ratio for budget optimization
 */
export function calcProteinPerRupee(foods) {
  return foods
    .map(f => ({ ...f, ratio: Math.round((f.protein / f.cost) * 100) / 100 }))
    .sort((a, b) => b.ratio - a.ratio);
}

/**
 * Generate complete metrics object from user profile
 */
export function generateMetrics(profile) {
  const { weight, height, age, gender, goal, activityLevel, bodyFat } = profile;
  const bmr = calcBMR({ weight, height, age, gender });
  const tdee = calcTDEE(bmr, activityLevel);
  const targetCals = calcTargetCalories(tdee, goal);
  const macros = calcMacros(targetCals, weight, goal);
  const bmi = calcBMI(weight, height);
  const bmiCategory = getBMICategory(bmi);
  const water = calcWaterIntake(weight, activityLevel);
  const lbm = calcLBM(weight, bodyFat);
  const idealWeight = calcIdealWeight(height, gender);
  const goalInfo = GOALS.find(g => g.value === goal);

  return {
    bmr, tdee, targetCals, bmi, bmiCategory,
    water, lbm, idealWeight,
    protein: macros.protein,
    carbs: macros.carbs,
    fats: macros.fats,
    goalTimeline: goalInfo?.timeline ?? '12 weeks',
    goalLabel: goalInfo?.label ?? goal,
  };
}
