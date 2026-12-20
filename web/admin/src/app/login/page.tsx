'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  ADMIN_ROLE_OPTIONS,
  AppButton,
  AppInput,
  AuthScreenShell,
  LoadingState,
  getRoleLabel,
  notify,
  type AdminUserRole,
  type UserModel,
} from '@pgcity/shared';
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  MessageSquareMore,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';

const ADMIN_ROLE_ICONS: Record<AdminUserRole, React.ComponentType<{ className?: string }>> = {
  super_admin: ShieldCheck,
  ops_admin: Building2,
  warden_admin: MessageSquareMore,
};

const SAMPLE_ADMIN_ACCOUNTS: Array<{
  role: AdminUserRole;
  label: string;
  email: string;
  hint: string;
}> = [
  { role: 'super_admin', label: 'Super Admin', email: 'admin@pgcity.in', hint: 'Admin@123' },
  { role: 'ops_admin', label: 'City Ops', email: 'ops@pgcity.in', hint: 'Admin@123' },
  { role: 'warden_admin', label: 'Moderator', email: 'warden@pgcity.in', hint: 'Admin@123' },
];

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawNext = searchParams.get('next');
  const nextPath = rawNext && rawNext.startsWith('/') && !rawNext.startsWith('//') ? rawNext : '/';

  const [selectedRole, setSelectedRole] = React.useState<AdminUserRole | 'any'>('super_admin');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { data?: { user?: UserModel } } | null) => {
        if (!cancelled && json?.data?.user) {
          router.replace(nextPath);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [nextPath, router]);

  const activeRoleMeta =
    selectedRole === 'any'
      ? null
      : ADMIN_ROLE_OPTIONS.find((r) => r.id === selectedRole) ?? ADMIN_ROLE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid admin email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          expectedRole: selectedRole,
        }),
      });
      const json = (await res.json()) as { data?: { user: UserModel }; error?: string };
      if (!res.ok || !json.data?.user) {
        throw new Error(json.error || 'Admin login failed');
      }

      const user = json.data.user;
      notify.success('Admin Session Verified', `Signed in as ${user.fullName} (${getRoleLabel(user.role)})`);
      router.replace(nextPath);
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to authenticate';
      setError(msg);
      notify.error('Access Denied', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreenShell
      portal="admin"
      badgeText="ADMIN RBAC"
      heroEyebrow="Role-Restricted Operations Console"
      heroTitle="Governance, Property Audits & Enrollment Approvals."
      heroDescription="Authenticated access for PGCity Super Admins, City Ops Managers, and Trust Moderators. WebPortal student accounts are strictly isolated from admin APIs."
      highlights={[
        { label: 'Super Admin', value: 'Full Inventory CRUD & Delete Control' },
        { label: 'City Ops Manager', value: 'Audits, Lead Pipeline & Inquiries' },
        { label: 'Warden / Moderator', value: 'Official Staff Q&A & Trust Feed' },
        { label: 'Strict Separation', value: 'Dedicated pgcity_admin_session Cookie' },
      ]}
      footerNote="PGCity Admin Console (:4002) • PostgreSQL RBAC"
    >
      <div className="max-w-lg w-full mx-auto app-card app-glass-elevated p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5">
          <span
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: 'var(--theme-text)' }}
          >
            PGCity Admin Portal • Operator Login
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5]">
            Operator Sign In
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A1B0A9]">
            Select your assigned administrative role to enter the management console.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-0.5">
            {ADMIN_ROLE_OPTIONS.map((roleOpt) => {
              const Icon = ADMIN_ROLE_ICONS[roleOpt.id];
              const active = selectedRole === roleOpt.id;
              return (
                <AppButton
                  key={roleOpt.id}
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => {
                    setSelectedRole(roleOpt.id);
                    setError(null);
                  }}
                  aria-pressed={active}
                  className={`whitespace-nowrap shrink-0 px-2.5 py-2 rounded-[var(--app-radius-control)] border text-left transition-all cursor-pointer flex items-center gap-1.5 ${
                    active
                      ? 'theme-soft-badge shadow-2xs font-bold'
                      : 'app-glass-control border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[11px]">{roleOpt.shortLabel}</span>
                </AppButton>
              );
            })}
            <AppButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={() => {
                setSelectedRole('any');
                setError(null);
              }}
              aria-pressed={selectedRole === 'any'}
              className={`whitespace-nowrap shrink-0 px-2.5 py-2 rounded-[var(--app-radius-control)] border text-center transition-all cursor-pointer text-[11px] ${
                selectedRole === 'any'
                  ? 'theme-soft-badge shadow-2xs font-bold'
                  : 'app-glass-control border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
              }`}
            >
              Any Admin
            </AppButton>
          </div>

          {activeRoleMeta && (
            <div className="app-glass-well rounded-[var(--app-radius-control)] px-3 py-2 text-[11px] text-slate-600 dark:text-[#B4C2B8] space-y-1">
              <div>
                <strong className="text-slate-900 dark:text-[#F4F7F5]">{activeRoleMeta.label}:</strong>{' '}
                {activeRoleMeta.tagline}
              </div>
              <div className="flex items-center gap-1.5 pt-0.5 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {activeRoleMeta.permissions.map((perm) => (
                  <span
                    key={perm}
                    className="whitespace-nowrap shrink-0 px-2 py-0.5 rounded-full bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] text-[10px] font-medium"
                  >
                    {perm}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 rounded-[var(--app-radius-control)] border border-rose-500/40 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300 font-medium"
          >
            {error}
          </div>
        )}

        <form noValidate onSubmit={handleSubmit} className="space-y-4">
          <AppInput
            type="email"
            label="Official Admin Email"
            placeholder="admin@pgcity.in"
            value={email}
            onValueChange={setEmail}
            autoComplete="email"
            isRequired
            startContent={<Mail className="w-4 h-4 text-slate-400" />}
          />

          <AppInput
            type={showPassword ? 'text' : 'password'}
            label="Password"
            placeholder="Enter admin password"
            value={password}
            onValueChange={setPassword}
            autoComplete="current-password"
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

          <AppButton
            type="submit"
            color="primary"
            size="lg"
            isLoading={submitting}
            className="w-full"
            endContent={<ArrowRight className="w-4 h-4" />}
          >
            Enter Admin Console
          </AppButton>
        </form>

        {/* Quick Demo Credential Fillers */}
        <div className="pt-2 border-t border-[var(--glass-hairline)] space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-[#96A69B]">
            <KeyRound className="w-3.5 h-3.5 text-[var(--theme-text)]" />
            Quick-Fill PostgreSQL Admin Roles (Password: Admin@123)
          </div>
          <div className="flex items-center gap-1.5 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SAMPLE_ADMIN_ACCOUNTS.map((sample) => (
              <AppButton
                key={sample.email}
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => {
                  setSelectedRole(sample.role);
                  setEmail(sample.email);
                  setPassword(sample.hint);
                  setError(null);
                }}
                className="whitespace-nowrap shrink-0 app-glass-control px-2.5 py-1 rounded-full border border-[var(--app-glass-border)] text-[11px] font-medium text-slate-700 dark:text-[#D5DDD8] hover:border-[var(--theme-solid-bg)] cursor-pointer"
              >
                {sample.label} ({sample.email})
              </AppButton>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[var(--glass-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-600 dark:text-[#A1B0A9]">Need an operator seat?</span>
          <Link
            href="/signup"
            className="inline-flex items-center gap-1.5 font-bold hover:underline"
            style={{ color: 'var(--theme-text)' }}
          >
            <UserPlus className="w-3.5 h-3.5" />
            Onboard Admin / Staff
          </Link>
        </div>
      </div>
    </AuthScreenShell>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoadingState label="Preparing Admin authentication..." />}>
      <AdminLoginContent />
    </Suspense>
  );
}
