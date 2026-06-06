import { motion } from 'framer-motion';

export function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="w-10 h-10 border-[3px] border-[var(--gym-border)] border-t-[var(--gym-accent)] rounded-full animate-spin-custom" />
      <span className="text-sm text-[var(--gym-muted)]">{text}</span>
    </div>
  );
}

export function PageLoader({ messages = ['Loading GYMOS AI...'] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 bg-[var(--gym-bg)] flex flex-col items-center justify-center z-50 gap-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-gradient-to-br from-[var(--gym-accent)] to-[var(--gym-accent2)] rounded-xl flex items-center justify-center text-lg">⚡</div>
        <span className="font-syne text-2xl font-bold">GYMOS <span style={{ color: 'var(--gym-accent)' }}>AI</span></span>
      </div>
      <div className="w-10 h-10 border-[3px] border-[var(--gym-border)] border-t-[var(--gym-accent)] rounded-full animate-spin-custom" />
      <p className="text-sm text-[var(--gym-muted)]">{messages[0]}</p>
    </motion.div>
  );
}
