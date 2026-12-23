import { useNavigate } from 'react-router-dom';
import {
  Landmark, ShieldCheck, Zap, Globe, ArrowRight,
  ArrowDownLeft, ArrowUpRight, ArrowLeftRight, ClockIcon,
  CheckCircle, Users, TrendingUp,
} from 'lucide-react';

const FEATURES = [
  { icon: <ArrowDownLeft className="w-6 h-6" />, title: 'Easy Deposits', desc: 'Add funds to your account instantly with a few clicks.', color: 'bg-green-50 text-green-600' },
  { icon: <ArrowUpRight className="w-6 h-6" />, title: 'Quick Withdrawals', desc: 'Withdraw money from your account anytime you need it.', color: 'bg-red-50 text-red-600' },
  { icon: <ArrowLeftRight className="w-6 h-6" />, title: 'Money Transfers', desc: 'Send money to any registered account instantly.', color: 'bg-blue-50 text-blue-600' },
  { icon: <ClockIcon className="w-6 h-6" />, title: 'Transaction History', desc: 'Full record of every transaction with filters and search.', color: 'bg-amber-50 text-amber-600' },
  { icon: <ShieldCheck className="w-6 h-6" />, title: 'Secure Platform', desc: 'Your account data is safely stored and protected.', color: 'bg-purple-50 text-purple-600' },
  { icon: <Globe className="w-6 h-6" />, title: 'Always Available', desc: 'Access your account from any browser, any time.', color: 'bg-teal-50 text-teal-600' },
];

const STATS = [
  { icon: <Users className="w-5 h-5" />, value: '3+', label: 'Demo Accounts' },
  { icon: <TrendingUp className="w-5 h-5" />, value: 'ETB', label: 'Default Currency' },
  { icon: <Zap className="w-5 h-5" />, value: '100%', label: 'Frontend Only' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#142D4E] rounded-xl flex items-center justify-center">
              <Landmark className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#142D4E] text-lg">NileBridge</span>
            <span className="text-slate-400 text-sm hidden sm:block">Bank Simulator</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/login')}
              className="px-4 py-2 text-sm font-medium text-[#142D4E] hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-4 py-2 text-sm font-medium bg-[#2563EB] text-white hover:bg-[#1D4ED8] rounded-xl transition-colors cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex-1 flex items-center bg-gradient-to-br from-[#142D4E] via-[#1e3f6e] to-[#2563EB] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-[#14B8A6] blur-3xl" />
          <div className="absolute bottom-10 left-10 w-56 h-56 rounded-full bg-blue-400 blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Zap className="w-3.5 h-3.5 text-[#14B8A6]" />
              <span className="text-white/80 text-xs font-medium">Academic Banking Simulator</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Your Digital<br />
              <span className="text-[#14B8A6]">Banking</span> Experience
            </h1>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              A fully functional banking simulator built with React. Register, deposit, withdraw,
              transfer funds, and track every transaction — all in your browser.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/register')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#14B8A6] hover:bg-[#0D9488] text-white font-semibold rounded-xl transition-all duration-200 shadow-lg cursor-pointer"
              >
                Open an Account
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/login')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-xl transition-all duration-200 cursor-pointer"
              >
                Sign In
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mt-12">
              {STATS.map((s) => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center text-[#14B8A6]">
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{s.value}</p>
                    <p className="text-white/50 text-xs">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero card mockup */}
        <div className="hidden lg:flex absolute right-16 top-1/2 -translate-y-1/2 flex-col gap-4 w-80">
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-5">
            <p className="text-white/60 text-xs mb-1">Account Balance</p>
            <p className="text-white text-3xl font-bold mb-4">ETB 32,000.00</p>
            <div className="grid grid-cols-3 gap-2">
              {['Deposit', 'Withdraw', 'Transfer'].map((a) => (
                <div key={a} className="bg-white/10 rounded-xl p-2.5 text-center">
                  <p className="text-white text-xs font-medium">{a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-4">
            <p className="text-white/60 text-xs mb-3">Recent Transactions</p>
            {[
              { label: 'Salary deposit', amt: '+ETB 5,000', color: 'text-green-400' },
              { label: 'Transfer sent',  amt: '-ETB 1,200', color: 'text-red-400'   },
              { label: 'Cash deposit',   amt: '+ETB 800',   color: 'text-green-400' },
            ].map((t) => (
              <div key={t.label} className="flex justify-between items-center py-1.5 border-b border-white/10 last:border-0">
                <span className="text-white/70 text-xs">{t.label}</span>
                <span className={`text-xs font-semibold ${t.color}`}>{t.amt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0F172A] mb-3">Everything You Need</h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              A complete set of banking features designed for learning and demonstration.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow duration-200">
                <div className={`w-12 h-12 ${f.color} rounded-xl flex items-center justify-center mb-4`}>
                  {f.icon}
                </div>
                <h3 className="font-semibold text-[#0F172A] mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo credentials */}
      <section className="py-16 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Try It Right Now</h2>
            <p className="text-slate-500 text-sm">Use these demo credentials to explore the simulator.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Customer */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-600" />
                </div>
                <span className="font-semibold text-slate-800">Customer Account</span>
              </div>
              {[
                { label: 'Email', value: 'abebe@example.com' },
                { label: 'Password', value: 'password123' },
              ].map((r) => (
                <div key={r.label} className="flex justify-between py-2 border-b border-slate-100 last:border-0">
                  <span className="text-xs text-slate-500">{r.label}</span>
                  <span className="text-xs font-mono font-semibold text-slate-700">{r.value}</span>
                </div>
              ))}
              <button
                onClick={() => navigate('/login')}
                className="mt-4 w-full py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                Sign In as Customer
              </button>
            </div>
            {/* Admin */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                </div>
                <span className="font-semibold text-slate-800">Admin Account</span>
              </div>
              {[
                { label: 'Email', value: 'admin@banksimulator.com' },
                { label: 'Password', value: 'admin123' },
              ].map((r) => (
                <div key={r.label} className="flex justify-between py-2 border-b border-slate-100 last:border-0">
                  <span className="text-xs text-slate-500">{r.label}</span>
                  <span className="text-xs font-mono font-semibold text-slate-700">{r.value}</span>
                </div>
              ))}
              <button
                onClick={() => navigate('/login')}
                className="mt-4 w-full py-2 bg-teal-50 hover:bg-teal-100 text-teal-600 text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                Sign In as Admin
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#142D4E]">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to Get Started?</h2>
          <p className="text-white/60 mb-8">Create your free demo account in under a minute.</p>
          <button
            onClick={() => navigate('/register')}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#14B8A6] hover:bg-[#0D9488] text-white font-semibold rounded-xl transition-colors cursor-pointer"
          >
            Create Free Account
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F172A] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#2563EB] rounded-lg flex items-center justify-center">
              <Landmark className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-white/60 text-sm">NileBridge Bank Simulator</span>
          </div>
          <p className="text-white/40 text-xs text-center">
            Academic project · Frontend only · No real transactions
          </p>
          <div className="flex items-center gap-1 text-xs text-white/40">
            <CheckCircle className="w-3.5 h-3.5 text-green-500" />
            All data stored locally
          </div>
        </div>
      </footer>
    </div>
  );
}
