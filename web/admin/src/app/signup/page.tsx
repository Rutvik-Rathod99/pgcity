'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ADMIN_ROLE_OPTIONS,
  AppButton,
  AppInput,
  AuthScreenShell,
  getRoleLabel,
  notify,
  type AdminUserRole,
  type UserModel,
} from '@pgcity/shared';
import {
  ArrowRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  MessageSquareMore,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';

const ADMIN_ROLE_ICONS: Record<AdminUserRole, React.ComponentType<{ className?: string }>> = {
  super_admin: ShieldCheck,
  ops_admin: Building2,
  warden_admin: MessageSquareMore,
};

export default function AdminSignupPage() {
  const router = useRouter();
  const [role, setRole] = React.useState<AdminUserRole>('ops_admin');
  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [occupation, setOccupation] = React.useState('');
  const [currentCity, setCurrentCity] = React.useState('Ahmedabad');
  const [inviteCode, setInviteCode] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const selectedRoleMeta =
    ADMIN_ROLE_OPTIONS.find((item) => item.id === role) ?? ADMIN_ROLE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Admin password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          mobileNumber,
          password,
          role,
          occupation,
          currentCity,
          inviteCode,
        }),
      });
      const json = (await res.json()) as { data?: { user: UserModel }; error?: string };
      if (!res.ok || !json.data?.user) {
        throw new Error(json.error || 'Admin registration failed');
      }

      notify.success(
        'Operator Account Provisioned',
        `${json.data.user.fullName} registered as ${getRoleLabel(json.data.user.role)}.`
      );
      router.replace('/');
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Admin signup failed';
      setError(msg);
      notify.error('Provisioning Blocked', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreenShell
      portal="admin"
      badgeText="STAFF ONBOARDING"
      heroEyebrow="Authorized Admin & Staff Registration"
      heroTitle="Provision Role-Scoped Console Credentials."
      heroDescription="Assign Super Admin, City Ops Manager, or Warden Moderator capabilities backed by PostgreSQL RBAC and an organization access key."
      highlights={[
        { label: 'Access Control Gate', value: 'Verified Workspace Code Required' },
        { label: 'Scoped Permissions', value: 'Least-Privilege Role Enforcement' },
        { label: 'PostgreSQL Storage', value: 'Salted Scrypt Hash + Audit Trail' },
        { label: 'Zero Cross-Contamination', value: 'Separate Admin Session Cookie' },
      ]}
      footerNote="PGCity Operations Provisioning (:4002)"
    >
      <div className="max-w-xl w-full mx-auto app-card app-glass-elevated p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <span
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: 'var(--theme-text)' }}
          >
            PGCity Admin Console • Register Operator
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5]">
            Provision Admin Account
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A1B0A9]">
            Select the administrative role and enter the workspace authorization code.
          </p>
        </div>

        {/* Role Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {ADMIN_ROLE_OPTIONS.map((opt) => {
            const Icon = ADMIN_ROLE_ICONS[opt.id];
            const active = role === opt.id;
            return (
              <AppButton
                key={opt.id}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setRole(opt.id)}
                aria-pressed={active}
                className={`block w-full p-3 rounded-[var(--app-radius-control)] border text-left transition-all cursor-pointer space-y-1.5 ${
                  active
                    ? 'border-[var(--theme-solid-bg)] bg-[var(--theme-soft-bg)] shadow-xs'
                    : 'app-glass-control border-[var(--app-glass-border)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Icon className="w-4 h-4 text-[var(--theme-text)] shrink-0" />
                  {active && <Check className="w-3.5 h-3.5 text-[var(--theme-text)] shrink-0" />}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-[#F4F7F5]">
                  {opt.shortLabel}
                </div>
                <p className="text-[10px] leading-snug text-slate-500 dark:text-[#A1B0A9] line-clamp-2">
                  {opt.tagline}
                </p>
              </AppButton>
            );
          })}
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-[var(--app-radius-control)] border border-rose-500/40 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300 font-medium"
          >
            {error}
          </div>
        )}

        <form noValidate onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <AppInput
              label="Full Name"
              placeholder="e.g. Siddharth Desai"
              value={fullName}
              onValueChange={setFullName}
              isRequired
              startContent={<User className="w-4 h-4 text-slate-400" />}
            />
            <AppInput
              type="email"
              label="Official Email"
              placeholder="name@pgcity.in"
              value={email}
              onValueChange={setEmail}
              isRequired
              startContent={<Mail className="w-4 h-4 text-slate-400" />}
            />
            <AppInput
              label="Contact Phone"
              placeholder="+91 99000 XXXXX"
              value={mobileNumber}
              onValueChange={setMobileNumber}
              isRequired
              startContent={<Phone className="w-4 h-4 text-slate-400" />}
            />
            <AppInput
              label={selectedRoleMeta.occupationLabel}
              placeholder={selectedRoleMeta.occupationPlaceholder}
              value={occupation}
              onValueChange={setOccupation}
              isRequired
            />
            <AppInput
              label="Assigned City Hub"
              value={currentCity}
              onValueChange={setCurrentCity}
              isRequired
            />
            <AppInput
              label="Workspace Access Code"
              placeholder="Enter organization code"
              description="Local dev authorization code: PGCITY-OPS-2026"
              value={inviteCode}
              onValueChange={setInviteCode}
              isRequired
              startContent={<KeyRound className="w-4 h-4 text-slate-400" />}
            />
            <AppInput
              type={showPassword ? 'text' : 'password'}
              label="Password (min 8 chars)"
              placeholder="Strong operator password"
              value={password}
              onValueChange={setPassword}
              isRequired
              startContent={<Lock className="w-4 h-4 text-slate-400" />}
              endContent={
                <AppButton
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </AppButton>
              }
            />
            <AppInput
              type={showPassword ? 'text' : 'password'}
              label="Confirm Password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onValueChange={setConfirmPassword}
              isRequired
              startContent={<Lock className="w-4 h-4 text-slate-400" />}
            />
          </div>

          <AppButton
            type="submit"
            color="primary"
            size="lg"
            isLoading={submitting}
            className="w-full"
            endContent={<ArrowRight className="w-4 h-4" />}
          >
            Register as {selectedRoleMeta.shortLabel}
          </AppButton>
        </form>

        <div className="pt-2 border-t border-[var(--glass-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-600 dark:text-[#A1B0A9]">Already hold an Admin account?</span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 font-bold hover:underline"
            style={{ color: 'var(--theme-text)' }}
          >
            <LogIn className="w-3.5 h-3.5" />
            Admin Sign In
          </Link>
        </div>
      </div>
    </AuthScreenShell>
  );
}
