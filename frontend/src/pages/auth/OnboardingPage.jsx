import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../components/common/Button.jsx';
import { Input, Select } from '../../components/common/Input.jsx';
import { ChipGroup } from '../../components/common/Chip.jsx';
import { GOALS, ACTIVITY_LEVELS, FOOD_PREFERENCES, EXPERIENCE_LEVELS, BUDGET_OPTIONS } from '../../constants/fitness.js';

export function OnboardingPage({ onComplete }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', age: '', gender: 'male', height: '', weight: '',
    bodyFat: '', goal: 'muscle_gain', activityLevel: 'moderate',
    foodPreference: 'non_veg', experience: 'beginner', budget: '200',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleAnalyze = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 2200));
    onComplete({
      ...form,
      age: parseInt(form.age) || 25,
      height: parseFloat(form.height) || 175,
      weight: parseFloat(form.weight) || 70,
      bodyFat: form.bodyFat ? parseFloat(form.bodyFat) : null,
    });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[var(--gym-bg)] flex items-center justify-center px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg"
      >
        {/* Hero */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[var(--gym-accent)]/10 border border-[var(--gym-accent)]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[var(--gym-accent)] text-xs font-semibold">⚡ AI-Powered Analysis</span>
          </div>
          <h1 className="font-syne text-4xl font-black leading-tight mb-2">
            Your <span style={{ color: 'var(--gym-accent)' }}>AI Fitness</span><br />Operating System
          </h1>
          <p className="text-[var(--gym-muted)] text-sm">Personalized workouts, nutrition & coaching — free forever</p>
        </div>

        <div className="bg-[var(--gym-card)] border border-[var(--gym-border)] rounded-2xl p-5">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <h2 className="font-syne font-bold text-base mb-4">📋 Basic Info</h2>
              <Input label="Your Name" placeholder="e.g. Rahul" value={form.name} onChange={e => set('name', e.target.value)} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Age" type="number" placeholder="25" min="16" max="80" value={form.age} onChange={e => set('age', e.target.value)} />
                <Select label="Gender" value={form.gender} onChange={e => set('gender', e.target.value)}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </Select>
                <Input label="Height (cm)" type="number" placeholder="175" min="140" max="230" value={form.height} onChange={e => set('height', e.target.value)} />
                <Input label="Weight (kg)" type="number" placeholder="70" min="30" max="250" value={form.weight} onChange={e => set('weight', e.target.value)} />
                <Input label="Body Fat % (opt.)" type="number" placeholder="15" min="5" max="60" value={form.bodyFat} onChange={e => set('bodyFat', e.target.value)} />
                <Select label="Budget / Day" value={form.budget} onChange={e => set('budget', e.target.value)}>
                  {BUDGET_OPTIONS.map(b => <option key={b.value} value={b.value}>{b.label}</option>)}
                </Select>
              </div>
              <Button size="lg" onClick={() => setStep(2)}>Continue →</Button>
            </motion.div>
          )}

          {/* Step 2: Goals & Preferences */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
              <h2 className="font-syne font-bold text-base mb-4">🎯 Goals & Preferences</h2>
              <ChipGroup label="Your Goal" options={GOALS} value={form.goal} onChange={v => set('goal', v)} />
              <ChipGroup label="Activity Level" options={ACTIVITY_LEVELS} value={form.activityLevel} onChange={v => set('activityLevel', v)} />
              <ChipGroup label="Food Preference" options={FOOD_PREFERENCES} value={form.foodPreference} onChange={v => set('foodPreference', v)} />
              <ChipGroup label="Gym Experience" options={EXPERIENCE_LEVELS} value={form.experience} onChange={v => set('experience', v)} />
              <div className="flex gap-3 pt-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">← Back</Button>
                <Button onClick={handleAnalyze} loading={loading} className="flex-1">
                  {loading ? 'Analyzing...' : '⚡ Analyze Profile'}
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        <p className="text-center text-[10px] text-[var(--gym-dim)] mt-4">
          No account required · All data stored locally · 100% free
        </p>
      </motion.div>
    </div>
  );
}
