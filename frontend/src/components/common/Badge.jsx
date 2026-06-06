export function Badge({ children, variant = 'default', size = 'sm' }) {
  const variants = {
    default: 'bg-[var(--gym-surface)] text-[var(--gym-muted)]',
    green:   'badge-green',
    orange:  'badge-orange',
    red:     'badge-red',
    blue:    'badge-blue',
    purple:  'badge-purple',
  };
  const sizes = { xs: 'px-2 py-0.5 text-[9px]', sm: 'px-2.5 py-1 text-[10px]', md: 'px-3 py-1 text-xs' };
  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${variants[variant]} ${sizes[size]}`}>
      {children}
    </span>
  );
}
