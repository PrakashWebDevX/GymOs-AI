import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { Button } from '../../components/common/Button.jsx';
import { ACHIEVEMENTS } from '../../constants/fitness.js';

const MOCK_WEIGHTS = [72.5, 72.1, 71.8, 71.4, 71.0, 70.8, 70.4, 70.0, 69.8, 69.5, 69.3, 69.0];
const MOCK_CALS    = [2100, 2480, 2350, 2500, 2420, 2480, 2510, 2490, 2460, 2500, 2480, 2470];
const MOCK_WORKOUTS= [3, 4, 3, 5, 4, 5, 4, 5, 5, 4, 5, 5];

function MiniBarChart({ data, color = 'var(--gym-accent)' }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  return (
    <div className="flex items-end gap-1 h-20">
      {data.map((v, i) => {
        const pct = Math.round(((v - min) / (max - min + 1)) * 65 + 20);
        return (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${pct}%` }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            className="flex-1 rounded-sm"
            style={{ background: `linear-gradient(to top, ${color}, var(--gym-accent2))`, minHeight: 4 }}
          />
        );
      })}
    </div>
  );
}

export function ProgressPage({ profile, metrics, xp, streak, totalWorkouts }) {
  const [activeTab, setActiveTab] = useState('weight');
  const [logWeight, setLogWeight] = useState('');

  const TABS = [
    { id: 'weight', label: 'Weight', data: MOCK_WEIGHTS, unit: 'kg' },
    { id: 'calories', label: 'Calories', data: MOCK_CALS, unit: 'kcal' },
    { id: 'workouts', label: 'Workouts', data: MOCK_WORKOUTS, unit: '/wk' },
  ];
  const activeData = TABS.find(t => t.id === activeTab);

  const unlockedAchs = ACHIEVEMENTS.filter(a => xp >= a.xpReq && streak >= a.streakReq);

  return (
    <div className="space-y-5 animate-fadeIn">
      <h1 className="font-syne text-lg font-bold">Progress Tracker</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Total XP',    value: xp?.toLocaleString(), color: 'var(--gym-accent2)' },
          { label: 'Streak',      value: `${streak}d`,          color: 'var(--gym-green)' },
          { label: 'Workouts',    value: totalWorkouts,          color: 'var(--gym-blue)' },
        ].map(s => (
          <Card key={s.label} className="text-center py-3">
            <p className="font-syne text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
            <p className="text-[10px] text-[var(--gym-muted)] mt-0.5">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <Card>
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                tab.id === activeTab
                  ? 'bg-[var(--gym-blue)] text-white border-[var(--gym-blue)]'
                  : 'bg-[var(--gym-surface)] text-[var(--gym-muted)] border-[var(--gym-border)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <p className="text-[10px] text-[var(--gym-muted)] mb-2">{activeData?.label} — Last 12 weeks ({activeData?.unit})</p>
        <MiniBarChart data={activeData?.data ?? []} color="var(--gym-accent)" />
        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-[var(--gym-dim)]">Week 1</span>
          <span className="text-[9px] text-[var(--gym-dim)]">Now</span>
        </div>
        {activeTab === 'weight' && (
          <p className="text-[10px] text-[var(--gym-green)] mt-2 font-medium">
            📉 Trending down by {(MOCK_WEIGHTS[0] - MOCK_WEIGHTS[MOCK_WEIGHTS.length-1]).toFixed(1)}kg
          </p>
        )}
      </Card>

      {/* Weekly AI Report */}
      <Card className="border-[var(--gym-blue)]/20 bg-gradient-to-br from-[var(--gym-blue)]/5 to-transparent">
        <div className="flex items-center justify-between mb-3">
          <p className="font-syne text-xs font-semibold">🤖 Weekly AI Report</p>
          <Badge variant="blue">Auto-generated</Badge>
        </div>
        <div className="space-y-2">
          {[
            { label: 'Consistency',   value: '85%',        color: 'var(--gym-green)' },
            { label: 'Avg Calories',  value: 'On Target',  color: 'var(--gym-accent2)' },
            { label: 'Trend',         value: '📈 Progress',color: 'var(--gym-blue)' },
          ].map(r => (
            <div key={r.label} className="flex items-center justify-between text-xs">
              <span className="text-[var(--gym-muted)]">{r.label}</span>
              <span className="font-semibold" style={{ color: r.color }}>{r.value}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 p-2 rounded-lg bg-[var(--gym-surface)] text-xs text-[var(--gym-muted)] leading-relaxed">
          💡 Focus: Add 2.5–5kg to your bench press this week. Your consistency is strong — keep it up!
        </div>
      </Card>

      {/* Weight Logger */}
      <Card>
        <p className="font-syne text-xs font-semibold mb-3">📊 Log Today's Weight</p>
        <div className="flex gap-2">
          <input
            type="number"
            step="0.1"
            placeholder={`${profile.weight} kg`}
            value={logWeight}
            onChange={e => setLogWeight(e.target.value)}
            className="gym-input flex-1 px-3 py-2 text-sm"
          />
          <Button size="sm" onClick={() => { setLogWeight(''); }}>Log</Button>
        </div>
      </Card>

      {/* Achievements */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-syne font-semibold text-sm">Achievements</h2>
          <Badge variant="orange">{unlockedAchs.length}/{ACHIEVEMENTS.length}</Badge>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {ACHIEVEMENTS.map(ach => {
            const unlocked = xp >= ach.xpReq && streak >= ach.streakReq;
            return (
              <motion.div
                key={ach.id}
                whileHover={{ y: -2 }}
                className={`p-3 rounded-xl border text-center transition-all ${
                  unlocked
                    ? 'border-[var(--gym-accent2)]/30 bg-[var(--gym-accent2)]/5'
                    : 'border-[var(--gym-border)] bg-[var(--gym-surface)] opacity-40'
                }`}
              >
                <div className="text-2xl mb-1">{ach.icon}</div>
                <p className="text-[10px] font-semibold leading-tight">{ach.name}</p>
                <p className="text-[9px] text-[var(--gym-muted)] mt-0.5 leading-tight">{ach.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Progress Photos */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-syne font-semibold text-sm">Progress Photos</h2>
          <Badge variant="blue">Timeline</Badge>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {['Front', 'Side', 'Back'].map(view => (
            <div
              key={view}
              className="aspect-[3/4] rounded-xl border border-dashed border-[var(--gym-border)] flex flex-col items-center justify-center gap-1 cursor-pointer hover:border-[var(--gym-accent)]/40 transition-colors"
              style={{ background: 'var(--gym-surface)' }}
            >
              <span className="text-2xl">📸</span>
              <span className="text-[10px] text-[var(--gym-muted)]">{view}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
