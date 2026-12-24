export default function SummaryCard({ title, value, subtitle, icon, color = 'blue' }) {
  const palette = {
    blue:  { wrap: 'bg-blue-50',   iconBox: 'bg-blue-100 text-blue-600',   val: 'text-blue-700'   },
    green: { wrap: 'bg-green-50',  iconBox: 'bg-green-100 text-green-600', val: 'text-green-700'  },
    red:   { wrap: 'bg-red-50',    iconBox: 'bg-red-100 text-red-600',     val: 'text-red-700'    },
    teal:  { wrap: 'bg-teal-50',   iconBox: 'bg-teal-100 text-teal-600',   val: 'text-teal-700'   },
    navy:  { wrap: 'bg-slate-50',  iconBox: 'bg-slate-200 text-slate-700', val: 'text-slate-700'  },
    amber: { wrap: 'bg-amber-50',  iconBox: 'bg-amber-100 text-amber-600', val: 'text-amber-700'  },
  };
  const c = palette[color] || palette.blue;

  return (
    <div className={`rounded-2xl ${c.wrap} p-5 flex items-start gap-4 border border-white shadow-sm`}>
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.iconBox}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 truncate">
          {title}
        </p>
        <p className={`text-xl font-extrabold truncate ${c.val}`}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </p>
        {subtitle && (
          <p className="text-xs text-slate-400 mt-0.5 truncate">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
