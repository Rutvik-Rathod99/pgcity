'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  AppButton,
  AppCard,
  AppCardBody,
  AppDatePicker,
  AppInput,
  AppModal,
  AppSelect,
  AppStatusChip,
  AppTextarea,
  ErrorState,
  LoadingState,
  PageHeader,
  SelectItem,
  formatInr,
  getAvailabilityMeta,
  getPgTypeLabel,
  notify,
  type PGModel,
} from '@pgcity/shared';
import {
  BadgeCheck,
  Calculator,
  Camera,
  CheckCircle2,
  Compass,
  Copy,
  Eye,
  FileCheck2,
  GitCompareArrows,
  Heart,
  LockOpen,
  MapPin,
  MessageSquare,
  Phone,
  PlayCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Utensils,
  Zap,
} from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

interface DetailedPG extends PGModel {
  isLiked: boolean;
  isContactUnlocked: boolean;
}

export default function PGDetailPage() {
  const params = useParams<{ id: string }>();
  const pgId = params.id;
  const { isComparing, toggleCompare } = useCompare();

  const [pg, setPg] = React.useState<DetailedPG | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [activePhotoIndex, setActivePhotoIndex] = React.useState(0);
  const [activeSceneIndex, setActiveSceneIndex] = React.useState(0);

  // Modals
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [adModalOpen, setAdModalOpen] = React.useState(false);
  const [adSecondsLeft, setAdSecondsLeft] = React.useState(4);
  const [unlocking, setUnlocking] = React.useState(false);

  const [calcOpen, setCalcOpen] = React.useState(false);
  const [calcSharing, setCalcSharing] = React.useState<'single' | 'double' | 'triple'>('double');
  const [calcAc, setCalcAc] = React.useState(true);
  const [calcUnits, setCalcUnits] = React.useState('90');

  const [brochureOpen, setBrochureOpen] = React.useState(false);
  const [enrollOpen, setEnrollOpen] = React.useState(false);
  const [submittingEnroll, setSubmittingEnroll] = React.useState(false);
  const [enrollSuccessId, setEnrollSuccessId] = React.useState<string | null>(null);

  // Enrollment form state
  const [applicantName, setApplicantName] = React.useState('Yuvraj Mehta');
  const [applicantPhone, setApplicantPhone] = React.useState('+91 98980 12345');
  const [applicantEmail, setApplicantEmail] = React.useState('yuvraj.mehta@ahduni.edu.in');
  const [occupation, setOccupation] = React.useState('B.Tech CSE, Ahmedabad University');
  const [moveInDate, setMoveInDate] = React.useState('2026-07-01');
  const [sharingType, setSharingType] = React.useState('2 Sharing (AC)');
  const [enrollMessage, setEnrollMessage] = React.useState('');

  const loadPG = React.useCallback(
    async (trackView: boolean) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/pgs/${pgId}${trackView ? '?trackView=1' : ''}`, {
          cache: 'no-store',
        });
        const json = (await res.json()) as { data?: DetailedPG; error?: string };
        if (!res.ok || !json.data) {
          throw new Error(json.error || 'Property not found');
        }
        setPg(json.data);
        setSharingType(json.data.sharingType);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unable to load property details');
      } finally {
        setLoading(false);
      }
    },
    [pgId]
  );

  React.useEffect(() => {
    loadPG(true);
  }, [loadPG]);

  // Rewarded ad countdown timer
  React.useEffect(() => {
    if (!adModalOpen) return;
    if (adSecondsLeft <= 0) return;
    const t = setTimeout(() => setAdSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [adModalOpen, adSecondsLeft]);

  const handleToggleLike = async () => {
    if (!pg) return;
    try {
      const res = await fetch(`/api/pgs/${pg.id}/like`, { method: 'POST' });
      const json = (await res.json()) as { data?: { liked: boolean; likesCount: number }; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to update favorite');
      setPg((prev) =>
        prev ? { ...prev, isLiked: json.data!.liked, likesCount: json.data!.likesCount } : prev
      );
      notify.success(json.data.liked ? 'Added to Saved Stays' : 'Removed from Saved');
    } catch (err) {
      notify.error('Like Failed', err instanceof Error ? err.message : 'Try again');
    }
  };

  const handleCompleteUnlock = async () => {
    if (!pg) return;
    setUnlocking(true);
    try {
      const res = await fetch(`/api/pgs/${pg.id}/unlock`, { method: 'POST' });
      const json = (await res.json()) as {
        data?: { unlocked: boolean; contactNumber: string; contactUnlocksCount: number };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to unlock');
      setPg((prev) =>
        prev
          ? {
              ...prev,
              isContactUnlocked: true,
              contactNumber: json.data!.contactNumber,
              contactUnlocksCount: json.data!.contactUnlocksCount,
            }
          : prev
      );
      setAdModalOpen(false);
      notify.success('Warden Contact Unlocked', `Verified number: ${json.data.contactNumber}`);
    } catch (err) {
      notify.error('Unlock Error', err instanceof Error ? err.message : 'Try again');
    } finally {
      setUnlocking(false);
    }
  };

  const handleSubmitEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pg) return;
    if (
      !applicantName.trim() ||
      !applicantPhone.trim() ||
      !applicantEmail.trim() ||
      !occupation.trim() ||
      !moveInDate.trim() ||
      !sharingType.trim()
    ) {
      notify.error('Incomplete Form', 'Please fill out all mandatory enrollment fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(applicantEmail.trim())) {
      notify.error('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setSubmittingEnroll(true);
    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pgId: pg.id,
          applicantName,
          applicantPhone,
          applicantEmail,
          occupation,
          moveInDate,
          sharingType,
          message: enrollMessage,
        }),
      });
      const json = (await res.json()) as { data?: { id: string }; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Enrollment validation failed');
      setEnrollSuccessId(json.data.id);
      setPg((prev) => (prev ? { ...prev, enrollmentsCount: prev.enrollmentsCount + 1 } : prev));
      notify.success('Enrollment Submitted', `Reference ${json.data.id} synced to Admin Console.`);
    } catch (err) {
      notify.error('Enrollment Error', err instanceof Error ? err.message : 'Check form inputs');
    } finally {
      setSubmittingEnroll(false);
    }
  };

  if (loading) return <LoadingState label="Loading 15-section PG Web Page..." />;
  if (error || !pg) return <ErrorState message={error || 'PG not found'} onRetry={() => loadPG(false)} />;

  const avail = getAvailabilityMeta(pg.availability);
  const currentPhoto = pg.photos[activePhotoIndex] || pg.photos[0];
  const scenes = pg.virtualTourScenes;
  const activeScene = scenes[activeSceneIndex];

  // Calculator math
  const sharingMultiplier = calcSharing === 'single' ? 1.35 : calcSharing === 'triple' ? 0.85 : 1;
  const adjustedRent = Math.round(pg.monthlyRent * sharingMultiplier) + (calcAc ? 1200 : 0);
  const estElectricity = Math.max(0, Number(calcUnits || 0) - 50) * 8;
  const moveInTotal = adjustedRent + pg.securityDeposit + estElectricity;

  const brochureText = [
    `*${pg.name}* (${getPgTypeLabel(pg.type)}) — Verified by PGCity`,
    `Locality: ${pg.address}, ${pg.locality}, ${pg.city}`,
    `Rent: ${formatInr(pg.monthlyRent)}/mo | Deposit: ${formatInr(pg.securityDeposit)}`,
    `Sharing: ${pg.sharingType} | Min Stay: ${pg.minimumStay}`,
    `Food: ${pg.foodOption}`,
    `Electricity: ${pg.electricityOption}`,
    `Amenities: ${pg.amenities.join(', ')}`,
    `Warden Contact: ${pg.isContactUnlocked ? pg.contactNumber : 'Verified inside PGCity WebPortal'}`,
  ].join('\n');

  return (
    <div className="space-y-6">
      <PageHeader
        title={pg.name}
        subtitle={`${pg.address}, ${pg.locality} • ${pg.distanceKm.toFixed(1)} km from hub`}
        breadcrumbs={
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#96A69B]">
            <Link href="/" className="hover:text-[var(--theme-text)]">
              Explore
            </Link>
            <span>/</span>
            <span>{pg.locality}</span>
            <span>/</span>
            <span className="font-semibold text-[var(--theme-text)]">{pg.name}</span>
          </div>
        }
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <AppButton
              size="sm"
              variant={pg.isLiked ? 'flat' : 'bordered'}
              color={pg.isLiked ? 'danger' : 'default'}
              startContent={<Heart className={`w-4 h-4 ${pg.isLiked ? 'fill-current' : ''}`} />}
              onPress={handleToggleLike}
            >
              {pg.isLiked ? 'Saved' : 'Save'} ({pg.likesCount})
            </AppButton>
            <AppButton
              size="sm"
              variant={isComparing(pg.id) ? 'flat' : 'bordered'}
              color={isComparing(pg.id) ? 'primary' : 'default'}
              startContent={<GitCompareArrows className="w-4 h-4" />}
              onPress={() => toggleCompare(pg)}
            >
              {isComparing(pg.id) ? 'In Compare' : 'Compare'}
            </AppButton>
            <AppButton
              size="sm"
              variant="bordered"
              startContent={<Share2 className="w-4 h-4" />}
              onPress={() => setBrochureOpen(true)}
            >
              Parent Share
            </AppButton>
          </div>
        }
      />

      {/* Section 1-3: Gallery Hero + Telemetry Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          <AppCard className="overflow-hidden">
            <div className="relative h-72 sm:h-96 bg-slate-900">
              <img src={currentPhoto} alt={pg.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

              <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                {pg.isVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/95 px-3 py-1 text-xs font-bold text-white shadow">
                    <BadgeCheck className="w-4 h-4" />
                    Physical Warden Verified
                  </span>
                )}
                <AppStatusChip label={avail.label} color={avail.color} />
                <span className="rounded-full bg-black/55 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {getPgTypeLabel(pg.type)}
                </span>
              </div>

              <AppButton
                type="button"
                variant="unstyled"
                size="unstyled"
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 hover:bg-black/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md"
              >
                <Camera className="w-3.5 h-3.5" />
                View All {pg.photos.length} Photos
              </AppButton>
            </div>

            {pg.photos.length > 1 && (
              <div className="p-3 flex gap-2 overflow-x-auto">
                {pg.photos.map((photo, idx) => (
                  <AppButton
                    key={photo + idx}
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`w-24 h-16 shrink-0 rounded-[var(--app-radius-control)] overflow-hidden border-2 transition-all ${
                      activePhotoIndex === idx
                        ? 'border-[var(--theme-solid-bg)] scale-[1.02]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={photo} alt="" className="w-full h-full object-cover" />
                  </AppButton>
                ))}
              </div>
            )}
          </AppCard>

          {/* Overview & Story */}
          <AppCard className="p-5 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5]">
                Verified Residence Overview
              </h2>
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[#96A69B]">
                <span className="inline-flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" /> {pg.viewsCount} views
                </span>
                <span>•</span>
                <span>{pg.enrollmentsCount} applications</span>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-[#B4C2B8] leading-relaxed">
              {pg.description}
            </p>
          </AppCard>

          {/* 360 Virtual Room Scene Tour */}
          {scenes.length > 0 && (
            <AppCard className="p-5 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5] flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[var(--theme-text)]" />
                    360° Interactive Room Walkthrough
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                    Switch room scenes to inspect ventilation, desks, and shared lounges
                  </p>
                </div>
                <span className="whitespace-nowrap shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full theme-soft-badge border">
                  {activeScene?.roomType}
                </span>
              </div>

              <div className="flex items-center gap-2 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {scenes.map((scene, idx) => (
                  <AppButton
                    key={scene.id}
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-[var(--app-radius-control)] text-xs font-semibold border transition-colors ${
                      activeSceneIndex === idx
                        ? 'theme-soft-badge'
                        : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
                    }`}
                  >
                    {scene.title}
                  </AppButton>
                ))}
              </div>

              {activeScene && (
                <div className="relative h-64 rounded-[var(--app-radius-control)] overflow-hidden border border-[var(--app-glass-border)]">
                  <img
                    src={activeScene.imageUrl}
                    alt={activeScene.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                    <p className="font-bold text-sm">{activeScene.title}</p>
                    <p className="text-xs text-white/85">{activeScene.description}</p>
                  </div>
                </div>
              )}
            </AppCard>
          )}

          {/* Video Tour, Amenities & House Rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AppCard className="p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                Included Amenities
              </h3>
              <div className="flex flex-wrap gap-2">
                {pg.amenities.map((am) => (
                  <span
                    key={am}
                    className="inline-flex items-center gap-1 rounded-full theme-soft-badge border px-3 py-1 text-xs font-semibold"
                  >
                    <Sparkles className="w-3 h-3" />
                    {am}
                  </span>
                ))}
              </div>
              <div className="pt-2 border-t border-[var(--app-glass-border)] space-y-1.5 text-xs text-slate-600 dark:text-[#B4C2B8]">
                <p className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[var(--theme-text)] shrink-0" />
                  <span>
                    <strong>Meals:</strong> {pg.foodOption}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[var(--theme-text)] shrink-0" />
                  <span>
                    <strong>Electricity:</strong> {pg.electricityOption}
                  </span>
                </p>
              </div>
            </AppCard>

            <AppCard className="p-5 space-y-3">
              <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                House Rules & Landmarks
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-[#B4C2B8]">
                {pg.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2 border-t border-[var(--app-glass-border)] space-y-1">
                {pg.nearbyLandmarks.map((lm) => (
                  <div key={lm.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-slate-700 dark:text-[#D5DDD8]">
                      <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)]" />
                      {lm.name}
                    </span>
                    <span className="font-semibold text-[var(--theme-text)]">{lm.distance}</span>
                  </div>
                ))}
              </div>
            </AppCard>
          </div>

          {/* Walkthrough Video Strip */}
          <AppCard className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)]">
                Unedited Inspection Reel
              </p>
              <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                {pg.youtubeVideoTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                Verified video ID: {pg.youtubeVideoId}
              </p>
            </div>
            <a
              href={`https://www.youtube.com/watch?v=${pg.youtubeVideoId}`}
              target="_blank"
              rel="noreferrer"
            >
              <AppButton variant="bordered" startContent={<PlayCircle className="w-4 h-4" />}>
                Watch Property Tour
              </AppButton>
            </a>
          </AppCard>
        </div>

        {/* Sticky Right Action & Conversion Panel */}
        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-20">
          <AppCard tone="elevated">
            <AppCardBody className="p-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-slate-500 dark:text-[#96A69B]">Monthly Tariff</p>
                  <p className="text-3xl font-extrabold text-slate-900 dark:text-[#F4F7F5]">
                    {formatInr(pg.monthlyRent)}
                    <span className="text-sm font-medium text-slate-500">/mo</span>
                  </p>
                </div>
                <AppStatusChip label={avail.label} color={avail.color} />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  <p className="text-slate-500 dark:text-[#96A69B]">Refundable Deposit</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {formatInr(pg.securityDeposit)}
                  </p>
                </div>
                <div className="p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  <p className="text-slate-500 dark:text-[#96A69B]">Sharing Options</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5 truncate">
                    {pg.sharingType}
                  </p>
                </div>
                <div className="p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  <p className="text-slate-500 dark:text-[#96A69B]">Minimum Stay</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{pg.minimumStay}</p>
                </div>
                <div className="p-2.5 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  <p className="text-slate-500 dark:text-[#96A69B]">Contact Unlocks</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {pg.contactUnlocksCount} students
                  </p>
                </div>
              </div>

              {/* Direct Enrollment CTA */}
              <AppButton
                color="primary"
                size="lg"
                className="w-full"
                startContent={<FileCheck2 className="w-4 h-4" />}
                onPress={() => {
                  setEnrollSuccessId(null);
                  setEnrollOpen(true);
                }}
              >
                Request Enrollment / Book Visit
              </AppButton>

              {/* Contact Unlock CTA */}
              {pg.isContactUnlocked ? (
                <div className="p-3 rounded-[var(--app-radius-control)] bg-emerald-500/12 border border-emerald-500/30 space-y-2">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Direct Warden Phone Unlocked
                  </p>
                  <a
                    href={`tel:${pg.contactNumber}`}
                    className="flex items-center justify-between text-sm font-extrabold text-slate-900 dark:text-white hover:underline"
                  >
                    <span>{pg.contactNumber}</span>
                    <Phone className="w-4 h-4 text-emerald-600" />
                  </a>
                </div>
              ) : (
                <AppButton
                  variant="bordered"
                  size="md"
                  className="w-full"
                  startContent={<LockOpen className="w-4 h-4" />}
                  onPress={() => {
                    setAdSecondsLeft(4);
                    setAdModalOpen(true);
                  }}
                >
                  Unlock Warden Phone (Free)
                </AppButton>
              )}

              <div className="grid grid-cols-2 gap-2">
                <AppButton
                  variant="flat"
                  size="sm"
                  startContent={<Calculator className="w-3.5 h-3.5" />}
                  onPress={() => setCalcOpen(true)}
                >
                  True Cost Calc
                </AppButton>
                <Link href={`/chat?pgId=${pg.id}`} className="w-full">
                  <AppButton
                    variant="flat"
                    size="sm"
                    className="w-full"
                    startContent={<MessageSquare className="w-3.5 h-3.5" />}
                  >
                    Chat Warden
                  </AppButton>
                </Link>
              </div>
            </AppCardBody>
          </AppCard>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      <AppModal
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        title={`${pg.name} — Verified Gallery`}
        size="3xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {pg.photos.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt={`${pg.name} photo ${i + 1}`}
              className="w-full h-56 object-cover rounded-[var(--app-radius-control)]"
            />
          ))}
        </div>
      </AppModal>

      {/* 4s Rewarded Ad Contact Unlock Modal */}
      <AppModal
        isOpen={adModalOpen}
        onClose={() => setAdModalOpen(false)}
        title="Unlock Verified Owner Contact"
        size="md"
        footer={
          <>
            <AppButton variant="bordered" size="sm" onPress={() => setAdModalOpen(false)}>
              Cancel
            </AppButton>
            <AppButton
              color="primary"
              size="sm"
              isDisabled={adSecondsLeft > 0}
              isLoading={unlocking}
              onPress={handleCompleteUnlock}
            >
              {adSecondsLeft > 0 ? `Sponsor Preview (${adSecondsLeft}s)` : 'Reveal Phone Number'}
            </AppButton>
          </>
        }
      >
        <div className="space-y-3 text-sm text-slate-600 dark:text-[#B4C2B8]">
          <div className="p-4 rounded-[var(--app-radius-control)] theme-soft-badge border space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider">PGCity Zero-Brokerage Pledge</p>
            <p className="text-xs">
              Watching this short 4-second sponsor card keeps PGCity 100% free of broker fees for
              students.
            </p>
          </div>
          <p className="text-xs">
            Clicking <strong>Reveal Phone Number</strong> records a verified unlock in PostgreSQL and
            shows direct calling details for <strong>{pg.name}</strong>.
          </p>
        </div>
      </AppModal>

      {/* True Move-In Rent Calculator Modal */}
      <AppModal
        isOpen={calcOpen}
        onClose={() => setCalcOpen(false)}
        title="True First-Month Move-In Calculator"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <AppSelect
              label="Sharing Plan"
              selectedKeys={new Set([calcSharing])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0] as typeof calcSharing | undefined;
                if (v) setCalcSharing(v);
              }}
            >
              <SelectItem key="triple">Triple Sharing (-15%)</SelectItem>
              <SelectItem key="double">Double Sharing (Base)</SelectItem>
              <SelectItem key="single">Private Room (+35%)</SelectItem>
            </AppSelect>
            <AppSelect
              label="AC Room Add-on"
              selectedKeys={new Set([calcAc ? 'yes' : 'no'])}
              onSelectionChange={(keys) => setCalcAc(Array.from(keys)[0] === 'yes')}
            >
              <SelectItem key="yes">AC Room (+₹1,200/mo)</SelectItem>
              <SelectItem key="no">Non-AC Room (₹0)</SelectItem>
            </AppSelect>
            <AppInput
              label="Est. Monthly Units"
              type="number"
              value={calcUnits}
              onValueChange={setCalcUnits}
            />
          </div>

          <div className="p-4 rounded-[var(--app-radius-control)] app-glass-panel border border-[var(--app-glass-border)] space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-[#B4C2B8]">Adjusted Monthly Rent</span>
              <span className="font-bold">{formatInr(adjustedRent)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-[#B4C2B8]">Refundable Security Deposit</span>
              <span className="font-bold">{formatInr(pg.securityDeposit)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600 dark:text-[#B4C2B8]">Extra Meter Estimate</span>
              <span className="font-bold">{formatInr(estElectricity)}</span>
            </div>
            <div className="pt-2 border-t border-[var(--app-glass-border)] flex justify-between text-base font-extrabold text-[var(--theme-text)]">
              <span>Day-1 Total Move-In Outlay</span>
              <span>{formatInr(moveInTotal)}</span>
            </div>
          </div>
        </div>
      </AppModal>

      {/* Parent Share Brochure Modal */}
      <AppModal
        isOpen={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        title="Parent Verified Property Summary"
        size="lg"
        footer={
          <AppButton
            color="primary"
            size="sm"
            startContent={<Copy className="w-3.5 h-3.5" />}
            onPress={() => {
              navigator.clipboard.writeText(brochureText);
              notify.success('Brochure Copied', 'Ready to paste directly into family WhatsApp.');
            }}
          >
            Copy for WhatsApp
          </AppButton>
        }
      >
        <pre className="whitespace-pre-wrap text-xs sm:text-sm font-sans p-4 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] leading-relaxed">
          {brochureText}
        </pre>
      </AppModal>

      {/* Enrollment Form Modal */}
      <AppModal
        isOpen={enrollOpen}
        onClose={() => setEnrollOpen(false)}
        title={`Enroll at ${pg.name}`}
        size="xl"
      >
        {enrollSuccessId ? (
          <div className="py-5 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold">Enrollment Request Submitted!</h3>
            <p className="text-sm text-slate-600 dark:text-[#B4C2B8]">
              Tracking ID: <code className="font-mono font-bold">{enrollSuccessId}</code>. Admins can
              now approve/schedule your visit in Admin Portal, and status changes appear inside your
              Notifications & Enrollments tab.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Link href="/enrollments">
                <AppButton color="primary" size="sm">
                  View My Enrollments
                </AppButton>
              </Link>
              <AppButton variant="bordered" size="sm" onPress={() => setEnrollOpen(false)}>
                Close
              </AppButton>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={handleSubmitEnrollment} className="space-y-3.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <AppInput
                label="Full Name"
                value={applicantName}
                onValueChange={setApplicantName}
                isRequired
              />
              <AppInput
                label="Mobile Number"
                value={applicantPhone}
                onValueChange={setApplicantPhone}
                isRequired
              />
              <AppInput
                label="Email Address"
                type="email"
                value={applicantEmail}
                onValueChange={setApplicantEmail}
                isRequired
              />
              <AppInput
                label="College or Employer"
                value={occupation}
                onValueChange={setOccupation}
                isRequired
              />
              <AppDatePicker
                label="Preferred Move-in Date"
                value={moveInDate}
                onValueChange={setMoveInDate}
                isRequired
              />
              <AppInput
                label="Preferred Sharing"
                value={sharingType}
                onValueChange={setSharingType}
                isRequired
              />
            </div>
            <AppTextarea
              label="Notes for Warden (food preference, parent visit timing)"
              value={enrollMessage}
              onValueChange={setEnrollMessage}
              minRows={2}
            />
            <div className="flex justify-end gap-2 pt-2">
              <AppButton variant="bordered" onPress={() => setEnrollOpen(false)}>
                Cancel
              </AppButton>
              <AppButton type="submit" color="primary" isLoading={submittingEnroll}>
                Submit Zero-Brokerage Enrollment
              </AppButton>
            </div>
          </form>
        )}
      </AppModal>
    </div>
  );
}
