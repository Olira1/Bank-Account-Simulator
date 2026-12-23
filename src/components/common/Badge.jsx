const VARIANTS = {
  success: 'bg-green-100 text-green-700',
  error:   'bg-red-100 text-red-700',
  warning: 'bg-amber-100 text-amber-700',
  info:    'bg-blue-100 text-blue-700',
  default: 'bg-slate-100 text-slate-600',
  deposit:    'bg-green-100 text-green-700',
  withdrawal: 'bg-red-100 text-red-700',
  transfer:   'bg-blue-100 text-blue-700',
  active:     'bg-green-100 text-green-700',
  inactive:   'bg-red-100 text-red-700',
  completed:  'bg-green-100 text-green-700',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${VARIANTS[variant] || VARIANTS.default} ${className}`}
    >
      {children}
    </span>
  );
}
