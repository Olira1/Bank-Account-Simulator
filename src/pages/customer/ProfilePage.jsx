import { useState, useEffect } from 'react';
import { User, Mail, Phone, Lock, Save, Eye, EyeOff, CheckCircle } from 'lucide-react';
import CustomerLayout from '../../components/layout/CustomerLayout';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';
import { updateProfile, getFreshCustomer } from '../../services/accountService';
import { formatDate } from '../../utils/formatters';
import { showToast } from '../../components/common/Toast';

export default function ProfilePage() {
  const { currentUser, refreshCurrentUser } = useAuth();

  // ── Profile form ────────────────────────────────────────────────────────────
  const [profile, setProfile] = useState({
    fullName: currentUser?.fullName || '',
    email:    currentUser?.email    || '',
    phone:    currentUser?.phone    || '',
  });
  const [profileErrors, setProfileErrors] = useState({});
  const [profileLoading, setProfileLoading] = useState(false);

  // Keep form in sync when currentUser changes (e.g. after refreshCurrentUser)
  useEffect(() => {
    if (currentUser) {
      setProfile({
        fullName: currentUser.fullName,
        email:    currentUser.email,
        phone:    currentUser.phone,
      });
    }
  }, [currentUser]);

  // ── Password form ───────────────────────────────────────────────────────────
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [passErrors, setPassErrors] = useState({});
  const [passLoading, setPassLoading] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);

  // ── Handlers ────────────────────────────────────────────────────────────────
  function handleProfileChange(e) {
    setProfile((p) => ({ ...p, [e.target.name]: e.target.value }));
    setProfileErrors((p) => ({ ...p, [e.target.name]: '' }));
  }

  function validateProfile() {
    const errs = {};
    if (!profile.fullName.trim() || profile.fullName.trim().length < 2)
      errs.fullName = 'Name must be at least 2 characters.';
    if (!profile.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email))
      errs.email = 'Enter a valid email address.';
    if (!profile.phone.trim() || !/^\d{10}$/.test(profile.phone.trim()))
      errs.phone = 'Phone must be exactly 10 digits.';
    return errs;
  }

  async function handleProfileSave(e) {
    e.preventDefault();
    const errs = validateProfile();
    if (Object.keys(errs).length) { setProfileErrors(errs); return; }

    setProfileLoading(true);
    await new Promise((r) => setTimeout(r, 400));

    const result = updateProfile(currentUser.id, {
      fullName: profile.fullName.trim(),
      email:    profile.email.trim(),
      phone:    profile.phone.trim(),
    });
    setProfileLoading(false);

    if (!result.success) {
      setProfileErrors({ email: result.error });
      showToast(result.error, 'error');
      return;
    }
    refreshCurrentUser();
    showToast('Profile updated successfully!', 'success');
  }

  function handlePassChange(e) {
    setPasswords((p) => ({ ...p, [e.target.name]: e.target.value }));
    setPassErrors((p) => ({ ...p, [e.target.name]: '' }));
  }

  async function handlePasswordSave(e) {
    e.preventDefault();
    const errs = {};

    // Always check against the freshest stored password, not the stale React state
    const fresh = getFreshCustomer(currentUser.id);
    const storedPassword = fresh?.password || currentUser.password;

    if (passwords.current !== storedPassword)
      errs.current = 'Current password is incorrect.';
    if (!passwords.newPass || passwords.newPass.length < 6)
      errs.newPass = 'New password must be at least 6 characters.';
    if (passwords.newPass !== passwords.confirm)
      errs.confirm = 'Passwords do not match.';
    if (passwords.newPass === passwords.current && passwords.current)
      errs.newPass = 'New password must differ from the current one.';

    if (Object.keys(errs).length) { setPassErrors(errs); return; }

    setPassLoading(true);
    await new Promise((r) => setTimeout(r, 400));

    const result = updateProfile(currentUser.id, { password: passwords.newPass });
    setPassLoading(false);

    if (!result.success) {
      setPassErrors({ current: result.error });
      showToast(result.error, 'error');
      return;
    }
    refreshCurrentUser();
    setPasswords({ current: '', newPass: '', confirm: '' });
    showToast('Password changed successfully!', 'success');
  }

  return (
    <CustomerLayout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0F172A]">My Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your personal information</p>
      </div>

      <div className="max-w-2xl mx-auto flex flex-col gap-6">
        {/* Account summary banner */}
        <div className="bg-gradient-to-r from-[#142D4E] to-[#2563EB] rounded-2xl p-5 flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shrink-0 select-none">
            {currentUser?.fullName?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-white font-bold text-lg truncate">{currentUser?.fullName}</p>
            <p className="text-white/60 text-sm font-mono">{currentUser?.accountNumber}</p>
            <p className="text-white/40 text-xs mt-1">
              Member since {formatDate(currentUser?.createdAt)}
            </p>
          </div>
          <div className="ml-auto shrink-0">
            <span className="bg-green-400/20 text-green-300 border border-green-400/30 text-xs px-3 py-1 rounded-full font-medium capitalize">
              {currentUser?.status}
            </span>
          </div>
        </div>

        {/* Personal information form */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Personal Information</p>
              <p className="text-xs text-slate-500">Update your name, email, and phone number</p>
            </div>
          </div>

          <form onSubmit={handleProfileSave} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              name="fullName"
              type="text"
              value={profile.fullName}
              onChange={handleProfileChange}
              error={profileErrors.fullName}
              icon={<User className="w-4 h-4" />}
            />
            <Input
              label="Email Address"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleProfileChange}
              error={profileErrors.email}
              icon={<Mail className="w-4 h-4" />}
            />
            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              placeholder="10 digits, e.g. 0912345678"
              value={profile.phone}
              onChange={handleProfileChange}
              error={profileErrors.phone}
              icon={<Phone className="w-4 h-4" />}
            />

            {/* Read-only fields */}
            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-100">
              <div>
                <p className="text-xs text-slate-500 mb-1">Account Number</p>
                <p className="text-sm font-mono font-semibold text-slate-700">
                  {currentUser?.accountNumber}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">Member Since</p>
                <p className="text-sm font-semibold text-slate-700">
                  {formatDate(currentUser?.createdAt)}
                </p>
              </div>
            </div>

            <Button type="submit" loading={profileLoading} icon={<Save className="w-4 h-4" />}>
              Save Changes
            </Button>
          </form>
        </Card>

        {/* Change password form */}
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <Lock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Change Password</p>
              <p className="text-xs text-slate-500">Update your account password securely</p>
            </div>
          </div>

          <form onSubmit={handlePasswordSave} className="flex flex-col gap-4">
            {/* Current password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">Current Password</label>
              <div className="relative">
                <input
                  name="current"
                  type={showCurrent ? 'text' : 'password'}
                  placeholder="Enter your current password"
                  value={passwords.current}
                  onChange={handlePassChange}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 pr-11 text-sm
                    text-slate-800 placeholder:text-slate-400 outline-none transition-all
                    focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]
                    ${passErrors.current ? 'border-red-400' : 'border-slate-300'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passErrors.current && (
                <p className="text-xs text-red-500">{passErrors.current}</p>
              )}
            </div>

            {/* New password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-700">New Password</label>
              <div className="relative">
                <input
                  name="newPass"
                  type={showNew ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  value={passwords.newPass}
                  onChange={handlePassChange}
                  className={`w-full rounded-xl border bg-white px-4 py-2.5 pr-11 text-sm
                    text-slate-800 placeholder:text-slate-400 outline-none transition-all
                    focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB]
                    ${passErrors.newPass ? 'border-red-400' : 'border-slate-300'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowNew((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {passErrors.newPass && (
                <p className="text-xs text-red-500">{passErrors.newPass}</p>
              )}
            </div>

            <Input
              label="Confirm New Password"
              name="confirm"
              type="password"
              placeholder="Repeat your new password"
              value={passwords.confirm}
              onChange={handlePassChange}
              error={passErrors.confirm}
            />

            <Button
              type="submit"
              loading={passLoading}
              variant="secondary"
              icon={<CheckCircle className="w-4 h-4" />}
            >
              Update Password
            </Button>
          </form>
        </Card>
      </div>
    </CustomerLayout>
  );
}
