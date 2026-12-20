'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AppButton,
  AppInput,
  AppSelect,
  AuthScreenShell,
  PORTAL_ROLE_OPTIONS,
  SelectItem,
  getRoleLabel,
  notify,
  type PortalUserRole,
  type UserModel,
} from '@pgcity/shared';
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  LogIn,
  Mail,
  Phone,
  User,
} from 'lucide-react';

const ROLE_ICONS: Record<PortalUserRole, React.ComponentType<{ className?: string }>> = {
  student: GraduationCap,
  professional: Briefcase,
  pg_owner: Building2,
};

export default function PortalSignupPage() {
  const router = useRouter();
  const [role, setRole] = React.useState<PortalUserRole>('student');
  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [occupation, setOccupation] = React.useState('');
  const [gender, setGender] = React.useState<'male' | 'female' | 'other'>('male');
  const [age, setAge] = React.useState('21');
  const [currentCity, setCurrentCity] = React.useState('Ahmedabad');
  const [preferredSharing, setPreferredSharing] = React.useState('2 Sharing');
  const [emergencyContact, setEmergencyContact] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const selectedRoleMeta =
    PORTAL_ROLE_OPTIONS.find((item) => item.id === role) ?? PORTAL_ROLE_OPTIONS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match. Please re-enter carefully.');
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
          gender,
          age: Number(age) || 21,
          currentCity,
          preferredSharing,
          emergencyContact,
        }),
      });
      const json = (await res.json()) as { data?: { user: UserModel }; error?: string };
      if (!res.ok || !json.data?.user) {
        throw new Error(json.error || 'Could not create account');
      }

      notify.success(
        'Account Created in PostgreSQL!',
        `Welcome ${json.data.user.fullName} (${getRoleLabel(json.data.user.role)}).`
      );
      router.replace('/');
      router.refresh();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Signup failed';
      setError(msg);
      notify.error('Registration Error', msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreenShell
      portal="portal"
      badgeText="ROLE SIGN UP"
      heroEyebrow="Create Your PGCity Role Profile"
      heroTitle="Tailored Tools for Students, Working Pros & PG Owners."
      heroDescription="Pick your account role once to unlock personalized roommate matching, tiffin meal RSVPs, digital enrollment tracking, and warden communications."
      highlights={[
        { label: 'Student Role', value: 'University Hubs, Mess RSVP & Parent Share' },
        { label: 'Working Pro Role', value: 'Co-Living Studios & Rent Invoices' },
        { label: 'PG Owner Role', value: 'Property Previews & Q&A Staff Badges' },
        { label: 'Password Protection', value: 'Salted Scrypt Hash in PostgreSQL' },
      ]}
      footerNote="Instant PostgreSQL Profile Provisioning"
    >
      <div className="max-w-xl w-full mx-auto app-card app-glass-elevated p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <span
            className="text-[11px] font-bold uppercase tracking-widest"
            style={{ color: 'var(--theme-text)' }}
          >
            PGCity WebPortal • Register
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5]">
            Create Role-Based Account
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A1B0A9]">
            Select how you use PGCity below. Your role is saved securely in PostgreSQL.
          </p>
        </div>

        {/* Role Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PORTAL_ROLE_OPTIONS.map((opt) => {
            const Icon = ROLE_ICONS[opt.id];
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
              placeholder="e.g. Ananya Joshi"
              value={fullName}
              onValueChange={setFullName}
              isRequired
              startContent={<User className="w-4 h-4 text-slate-400" />}
            />
            <AppInput
              type="email"
              label="Email Address"
              placeholder="you@domain.com"
              value={email}
              onValueChange={setEmail}
              isRequired
              startContent={<Mail className="w-4 h-4 text-slate-400" />}
            />
            <AppInput
              label="Mobile Number"
              placeholder="+91 98250 XXXXX"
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
            <AppSelect
              label="Gender"
              selectedKeys={new Set([gender])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0] as 'male' | 'female' | 'other' | undefined;
                if (v) setGender(v);
              }}
            >
              <SelectItem key="male">Male</SelectItem>
              <SelectItem key="female">Female</SelectItem>
              <SelectItem key="other">Other</SelectItem>
            </AppSelect>
            <div className="grid grid-cols-2 gap-2">
              <AppInput
                type="number"
                label="Age"
                value={age}
                onValueChange={setAge}
                isRequired
              />
              <AppInput
                label="City"
                value={currentCity}
                onValueChange={setCurrentCity}
                isRequired
              />
            </div>
            <AppSelect
              label="Preferred Room Sharing"
              selectedKeys={new Set([preferredSharing])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0];
                if (v) setPreferredSharing(String(v));
              }}
            >
              <SelectItem key="Single Suite">Single Suite</SelectItem>
              <SelectItem key="2 Sharing">2 Sharing</SelectItem>
              <SelectItem key="3 Sharing">3 Sharing</SelectItem>
            </AppSelect>
            <AppInput
              label="Emergency Contact (Optional)"
              placeholder="+91 98XXX XXXXX"
              value={emergencyContact}
              onValueChange={setEmergencyContact}
            />
            <AppInput
              type={showPassword ? 'text' : 'password'}
              label="Password (min 8 chars)"
              placeholder="Strong password"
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
            Register as {selectedRoleMeta.shortLabel} & Enter Portal
          </AppButton>
        </form>

        <div className="pt-2 border-t border-[var(--glass-hairline)] flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-600 dark:text-[#A1B0A9]">Already registered on WebPortal?</span>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 font-bold hover:underline"
            style={{ color: 'var(--theme-text)' }}
          >
            <LogIn className="w-3.5 h-3.5" />
            Sign In Instead
          </Link>
        </div>
      </div>
    </AuthScreenShell>
  );
}
