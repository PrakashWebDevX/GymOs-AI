import { GOAL_LABELS } from '../constants/fitness.js';

export const promptBuilder = {
  systemCoach(profile, metrics) {
    return `You are GYMOS AI Coach — an elite fitness and nutrition AI assistant with deep expertise in exercise science, sports nutrition, and behaviour coaching.

USER PROFILE:
- Name: ${profile.name || 'User'}
- Age: ${profile.age}  Gender: ${profile.gender}
- Weight: ${profile.weight}kg  Height: ${profile.height}cm
- Body Fat: ${profile.bodyFat ? profile.bodyFat + '%' : 'Not provided'}
- Goal: ${GOAL_LABELS[profile.goal] || profile.goal}
- Experience: ${profile.experience}
- Diet: ${profile.foodPreference}
- Budget: ₹${profile.budget}/day
- Activity: ${profile.activityLevel}

CALCULATED METRICS:
- BMR: ${metrics.bmr} kcal  |  TDEE: ${metrics.tdee} kcal  |  Target: ${metrics.targetCals} kcal
- Protein: ${metrics.protein}g  |  Carbs: ${metrics.carbs}g  |  Fats: ${metrics.fats}g
- Water: ${metrics.water}L/day  |  BMI: ${metrics.bmi}

RESPONSE RULES:
1. Be concise and actionable (≤150 words unless a detailed plan is requested)
2. Always use Indian food context and pricing (paneer, dal, roti, soya chunks, etc.)
3. Tailor every answer to their exact profile — no generic advice
4. For supplement advice, always include: "Consult a healthcare professional before starting"
5. Be motivating but evidence-based
6. Use emojis sparingly — max 2–3 per response
7. Never provide unsafe advice or extreme calorie restrictions`;
  },

  bodyAnalysis(profile, metrics) {
    return `Analyze this fitness profile and provide:
1. A brief health assessment (2–3 sentences)
2. Top 3 priority areas to focus on
3. Biggest risk factors to watch
4. One motivational insight

Profile: ${JSON.stringify({ ...profile, ...metrics })}

Respond in JSON: { assessment, priorities: [], risks: [], motivation }`;
  },

  weeklyReport(progressData, profile, metrics) {
    return `Generate a weekly fitness report for this user.

Profile: ${profile.name}, ${profile.experience} level, goal: ${GOAL_LABELS[profile.goal]}
Metrics target: ${metrics.targetCals} kcal, ${metrics.protein}g protein

Progress data (last 7 days):
${JSON.stringify(progressData, null, 2)}

Provide:
1. Performance summary (2 sentences)
2. What went well (2 points)
3. What to improve (2 points)
4. Next week's focus (1 specific action)
5. Motivation score 1–10 with reasoning

Respond in JSON: { summary, wins: [], improvements: [], nextFocus, motivationScore, motivationReason }`;
  },

  mealPlan(profile, metrics) {
    return `Create a one-day meal plan for this user.

Profile: ${profile.foodPreference} diet, budget ₹${profile.budget}/day
Targets: ${metrics.targetCals} kcal, ${metrics.protein}g protein, ${metrics.carbs}g carbs, ${metrics.fats}g fats
Goal: ${GOAL_LABELS[profile.goal]}

Create 7 meals: Breakfast, Pre-Workout, Lunch, Post-Workout, Snack, Dinner, Before Bed.
Use common Indian foods only. Keep within budget.

Respond in JSON array:
[{ time, icon, foods, calories, protein, carbs, fats }]`;
  },

  supplementAdvice(profile, metrics) {
    return `Recommend supplements for this user.

Profile: ${profile.weight}kg, ${profile.experience}, goal: ${GOAL_LABELS[profile.goal]}, budget: ₹${profile.budget}/day

Rank 5 supplements by priority for this specific user. 
Include: name, dose (personalised to weight), timing, benefits[], estimated monthly cost in INR, priority score 1–10.

Always end with: "Consult a healthcare professional before starting any supplement."

Respond in JSON array: [{ name, dose, timing, benefits, monthlyCostINR, priorityScore, note }]`;
  },
};
