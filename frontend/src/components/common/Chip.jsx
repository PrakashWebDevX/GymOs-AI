import { motion } from 'framer-motion';

export function Chip({ children, selected, onClick, icon }) {
  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-150 cursor-pointer ${
        selected
          ? 'border-[var(--gym-accent)] text-[var(--gym-accent)] bg-[var(--gym-accent)]/10'
          : 'border-[var(--gym-border)] text-[var(--gym-muted)] bg-[var(--gym-surface)] hover:text-[var(--gym-text)]'
      }`}
    >
      {icon && <span>{icon}</span>}
      {children}
    </motion.button>
  );
}

export function ChipGroup({ label, options, value, onChange }) {
  return (
    <div className="mb-4">
      {label && <p className="text-[11px] text-[var(--gym-muted)] uppercase tracking-wider font-medium mb-2">{label}</p>}
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <Chip
            key={opt.value}
            selected={value === opt.value}
            onClick={() => onChange(opt.value)}
            icon={opt.icon}
          >
            {opt.label}
          </Chip>
        ))}
      </div>
    </div>
  );
}
