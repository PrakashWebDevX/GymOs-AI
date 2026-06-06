import { motion } from 'framer-motion';
import { ScoreRing, ProgressBar } from '../../components/common/ProgressBar.jsx';
import { StatCard, Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { DAILY_MISSIONS } from '../../constants/fitness.js';

export function DashboardPage({ profile, metrics, tasks, onToggleTask, xp, streak, onNavigate }) {
  const completedTasks = Object.values(tasks).filter(Boolean).length;
  const score = Math.min(100, 60 + Math.round(
    (completedTasks / 5) * 20 +
    ({ beginner: 0, intermediate: 12, advanced: 20 }[profile.experience] ?? 0)
  ));

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const displayName = profile.name || 'Warrior';

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div>
        <p className="text-xs text-[var(--gym-muted)]">{greeting} 👋</p>
        <h1 className="font-syne text-2xl font-bold">{displayName}</h1>
        <p className="text-xs text-[var(--gym-muted)] mt-0.5">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-2">
        <StatCard label="BMI" value={metrics?.bmi} delta={metrics?.bmiCategory?.label} deltaType={metrics?.bmiCategory?.level === 'good' ? 'pos' : 'neg'} />
        <StatCard label="Target Cal" value={metrics?.targetCals} unit="kcal" />
        <StatCard label="Protein" value={metrics?.protein} unit="g" />
        <StatCard label="Water" value={metrics?.water} unit="L" />
      </div>

      {/* Fitness Score + Streak */}
      <div className="grid grid-cols-2 gap-3">
        {/* Score */}
        <Card className="flex items-center gap-4">
          <ScoreRing score={score} size={72} />
          <div>
            <p className="font-syne text-sm font-semibold mb-1">Fitness Score</p>
            <p className="text-[11px] text-[var(--gym-muted)] leading-relaxed">
              {score >= 90 ? 'Elite 🏆' : score >= 80 ? 'Advanced ⚡' : score >= 70 ? 'Intermediate 🔥' : 'Building 🌱'}
            </p>
            <ProgressBar value={score} max={100} height={3} color="var(--gym-accent)" className="mt-2" />
          </div>
        </Card>

        {/* Streak */}
        <Card className="bg-gradient-to-br from-[var(--gym-accent)]/10 to-[var(--gym-accent2)]/5">
          <div className="flex items-start gap-2 mb-2">
            <span className="text-2xl">🔥</span>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-syne text-3xl font-black text-[var(--gym-accent2)]">{streak}</span>
                <span className="text-xs text-[var(--gym-muted)]">days</span>
              </div>
              <p className="text-[10px] text-[var(--gym-muted)]">current streak</p>
            </div>
          </div>
          <div className="flex gap-1 mt-2">
            {['M','T','W','T','F','S','S'].map((d, i) => (
              <div
                key={i}
                className={`flex-1 h-5 rounded text-[8px] font-bold flex items-center justify-center ${
                  i < streak % 7 ? 'bg-[var(--gym-accent2)] text-[#000]' : 'bg-[var(--gym-border)] text-[var(--gym-dim)]'
                }`}
              >{d}</div>
            ))}
          </div>
          <p className="text-[10px] text-[var(--gym-muted)] mt-2 font-medium">{xp?.toLocaleString()} Total XP</p>
        </Card>
      </div>

      {/* Body Analysis */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-syne font-semibold text-sm">Body Analysis</h2>
          <Badge variant="blue">AI Computed</Badge>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'BMR', value: metrics?.bmr, unit: 'kcal baseline', note: 'Calories at rest' },
            { label: 'TDEE', value: metrics?.tdee, unit: 'kcal/day', note: 'Total energy burn' },
            { label: 'Carbs Target', value: metrics?.carbs, unit: 'g/day', note: '45–55% of calories' },
            { label: 'Fat Target', value: metrics?.fats, unit: 'g/day', note: '25–30% of calories' },
          ].map(item => (
            <Card key={item.label} className="py-3">
              <p className="text-[10px] text-[var(--gym-muted)] uppercase tracking-wider mb-1">{item.label}</p>
              <p className="font-syne text-xl font-bold">{item.value}<span className="text-xs font-normal text-[var(--gym-muted)] ml-1">{item.unit}</span></p>
              <p className="text-[10px] text-[var(--gym-dim)] mt-0.5">{item.note}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Goal Timeline */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <p className="font-syne text-sm font-semibold">Goal Timeline</p>
          <Badge variant="orange">{metrics?.goalLabel}</Badge>
        </div>
        <div className="h-2 bg-[var(--gym-border)] rounded-full overflow-hidden mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '15%' }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-gradient-to-r from-[var(--gym-accent)] to-[var(--gym-accent2)] rounded-full"
          />
        </div>
        <div className="flex justify-between text-[9px] text-[var(--gym-dim)]">
          <span>Start</span>
          <span className="text-[var(--gym-muted)]">~{metrics?.goalTimeline}</span>
          <span>Goal ✓</span>
        </div>
      </Card>

      {/* Daily Missions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-syne font-semibold text-sm">Daily Missions</h2>
          <Badge variant={completedTasks === 5 ? 'green' : 'orange'}>{completedTasks}/5 Done</Badge>
        </div>
        <div className="space-y-2">
          {DAILY_MISSIONS.map(mission => {
            const done = tasks[mission.id];
            return (
              <motion.div
                key={mission.id}
                whileTap={{ scale: 0.99 }}
                onClick={() => onToggleTask(mission.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-150 ${
                  done ? 'border-[var(--gym-green)]/20 bg-[var(--gym-green)]/5' : 'border-[var(--gym-border)] bg-[var(--gym-surface)] hover:border-[var(--gym-border)]/80'
                }`}
              >
                <div className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-bold flex-shrink-0 transition-all ${
                  done ? 'bg-[var(--gym-green)] text-black' : 'border border-[var(--gym-border)]'
                }`}>
                  {done ? '✓' : ''}
                </div>
                <span className="text-base">{mission.icon}</span>
                <span className={`flex-1 text-sm font-medium ${done ? 'line-through text-[var(--gym-muted)]' : ''}`}>{mission.name}</span>
                <span className="text-xs font-semibold text-[var(--gym-accent2)]">+{mission.xp} XP</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('workout')}
          className="p-4 rounded-xl bg-gradient-to-br from-[var(--gym-accent)]/15 to-[var(--gym-accent2)]/5 border border-[var(--gym-accent)]/20 text-left"
        >
          <div className="text-2xl mb-2">🏋️</div>
          <p className="font-syne text-sm font-bold">Start Workout</p>
          <p className="text-[11px] text-[var(--gym-muted)] mt-0.5">+50 XP earned</p>
        </motion.button>
        <motion.button
          whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('nutrition')}
          className="p-4 rounded-xl bg-gradient-to-br from-[var(--gym-blue)]/15 to-[var(--gym-purple)]/5 border border-[var(--gym-blue)]/20 text-left"
        >
          <div className="text-2xl mb-2">🥗</div>
          <p className="font-syne text-sm font-bold">View Meals</p>
          <p className="text-[11px] text-[var(--gym-muted)] mt-0.5">{metrics?.targetCals} kcal plan</p>
        </motion.button>
      </div>
    </div>
  );
}
