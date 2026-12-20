'use client';

import React from 'react';
import Link from 'next/link';
import {
  AppButton,
  AppCard,
  AppInput,
  AppSelect,
  AppStatusChip,
  ErrorState,
  LoadingState,
  PageHeader,
  SelectItem,
  notify,
  type UserModel,
} from '@pgcity/shared';
import { BadgeCheck, Save, SlidersHorizontal } from 'lucide-react';

export default function ProfilePage() {
  const [user, setUser] = React.useState<UserModel | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  const loadProfile = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/profile', { cache: 'no-store' });
      const json = (await res.json()) as { data?: UserModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load profile');
      setUser(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load profile');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user),
      });
      const json = (await res.json()) as { data?: UserModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Update failed');
      setUser(json.data);
      notify.success('Profile Updated', 'Saved permanently to PostgreSQL users table.');
    } catch (err) {
      notify.error('Save Error', err instanceof Error ? err.message : 'Check fields');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingState label="Loading your resident profile..." />;
  if (error || !user) return <ErrorState message={error || 'Profile unavailable'} onRetry={loadProfile} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resident Profile & Emergency Contacts"
        subtitle="Manage your student verification details and preferences used across enrollment forms"
        actions={
          <Link href="/settings">
            <AppButton
              variant="bordered"
              size="sm"
              startContent={<SlidersHorizontal className="w-4 h-4" />}
            >
              Appearance & Theme
            </AppButton>
          </Link>
        }
      />

      <AppCard className="p-6 max-w-4xl">
        <form noValidate onSubmit={handleSave} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--app-glass-border)]">
            <div className="min-w-0 max-w-full">
              <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5] break-words">{user.fullName}</h2>
              <p className="text-xs text-slate-500 dark:text-[#96A69B] break-words">
                {user.email} • Provider: {user.authProvider.toUpperCase()}
              </p>
            </div>
            <AppStatusChip
              label={user.isVerified ? 'KYC Verified Resident' : 'Verification Pending'}
              color="success"
              icon={<BadgeCheck className="w-3.5 h-3.5" />}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AppInput
              label="Full Name"
              value={user.fullName}
              onValueChange={(v) => setUser((p) => (p ? { ...p, fullName: v } : p))}
              isRequired
            />
            <AppInput
              label="Mobile Number"
              value={user.mobileNumber}
              onValueChange={(v) => setUser((p) => (p ? { ...p, mobileNumber: v } : p))}
              isRequired
            />
            <AppInput
              label="Email Address"
              type="email"
              value={user.email}
              onValueChange={(v) => setUser((p) => (p ? { ...p, email: v } : p))}
              isRequired
            />
            <AppInput
              label="College or Employer"
              value={user.occupation}
              onValueChange={(v) => setUser((p) => (p ? { ...p, occupation: v } : p))}
              isRequired
            />
            <AppSelect
              label="Preferred Sharing"
              selectedKeys={new Set([user.preferredSharing])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0];
                if (v) setUser((p) => (p ? { ...p, preferredSharing: String(v) } : p));
              }}
            >
              <SelectItem key="1 Sharing">1 Sharing (Private)</SelectItem>
              <SelectItem key="2 Sharing">2 Sharing</SelectItem>
              <SelectItem key="3 Sharing">3 Sharing</SelectItem>
            </AppSelect>
            <AppInput
              label="Emergency Guardian Contact"
              value={user.emergencyContact}
              onValueChange={(v) => setUser((p) => (p ? { ...p, emergencyContact: v } : p))}
            />
          </div>

          <div className="flex justify-end pt-2">
            <AppButton type="submit" color="primary" isLoading={saving} startContent={<Save className="w-4 h-4" />}>
              Save Profile Changes
            </AppButton>
          </div>
        </form>
      </AppCard>
    </div>
  );
}
