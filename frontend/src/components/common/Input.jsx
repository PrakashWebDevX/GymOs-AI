export function Input({ label, error, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[11px] text-[var(--gym-muted)] uppercase tracking-wider font-medium font-dm">{label}</label>}
      <input
        className={`gym-input px-3 py-2.5 text-sm w-full ${error ? 'border-red-500/50' : ''} ${className}`}
        {...props}
      />
      {error && <span className="text-[11px] text-red-400">{error}</span>}
    </div>
  );
}

export function Select({ label, error, children, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[11px] text-[var(--gym-muted)] uppercase tracking-wider font-medium font-dm">{label}</label>}
      <select
        className={`gym-input px-3 py-2.5 text-sm w-full appearance-none ${error ? 'border-red-500/50' : ''} ${className}`}
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='rgba(240,240,248,0.4)'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', backgroundSize: '16px', paddingRight: '36px' }}
        {...props}
      >
        {children}
      </select>
      {error && <span className="text-[11px] text-red-400">{error}</span>}
    </div>
  );
}
