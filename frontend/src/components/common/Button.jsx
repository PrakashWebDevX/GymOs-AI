import { motion } from 'framer-motion';

export function Button({ children, variant = 'primary', size = 'md', disabled, loading, onClick, className = '', ...props }) {
  const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 cursor-pointer border-none outline-none font-syne';
  const sizes = { sm: 'px-4 py-2 text-xs', md: 'px-6 py-3 text-sm', lg: 'px-8 py-4 text-base w-full' };
  const variants = {
    primary: 'bg-gradient-to-br from-[var(--gym-accent)] to-[var(--gym-accent2)] text-white hover:opacity-90',
    outline: 'bg-transparent border border-[var(--gym-border)] text-[var(--gym-text)] hover:border-[var(--gym-accent)] hover:text-[var(--gym-accent)]',
    ghost:   'bg-transparent text-[var(--gym-muted)] hover:text-[var(--gym-text)] hover:bg-[var(--gym-surface)]',
    danger:  'bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20',
    success: 'bg-[var(--gym-green)]/10 text-[var(--gym-green)] border border-[var(--gym-green)]/20',
  };
  return (
    <motion.button
      whileHover={!disabled ? { y: -1 } : {}}
      whileTap={!disabled ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${sizes[size]} ${variants[variant]} ${disabled || loading ? 'opacity-40 cursor-not-allowed' : ''} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin-custom" />
          Loading...
        </span>
      ) : children}
    </motion.button>
  );
}
