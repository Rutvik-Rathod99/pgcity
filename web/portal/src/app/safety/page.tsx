'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppInput,
  AppStatusChip,
  PageHeader,
  notify,
} from '@pgcity/shared';
import { AlertTriangle, CheckCircle2, PhoneCall, ShieldAlert, ShieldCheck } from 'lucide-react';

export default function SafetySosPage() {
  const [locationLabel, setLocationLabel] = React.useState('Navrangpura / Ahmedabad University Zone');
  const [sending, setSending] = React.useState(false);
  const [lastSos, setLastSos] = React.useState<{
    id: string;
    createdAt: string;
    notifiedContact: string;
  } | null>(null);

  const triggerSos = async () => {
    setSending(true);
    try {
      const res = await fetch('/api/sos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locationLabel }),
      });
      const json = (await res.json()) as {
        data?: { id: string; createdAt: string; notifiedContact: string };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to dispatch SOS ping');
      setLastSos(json.data);
      notify.success('SOS Ping Logged', `Alert ${json.data.id} dispatched to ${json.data.notifiedContact}`);
    } catch (err) {
      notify.error('SOS Dispatch Error', err instanceof Error ? err.message : 'Try calling 112 immediately');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Safety & 24×7 Resident SOS Hub"
        subtitle="Instant emergency dispatch logged in PostgreSQL notifications + verified Ahmedabad student safety helplines"
        actions={<AppStatusChip label="24×7 Warden Desk Active" color="success" />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <AppCard tone="elevated" className="lg:col-span-7 p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-[var(--app-radius-control)] bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5]">
                Emergency One-Tap SOS Dispatch
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#B4C2B8]">
                Logs an audited SOS ticket into PGCity PostgreSQL and alerts your emergency contact & hostel warden.
              </p>
            </div>
          </div>

          <AppInput
            label="Current Locality / Building Landmark"
            value={locationLabel}
            onValueChange={setLocationLabel}
          />

          <AppButton
            color="danger"
            size="lg"
            className="w-full"
            isLoading={sending}
            startContent={<AlertTriangle className="w-5 h-5" />}
            onPress={triggerSos}
          >
            Trigger Emergency SOS Alert
          </AppButton>

          {lastSos && (
            <div className="p-3.5 rounded-[var(--app-radius-control)] bg-emerald-500/12 border border-emerald-500/30 text-xs space-y-1">
              <p className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                SOS Logged ({lastSos.id}) at {new Date(lastSos.createdAt).toLocaleTimeString('en-IN')}
              </p>
              <p>Guardian Contact Target: {lastSos.notifiedContact}</p>
            </div>
          )}
        </AppCard>

        <div className="lg:col-span-5 space-y-4">
          <AppCard className="p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5] flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[var(--theme-text)]" />
              Ahmedabad Verified Helplines
            </h3>
            <div className="space-y-2 text-xs">
              {[
                { label: 'National Emergency Response', num: '112' },
                { label: 'Women Helpline (Abhayam Gujarat)', num: '181' },
                { label: 'Ahmedabad Police Control', num: '100' },
                { label: 'Ambulance / EMRI 108', num: '108' },
                { label: 'PGCity 24×7 Night Warden Desk', num: '+91 79 4000 9112' },
              ].map((line) => (
                <a
                  key={line.label}
                  href={`tel:${line.num}`}
                  className="flex items-center justify-between p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] hover:border-[rgba(var(--theme-primary-rgb),0.45)] transition-colors"
                >
                  <span className="font-medium text-slate-700 dark:text-[#D5DDD8]">{line.label}</span>
                  <span className="font-extrabold text-[var(--theme-text)]">{line.num}</span>
                </a>
              ))}
            </div>
          </AppCard>

          <AppCard className="p-5 space-y-2">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Mandatory PGCity Property Standards
            </h3>
            <ul className="text-xs text-slate-600 dark:text-[#B4C2B8] space-y-1.5">
              <li>• Biometric / keycard entry + HD lobby & gate CCTV</li>
              <li>• Female floor segregation for Girls & Co-Living wings</li>
              <li>• Verified visitor register & parent escalation channel</li>
            </ul>
          </AppCard>
        </div>
      </div>
    </div>
  );
}
