import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary:   'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-sm',
  secondary: 'bg-[#142D4E] hover:bg-[#1e3f6e] text-white shadow-sm',
  accent:    'bg-[#14B8A6] hover:bg-[#0D9488] text-white shadow-sm',
  danger:    'bg-red-600 hover:bg-red-700 text-white shadow-sm',
  outline:   'border border-[#2563EB] text-[#2563EB] hover:bg-blue-50',
  ghost:     'text-slate-600 hover:bg-slate-100',
  success:   'bg-green-600 hover:bg-green-700 text-white shadow-sm',
};

const SIZES = {
  sm:  'px-3 py-1.5 text-sm',
  md:  'px-4 py-2.5 text-sm',
  lg:  'px-6 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  icon,
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-medium rounded-xl
        transition-all duration-200 cursor-pointer
        disabled:opacity-60 disabled:cursor-not-allowed
        ${VARIANTS[variant]}
        ${SIZES[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}
