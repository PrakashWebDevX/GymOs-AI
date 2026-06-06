import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { Button } from '../../components/common/Button.jsx';
import { WORKOUT_SPLITS } from '../../constants/fitness.js';
import toast from 'react-hot-toast';

export function WorkoutPage({ profile, onAddXP, onIncrementWorkouts }) {
  const [currentDay, setCurrentDay] = useState(0);
  const [completed, setCompleted] = useState({});
  const [started, setStarted] = useState(false);
  const [startTime, setStartTime] = useState(null);

  const plan = WORKOUT_SPLITS[profile.experience] ?? WORKOUT_SPLITS.beginner;
  const day = plan.days[currentDay];

  const toggleExercise = (idx) => {
    const key = `${currentDay}-${idx}`;
    setCompleted(c => ({ ...c, [key]: !c[key] }));
  };

  const completedCount = day.exercises.filter((_, i) => completed[`${currentDay}-${i}`]).length;
  const allDone = completedCount === day.exercises.length;

  const startWorkout = () => {
    setStarted(true);
    setStartTime(Date.now());
    toast('💪 Workout started! Let\'s go!', { icon: '🏋️' });
  };

  const finishWorkout = () => {
    const duration = startTime ? Math.round((Date.now() - startTime) / 60000) : 45;
    onAddXP(50);
    onIncrementWorkouts();
    setCompleted({});
    setStarted(false);
    toast.success(`🏆 Workout Complete! +50 XP • ${duration} mins`);
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-gradient-to-br from-[var(--gym-accent)]/15 to-[var(--gym-accent2)]/5 border border-[var(--gym-accent)]/20">
        <div className="flex items-start gap-3">
          <span className="text-3xl">🏋️</span>
          <div className="flex-1">
            <h1 className="font-syne text-base font-bold">{plan.name}</h1>
            <p className="text-xs text-[var(--gym-muted)] mt-0.5">
              {profile.experience.charAt(0).toUpperCase() + profile.experience.slice(1)} · {plan.daysPerWeek} days/week
            </p>
          </div>
          <Badge variant="green">Week 1</Badge>
        </div>

        {!started ? (
          <Button onClick={startWorkout} className="mt-3 w-full" size="md">
            ▶ Start Today's Workout
          </Button>
        ) : (
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-[var(--gym-green)] font-medium">● Active Session</span>
            <span className="text-xs text-[var(--gym-muted)]">{completedCount}/{day.exercises.length} done</span>
          </div>
        )}
      </div>

      {/* Day Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {plan.days.map((d, i) => (
          <button
            key={i}
            onClick={() => setCurrentDay(i)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              i === currentDay
                ? 'bg-[var(--gym-accent)] text-white border-[var(--gym-accent)]'
                : 'bg-[var(--gym-surface)] text-[var(--gym-muted)] border-[var(--gym-border)] hover:text-[var(--gym-text)]'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Focus */}
      <Card className="py-3">
        <p className="text-[10px] text-[var(--gym-muted)] uppercase tracking-wider mb-1">Today's Focus</p>
        <p className="text-sm font-medium">{day.focus}</p>
      </Card>

      {/* Exercise List */}
      <div className="space-y-2">
        {day.exercises.map((ex, i) => {
          const key = `${currentDay}-${i}`;
          const done = !!completed[key];
          return (
            <motion.div
              key={i}
              whileTap={{ scale: 0.99 }}
              onClick={() => started && toggleExercise(i)}
              className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-150 ${
                done ? 'border-[var(--gym-green)]/20 bg-[var(--gym-green)]/5 opacity-70' : 'border-[var(--gym-border)] bg-[var(--gym-surface)]'
              } ${started ? 'cursor-pointer' : 'cursor-default'}`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 transition-all ${
                done ? 'bg-[var(--gym-green)] text-black' : 'border border-[var(--gym-border)] text-[var(--gym-muted)]'
              }`}>
                {done ? '✓' : i + 1}
              </div>
              <div className="flex-1">
                <p className={`text-sm font-semibold ${done ? 'line-through text-[var(--gym-muted)]' : ''}`}>{ex.name}</p>
                <p className="text-[11px] text-[var(--gym-muted)] mt-0.5">{ex.sets} sets × {ex.reps} reps · Rest {ex.rest}</p>
              </div>
              <Badge variant="default" size="xs">{ex.muscle}</Badge>
            </motion.div>
          );
        })}
      </div>

      {/* Complete Button */}
      {started && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Button
            size="lg"
            onClick={finishWorkout}
            variant={allDone ? 'primary' : 'outline'}
          >
            {allDone ? '🏆 Complete Workout (+50 XP)' : `Finish Early (${completedCount}/${day.exercises.length} done)`}
          </Button>
        </motion.div>
      )}

      {/* Volume Summary */}
      <Card>
        <p className="font-syne text-xs font-semibold mb-3">Session Volume</p>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            { label: 'Exercises', value: day.exercises.length },
            { label: 'Total Sets', value: day.exercises.reduce((s, e) => s + e.sets, 0) },
            { label: 'Est. Time', value: `${day.exercises.length * 5 + 10} min` },
          ].map(item => (
            <div key={item.label} className="bg-[var(--gym-surface)] rounded-xl p-2">
              <p className="font-syne text-lg font-bold">{item.value}</p>
              <p className="text-[10px] text-[var(--gym-muted)]">{item.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
