import { motion } from 'framer-motion';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { ProgressBar } from '../../components/common/ProgressBar.jsx';
import { getMealPlan, getMealTotals } from '../../utils/mealPlanner.js';
import { FOODS_DATABASE } from '../../constants/fitness.js';

export function NutritionPage({ profile, metrics }) {
  const meals = getMealPlan(profile.foodPreference, profile.budget);
  const totals = getMealTotals(meals);

  const proteinFoods = [...FOODS_DATABASE.protein]
    .map(f => ({ ...f, ratio: Math.round((f.protein / f.cost) * 100) / 100 }))
    .sort((a, b) => b.ratio - a.ratio);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Macro Targets */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h1 className="font-syne text-lg font-bold">Today's Nutrition</h1>
          <Badge variant="blue">{profile.budget === 'unlimited' ? 'Unlimited' : `₹${profile.budget}/day`}</Badge>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-3">
          {[
            { label: 'Calories', value: metrics?.targetCals, color: 'var(--gym-accent)', unit: 'kcal' },
            { label: 'Protein',  value: metrics?.protein,    color: 'var(--gym-blue)',   unit: 'g'    },
            { label: 'Carbs',    value: metrics?.carbs,      color: 'var(--gym-accent2)',unit: 'g'    },
          ].map(m => (
            <Card key={m.label} className="text-center py-3">
              <p className="font-syne text-xl font-bold" style={{ color: m.color }}>{m.value}<span className="text-[10px] text-[var(--gym-muted)] ml-0.5">{m.unit}</span></p>
              <p className="text-[10px] text-[var(--gym-muted)] mt-0.5">{m.label}</p>
            </Card>
          ))}
        </div>

        {/* Macro bars */}
        <Card className="space-y-3">
          <p className="font-syne text-xs font-semibold">Macro Breakdown</p>
          {[
            { label: 'Protein', value: metrics?.protein, max: 250, color: 'var(--gym-blue)' },
            { label: 'Carbs',   value: metrics?.carbs,   max: 400, color: 'var(--gym-accent2)' },
            { label: 'Fats',    value: metrics?.fats,    max: 100, color: 'var(--gym-green)' },
          ].map(m => (
            <ProgressBar
              key={m.label}
              label={`${m.label} (${m.value}g)`}
              value={m.value}
              max={m.max}
              color={m.color}
              showPercent
              height={6}
            />
          ))}
        </Card>
      </div>

      {/* Meal Plan */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-syne font-semibold text-sm">Meal Plan</h2>
          <Badge variant="orange">{profile.foodPreference.replace('_', '-')}</Badge>
        </div>
        <Card className="divide-y divide-[var(--gym-border)] p-0 overflow-hidden">
          {meals.map((meal, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 px-4 py-3"
            >
              <div className="w-9 h-9 bg-[var(--gym-surface)] rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                {meal.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-[var(--gym-muted)]">{meal.time}</p>
                <p className="text-sm font-medium truncate">{meal.foods}</p>
                <div className="flex gap-2 mt-0.5">
                  <span className="text-[10px] text-[var(--gym-blue)]">P: {meal.protein}g</span>
                  <span className="text-[10px] text-[var(--gym-accent2)]">C: {meal.carbs}g</span>
                  <span className="text-[10px] text-[var(--gym-green)]">F: {meal.fats}g</span>
                </div>
              </div>
              <span className="text-sm font-bold text-[var(--gym-accent2)] flex-shrink-0">{meal.cals}</span>
            </motion.div>
          ))}
          {/* Totals row */}
          <div className="flex items-center gap-3 px-4 py-3 bg-[var(--gym-surface)]">
            <div className="w-9 h-9 bg-[var(--gym-accent)]/10 rounded-xl flex items-center justify-center text-sm flex-shrink-0 font-bold text-[var(--gym-accent)]">Σ</div>
            <div className="flex-1">
              <p className="text-xs font-semibold">Daily Total</p>
              <div className="flex gap-2 mt-0.5">
                <span className="text-[10px] text-[var(--gym-blue)]">P: {totals.protein}g</span>
                <span className="text-[10px] text-[var(--gym-accent2)]">C: {totals.carbs}g</span>
                <span className="text-[10px] text-[var(--gym-green)]">F: {totals.fats}g</span>
              </div>
            </div>
            <span className="text-sm font-bold text-[var(--gym-accent)]">{totals.cals} kcal</span>
          </div>
        </Card>
      </div>

      {/* Budget Optimizer */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-syne font-semibold text-sm">Protein / Rupee</h2>
          <Badge variant="green">Budget Optimizer</Badge>
        </div>
        <Card className="p-0 overflow-hidden">
          {proteinFoods.map((food, i) => (
            <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i < proteinFoods.length - 1 ? 'border-b border-[var(--gym-border)]' : ''}`}>
              <span className="text-[10px] font-bold w-4 text-center" style={{
                color: i === 0 ? 'var(--gym-green)' : i === 1 ? 'var(--gym-accent2)' : 'var(--gym-muted)'
              }}>#{i+1}</span>
              <span className="text-base">{food.emoji}</span>
              <div className="flex-1">
                <p className="text-sm font-medium">{food.name}</p>
                <p className="text-[10px] text-[var(--gym-muted)]">{food.protein}g protein / 100g · ₹{food.cost}/100g</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[var(--gym-green)]">{food.ratio}g</p>
                <p className="text-[9px] text-[var(--gym-muted)]">per ₹</p>
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Water tracker */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <p className="font-syne text-xs font-semibold">💧 Water Today</p>
          <span className="text-xs text-[var(--gym-muted)]">Goal: {metrics?.water}L</span>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex-1 h-8 rounded-lg bg-[var(--gym-surface)] border border-[var(--gym-border)] flex items-center justify-center text-xs text-[var(--gym-muted)]">
              💧
            </div>
          ))}
        </div>
        <p className="text-[10px] text-[var(--gym-muted)] mt-2 text-center">Tap to log each 250ml glass</p>
      </Card>
    </div>
  );
}
