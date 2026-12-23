import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Landmark, Eye, EyeOff, UserPlus, AlertCircle, CheckCircle } from 'lucide-react';
import { registerCustomer } from '../../services/accountService';
import { validateRegistration } from '../../utils/validators';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setFieldErrors((p) => ({ ...p, [e.target.name]: '' }));
    setError('');
  }

  function validate() {
    const errs = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) errs.fullName = 'Full name must be at least 2 characters.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.trim())) errs.phone = 'Phone must be exactly 10 digits.';
    if (!form.password || form.password.length < 6) errs.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setFieldErrors(errs); return; }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const result = registerCustomer({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      password: form.password,
    });
    setLoading(false);

    if (!result.success) { setError(result.error); return; }
    setSuccess(true);
    setTimeout(() => navigate('/login'), 2000);
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#142D4E] via-[#1e3f6e] to-[#2563EB] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md text-center">
          <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-[#0F172A] mb-2">Account Created!</h2>
          <p className="text-slate-500 text-sm">Redirecting you to login…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#142D4E] via-[#1e3f6e] to-[#2563EB] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-64 h-64 bg-[#14B8A6]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          {/* Logo */}
          <div className="flex flex-col items-center mb-7">
            <div className="w-14 h-14 bg-[#142D4E] rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Landmark className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-[#0F172A]">Create Account</h1>
            <p className="text-slate-500 text-sm mt-1">Join NileBridge Bank Simulator</p>
          </div>

          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-xl p-3.5 mb-5">
              <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              name="fullName"
              type="text"
              placeholder="Abebe Girma"
              value={form.fullName}
              onChange={handleChange}
              error={fieldErrors.fullName}
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              placeholder="abebe@example.com"
              value={form.email}
              onChange={handleChange}
              error={fieldErrors.email}
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="0912345678"
              value={form.phone}
              onChange={handleChange}
              error={fieldErrors.phone}
              hint="10 digits, e.g. 0912345678"
            />

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">Password</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 pr-11 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] ${fieldErrors.password ? 'border-red-400' : 'border-slate-300'}`}
                />
                <button type="button" onClick={() => setShowPass((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.password && <p className="text-xs text-red-500">{fieldErrors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">Confirm Password</label>
              <div className="relative">
                <input
                  name="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Repeat your password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 pr-11 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] ${fieldErrors.confirmPassword ? 'border-red-400' : 'border-slate-300'}`}
                />
                <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer">
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {fieldErrors.confirmPassword && <p className="text-xs text-red-500">{fieldErrors.confirmPassword}</p>}
            </div>

            <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
              <UserPlus className="w-4 h-4" />
              Create Account
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-[#2563EB] hover:underline">Sign in</Link>
            </p>
          </div>
        </div>

        <p className="text-center text-white/40 text-xs mt-6">
          <Link to="/" className="hover:text-white/70 transition-colors">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
