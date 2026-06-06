// ─── AI Service (Claude API via backend) ─────────────────────────────────────
const API_BASE = import.meta.env.VITE_API_URL || '/api';

export const aiService = {
  async chat(messages, systemPrompt) {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, systemPrompt }),
    });
    if (!res.ok) throw new Error('AI request failed');
    return res.json();
  },

  async analyzeBody(profile, metrics) {
    const res = await fetch(`${API_BASE}/ai/analyze-body`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, metrics }),
    });
    if (!res.ok) throw new Error('Analysis failed');
    return res.json();
  },

  async generatePlan(profile, metrics) {
    const res = await fetch(`${API_BASE}/ai/generate-plan`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile, metrics }),
    });
    if (!res.ok) throw new Error('Plan generation failed');
    return res.json();
  },

  async weeklyReport(progressData, profile) {
    const res = await fetch(`${API_BASE}/ai/weekly-report`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progressData, profile }),
    });
    if (!res.ok) throw new Error('Report generation failed');
    return res.json();
  },

  buildSystemPrompt(profile, metrics) {
    return `You are GYMOS AI Coach, an elite fitness and nutrition AI assistant.
User: ${profile.age}yo ${profile.gender}, ${profile.weight}kg, ${profile.height}cm
Goal: ${metrics?.goalLabel ?? profile.goal}
Experience: ${profile.experience}
Diet: ${profile.foodPreference}
Budget: ₹${profile.budget}/day
Metrics: BMR ${metrics?.bmr}, TDEE ${metrics?.tdee}, Target ${metrics?.targetCals} kcal
Macros: ${metrics?.protein}g protein, ${metrics?.carbs}g carbs, ${metrics?.fats}g fats
Water: ${metrics?.water}L/day

Guidelines:
- Be concise and actionable (under 150 words unless detailed plan requested)
- Always tailor advice to their exact profile and Indian diet/budget context  
- Use emojis sparingly but effectively
- Be motivating and evidence-based
- For supplement advice, always add "consult a professional" disclaimer
- For meal suggestions, use foods from their food preference category`;
  },
};
