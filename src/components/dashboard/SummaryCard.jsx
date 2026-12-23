export default function SummaryCard({ title, value, subtitle, icon, color = 'blue', trend }) {
  const colors = {
    blue:   { bg: 'bg-blue-50',   icon: 'bg-blue-100 text-blue-600',   text: 'text-blue-600'  },
    green:  { bg: 'bg-green-50',  icon: 'bg-green-100 text-green-600', text: 'text-green-600' },
    red:    { bg: 'bg-red-50',    icon: 'bg-red-100 text-red-600',     text: 'text-red-600'   },
    teal:   { bg: 'bg-teal-50',   icon: 'bg-teal-100 text-teal-600',   text: 'text-teal-600'  },
    navy:   { bg: 'bg-slate-50',  icon: 'bg-slate-200 text-slate-700', text: 'text-slate-700' },
    amber:  { bg: 'bg-amber-50',  icon: 'bg-amber-100 text-amber-600', text: 'text-amber-600' },
  };
  const c = colors[color] || colors.blue;

  return (
    <div className={`rounded-2xl ${c.bg} border border-white p-5 flex items-start gap-4`}>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.icon}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">{title}</p>
        <p className={`text-xl font-bold truncate ${c.text}`}>{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        {trend && (
          <p className={`text-xs mt-1 font-medium ${trend.up ? 'text-green-500' : 'text-red-500'}`}>
            {trend.up ? '↑' : '↓'} {trend.label}
          </p>
        )}
      </div>
    </div>
  );
}
