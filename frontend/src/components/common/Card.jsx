import { motion } from 'framer-motion';

export function Card({ children, className = '', hover = false, glow = false, onClick }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, borderColor: 'var(--gym-accent)' } : {}}
      onClick={onClick}
      className={`bg-[var(--gym-card)] border border-[var(--gym-border)] rounded-2xl p-4 ${glow ? 'animate-pulse-glow' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{ transition: 'border-color 0.2s' }}
    >
      {children}
    </motion.div>
  );
}

export function StatCard({ label, value, unit, delta, deltaType = 'pos', icon }) {
  return (
    <Card className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-[10px] text-[var(--gym-muted)] uppercase tracking-wider font-dm">{label}</span>
        {icon && <span className="text-base">{icon}</span>}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="font-syne text-xl font-bold text-[var(--gym-text)]">{value}</span>
        {unit && <span className="text-xs text-[var(--gym-muted)] font-dm">{unit}</span>}
      </div>
      {delta && (
        <span className={`text-[10px] font-medium ${deltaType === 'pos' ? 'text-[var(--gym-green)]' : 'text-[var(--gym-accent)]'}`}>
          {delta}
        </span>
      )}
    </Card>
  );
}
