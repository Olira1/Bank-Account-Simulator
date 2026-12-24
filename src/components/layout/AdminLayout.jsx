import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, List, LogOut, Menu, X, ShieldCheck, ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const NAV_ITEMS = [
  { label: 'Dashboard',        path: '/admin',              icon: <LayoutDashboard className="w-5 h-5" />, end: true  },
  { label: 'All Customers',    path: '/admin/customers',    icon: <Users className="w-5 h-5" />,          end: false },
  { label: 'All Transactions', path: '/admin/transactions', icon: <List className="w-5 h-5" />,           end: false },
];

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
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
          fixed top-0 left-0 h-full w-64 bg-[#0F172A] flex flex-col z-30
          transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:z-auto
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10 shrink-0">
          <div className="w-9 h-9 bg-[#14B8A6] rounded-xl flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-sm leading-tight">Admin Portal</p>
            <p className="text-teal-400 text-xs">NileBridge Bank</p>
          </div>
          <button
            className="ml-auto lg:hidden text-white/60 hover:text-white p-1 cursor-pointer"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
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

        {/* Logout */}
        <div className="p-4 border-t border-white/10 shrink-0">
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

          <div className="flex-1" />

          <div className="flex items-center gap-2 px-3 py-1.5 bg-teal-50 rounded-xl border border-teal-200">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span className="text-sm font-semibold text-teal-700">Administrator</span>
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
