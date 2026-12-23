import { useNavigate } from 'react-router-dom';
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight } from 'lucide-react';

const ACTIONS = [
  { label: 'Deposit',  path: '/deposit',  icon: <ArrowDownLeft className="w-5 h-5" />,  bg: 'bg-green-50 hover:bg-green-100 text-green-600 border border-green-200' },
  { label: 'Withdraw', path: '/withdraw', icon: <ArrowUpRight className="w-5 h-5" />,   bg: 'bg-red-50 hover:bg-red-100 text-red-600 border border-red-200'         },
  { label: 'Transfer', path: '/transfer', icon: <ArrowLeftRight className="w-5 h-5" />, bg: 'bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-200'     },
];

export default function QuickActions() {
  const navigate = useNavigate();

  return (
    <div className="flex gap-3 flex-wrap">
      {ACTIONS.map((a) => (
        <button
          key={a.path}
          onClick={() => navigate(a.path)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer ${a.bg}`}
        >
          {a.icon}
          {a.label}
        </button>
      ))}
    </div>
  );
}
