import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../../components/common/Card.jsx';
import { Badge } from '../../components/common/Badge.jsx';
import { Button } from '../../components/common/Button.jsx';
import { Input } from '../../components/common/Input.jsx';
import { ACHIEVEMENTS } from '../../constants/fitness.js';
import { getXPLevel } from '../../utils/fitnessCalculator.js';

const THEMES = [
  { id: 'gym_red',  label: 'Gym Red',   bg: '#1a0805', dot: '#ff4d2e' },
  { id: 'dark',     label: 'Dark',      bg: '#0a0a12', dot: '#7c3aed' },
  { id: 'amoled',   label: 'AMOLED',    bg: '#000000', dot: '#ff4d2e' },
  { id: 'cyber',    label: 'Cyber',     bg: '#0a110a', dot: '#00e676' },
  { id: 'gym_blue', label: 'Gym Blue',  bg: '#0a0f1a', dot: '#448aff' },
  { id: 'neon',     label: 'Neon',      bg: '#120a1a', dot: '#e040fb' },
];

export function ProfilePage({ profile, xp, streak, totalWorkouts, onThemeChange, currentTheme }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile.name || '');
  const levelInfo = getXPLevel(xp);
  const initials = (profile.name || 'FW').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  const unlockedCount = ACHIEVEMENTS.filter(a => xp >= a.xpReq && streak >= a.streakReq).length;

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Profile Header */}
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[var(--gym-accent)] to-[var(--gym-accent2)] flex items-center justify-center font-syne text-2xl font-black text-white">
          {initials}
        </div>
        <div className="flex-1">
          {editing ? (
            <div className="flex gap-2">
              <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className="flex-1 py-1.5 text-sm" />
              <Button size="sm" onClick={() => setEditing(false)}>Save</Button>
            </div>
          ) : (
            <>
              <h1 className="font-syne text-xl font-bold">{profile.name || 'Fitness Warrior'}</h1>
              <p className="text-xs text-[var(--gym-muted)]">@gymos_{profile.name?.toLowerCase().replace(/\s/g,'_') || 'user'}</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="red" size="xs">⚡ Level {levelInfo.current.level}</Badge>
                <span className="text-[10px] text-[var(--gym-muted)]">{levelInfo.current.name}</span>
              </div>
            </>
          )}
        </div>
        <button onClick={() => setEditing(!editing)} className="text-[var(--gym-muted)] hover:text-[var(--gym-text)] text-xs border border-[var(--gym-border)] rounded-lg px-2 py-1">
          Edit
        </button>
      </div>

      {/* XP Progress */}
      <Card>
        <div className="flex items-center justify-between mb-2">
          <p className="font-syne text-xs font-semibold">Level {levelInfo.current.level} — {levelInfo.current.name}</p>
          <span className="text-xs text-[var(--gym-muted)]">{xp.toLocaleString()} XP</span>
        </div>
        <div className="h-2 bg-[var(--gym-border)] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }} animate={{ width: `${levelInfo.progress}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-full bg-gradient-to-r from-[var(--gym-accent)] to-[var(--gym-accent2)] rounded-full"
          />
        </div>
        <p className="text-[10px] text-[var(--gym-muted)] mt-1">
          {levelInfo.next ? `${levelInfo.xpToNext.toLocaleString()} XP to Level ${levelInfo.next.level}` : '🏆 Max Level!'}
        </p>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'XP Earned',  value: xp.toLocaleString(), icon: '⭐' },
          { label: 'Day Streak', value: streak,               icon: '🔥' },
          { label: 'Workouts',   value: totalWorkouts,        icon: '💪' },
        ].map(s => (
          <Card key={s.label} className="text-center py-3">
            <div className="text-xl mb-1">{s.icon}</div>
            <p className="font-syne text-lg font-bold">{s.value}</p>
            <p className="text-[10px] text-[var(--gym-muted)]">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Achievements */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <p className="font-syne text-xs font-semibold">Achievements</p>
          <Badge variant="orange" size="xs">{unlockedCount}/{ACHIEVEMENTS.length}</Badge>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {ACHIEVEMENTS.slice(0, 6).map(ach => {
            const unlocked = xp >= ach.xpReq && streak >= ach.streakReq;
            return (
              <div key={ach.id} className={`text-center p-2 rounded-xl transition-all ${unlocked ? '' : 'opacity-30'}`}>
                <div className="text-2xl mb-1">{ach.icon}</div>
                <p className="text-[9px] font-semibold leading-tight">{ach.name}</p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Theme Switcher */}
      <Card>
        <p className="font-syne text-xs font-semibold mb-3">🎨 App Theme</p>
        <div className="grid grid-cols-3 gap-2">
          {THEMES.map(t => (
            <motion.button
              key={t.id}
              whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}
              onClick={() => onThemeChange(t.id)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                currentTheme === t.id
                  ? 'border-[var(--gym-accent)] bg-[var(--gym-accent)]/10 text-[var(--gym-text)]'
                  : 'border-[var(--gym-border)] text-[var(--gym-muted)]'
              }`}
              style={{ background: currentTheme === t.id ? undefined : t.bg }}
            >
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: t.dot }} />
              {t.label}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Social Links */}
      <Card>
        <p className="font-syne text-xs font-semibold mb-3">🔗 Social Links</p>
        <div className="space-y-2">
          {[
            { label: 'Instagram', placeholder: '@yourusername' },
            { label: 'Twitter/X', placeholder: '@yourusername' },
            { label: 'LinkedIn',  placeholder: 'linkedin.com/in/...' },
          ].map(s => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="text-xs text-[var(--gym-muted)] w-20 flex-shrink-0">{s.label}</span>
              <input
                placeholder={s.placeholder}
                className="gym-input flex-1 px-3 py-1.5 text-xs"
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Fitness Profile Summary */}
      <Card>
        <p className="font-syne text-xs font-semibold mb-3">📋 Fitness Profile</p>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { label: 'Goal',     value: profile.goal?.replace('_', ' ') },
            { label: 'Diet',     value: profile.foodPreference?.replace('_', '-') },
            { label: 'Level',    value: profile.experience },
            { label: 'Budget',   value: `₹${profile.budget}/day` },
            { label: 'Weight',   value: `${profile.weight} kg` },
            { label: 'Height',   value: `${profile.height} cm` },
          ].map(item => (
            <div key={item.label} className="flex justify-between items-center py-1.5 border-b border-[var(--gym-border)]">
              <span className="text-[var(--gym-muted)]">{item.label}</span>
              <span className="font-medium capitalize">{item.value}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
