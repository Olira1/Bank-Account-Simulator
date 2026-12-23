export default function Input({
  label,
  error,
  hint,
  icon,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            {icon}
          </span>
        )}
        <input
          className={`
            w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-slate-800
            placeholder:text-slate-400 outline-none transition-all duration-200
            focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]
            disabled:bg-slate-50 disabled:cursor-not-allowed
            ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-200' : 'border-slate-300'}
            ${icon ? 'pl-10' : ''}
          `}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
