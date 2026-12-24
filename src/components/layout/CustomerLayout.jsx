import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, ArrowDownLeft, ArrowUpRight, ArrowLeftRight,
  ClockIcon, User, LogOut, Menu, X, Landmark, ChevronRight, Wallet,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrency } from '../../utils/formatters';

const NAV_ITEMS = [
  { label: 'Dashboard',           path: '/dashboard',    icon: <LayoutDashboard className="w-5 h-5" /> },
  { label: 'Deposit Money',       path: '/deposit',      icon: <ArrowDownLeft className="w-5 h-5" />   },
  { label: 'Withdraw Money',      path: '/withdraw',     icon: <ArrowUpRight className="w-5 h-5" />    },
  { label: 'Transfer Money',      path: '/transfer',     icon: <ArrowLeftRight className="w-5 h-5" />  },
  { label: 'Transaction History', path: '/transactions', icon: <ClockIcon className="w-5 h-5" />       },
  { label: 'My Profile',          path: '/profile',      icon: <User className="w-5 h-5" />            },
];

export default function CustomerLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar ──────────────────────────────────────────────────────── */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-[#142D4E] flex flex-col z-30
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10 shrink-0">
          <div className="w-9 h-9 bg-[#2563EB] rounded-xl flex items-center justify-center shrink-0">
            <Landmark className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight">NileBridge</p>
            <p className="text-blue-300 text-xs">Bank Simulator</p>
          </div>
          <button
            className="ml-auto lg:hidden text-white/60 hover:text-white p-1 cursor-pointer"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Balance pill */}
        <div className="mx-4 mt-4 mb-2 bg-white/5 border border-white/10 rounded-xl p-3 shrink-0">
          <p className="text-white/50 text-xs mb-0.5">Balance</p>
          <div className="flex items-center gap-1.5">
            <Wallet className="w-3.5 h-3.5 text-[#14B8A6]" />
            <p className="text-[#14B8A6] font-bold text-sm">
              {formatCurrency(currentUser?.balance || 0)}
            </p>
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors duration-150 group
                ${isActive
                  ? 'bg-white/10 text-white border-r-2 border-[#14B8A6]'
                  : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span className="shrink-0">{item.icon}</span>
              {item.label}
              <ChevronRight className="w-3.5 h-3.5 ml-auto opacity-0 group-hover:opacity-60 transition-opacity" />
            </NavLink>
          ))}
        </nav>

        {/* User info + logout */}
        <div className="p-4 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-white text-xs font-bold shrink-0">
              {currentUser?.fullName?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{currentUser?.fullName}</p>
              <p className="text-white/40 text-xs font-mono truncate">{currentUser?.accountNumber}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-red-400
              hover:bg-red-500/10 hover:text-red-300 transition-colors text-sm font-medium cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* ── Main area ────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 lg:max-h-screen lg:overflow-hidden">
        {/* Top bar */}
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-200
          px-4 lg:px-8 h-16 flex items-center gap-4 shrink-0">
          <button
            className="lg:hidden p-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </button>

          {/* Page breadcrumb area */}
          <div className="flex-1" />

          {/* Balance chip (desktop) */}
          <div className="hidden sm:flex items-center gap-1.5 bg-green-50 border border-green-200
            rounded-xl px-3 py-1.5">
            <Wallet className="w-3.5 h-3.5 text-green-600" />
            <span className="text-xs font-semibold text-green-700">
              {formatCurrency(currentUser?.balance || 0)}
            </span>
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center
              text-white text-xs font-bold shrink-0">
              {currentUser?.fullName?.charAt(0).toUpperCase()}
            </div>
            <span className="text-sm font-medium text-slate-700 hidden md:block">
              {currentUser?.fullName}
            </span>
          </div>
        </header>

        {/* Scrollable content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
