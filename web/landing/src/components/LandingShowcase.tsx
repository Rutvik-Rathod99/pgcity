'use client';

import React from 'react';
import Link from 'next/link';
import {
  APP_URLS,
  AhmedabadPGMap,
  AppButton,
  AppCard,
  AppCardBody,
  AppInput,
  AppSelect,
  AppTextarea,
  ErrorState,
  LoadingState,
  MetricCard,
  PGPropertyCard,
  SelectItem,
  THEME_COLORS,
  formatInr,
  notify,
  useAppearance,
  type AdminStatsSummary,
  type PGModel,
  type PartnerInquiryModel,
} from '@pgcity/shared';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  Eye,
  HeartHandshake,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  Utensils,
} from 'lucide-react';

export function LandingShowcase() {
  const { colorTheme, setColorTheme, surfaceStyle, setSurfaceStyle } = useAppearance();
  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [stats, setStats] = React.useState<AdminStatsSummary | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [heroSearch, setHeroSearch] = React.useState('');
  const [heroType, setHeroType] = React.useState<'all' | 'girls' | 'boys' | 'coLiving'>('all');
  const [selectedMapPgId, setSelectedMapPgId] = React.useState<string | null>(null);

  // Partner inquiry form state
  const [ownerName, setOwnerName] = React.useState('');
  const [propertyName, setPropertyName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [locality, setLocality] = React.useState('Navrangpura');
  const [pgType, setPgType] = React.useState<'girls' | 'boys' | 'coLiving'>('coLiving');
  const [bedsCount, setBedsCount] = React.useState('24');
  const [notes, setNotes] = React.useState('');
  const [submittingPartner, setSubmittingPartner] = React.useState(false);
  const [submittedInquiry, setSubmittedInquiry] = React.useState<PartnerInquiryModel | null>(null);

  const loadData = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [pgRes, statsRes] = await Promise.all([
        fetch('/api/pgs', { cache: 'no-store' }),
        fetch('/api/stats', { cache: 'no-store' }),
      ]);
      const pgJson = (await pgRes.json()) as { data?: PGModel[]; error?: string };
      const statsJson = (await statsRes.json()) as { data?: AdminStatsSummary; error?: string };

      if (!pgRes.ok || !pgJson.data) {
        throw new Error(pgJson.error || 'Failed to load verified PGs');
      }
      if (!statsRes.ok || !statsJson.data) {
        throw new Error(statsJson.error || 'Failed to load live platform stats');
      }

      setPgs(pgJson.data);
      setStats(statsJson.data);
      setSelectedMapPgId((prev) => prev || pgJson.data?.[0]?.id || null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to PGCity PostgreSQL service');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (heroSearch.trim()) params.set('search', heroSearch.trim());
    if (heroType !== 'all') params.set('type', heroType);
    const qs = params.toString();
    window.location.href = `${APP_URLS.portal}${qs ? `?${qs}` : ''}`;
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingPartner(true);
    try {
      const res = await fetch('/api/partner-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ownerName,
          propertyName,
          phone,
          email,
          city: 'Ahmedabad',
          locality,
          pgType,
          bedsCount: Number(bedsCount),
          notes,
        }),
      });
      const json = (await res.json()) as { data?: PartnerInquiryModel; error?: string };
      if (!res.ok || !json.data) {
        throw new Error(json.error || 'Failed to submit partner request');
      }
      setSubmittedInquiry(json.data);
      setOwnerName('');
      setPropertyName('');
      setPhone('');
      setEmail('');
      setNotes('');
      notify.success('Property Inquiry Saved', `Reference ${json.data.id} synced to Admin Console.`);
    } catch (err) {
      notify.error('Submission Failed', err instanceof Error ? err.message : 'Check input fields');
    } finally {
      setSubmittingPartner(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6 space-y-16">
      {/* Liquid Glass Hero Banner */}
      <section className="relative overflow-hidden rounded-[var(--app-radius-card)] app-glass-elevated p-6 sm:p-10 lg:p-12 border border-[var(--app-glass-border)]">
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-25 blur-3xl"
          style={{ background: 'var(--theme-gradient)' }}
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full theme-soft-badge border text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              Verified Ahmedabad PGs • Zero Brokerage
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5] leading-[1.12]">
              Student & Pro Co-Living,{' '}
              <span style={{ color: 'var(--theme-text)' }}>Verified Before You Visit.</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-[#B4C2B8] max-w-2xl leading-relaxed">
              Every residence on PGCity undergoes physical warden checks, transparent rent &
              electricity audits, 360° room previews, and direct digital enrollment — zero
              middlemen, zero surprise deposits.
            </p>

            {/* Instant Search Launcher -> WebPortal */}
            <form
              onSubmit={handleHeroSearchSubmit}
              className="p-2.5 rounded-[var(--app-radius-card)] app-glass-panel border border-[var(--app-glass-border)] flex flex-col sm:flex-row gap-2.5"
            >
              <div className="relative flex-1 flex items-center">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search Navrangpura, Nirma SG Hwy, CEPT, AC..."
                  className="w-full h-10 pl-9 pr-3 rounded-[var(--app-radius-control)] bg-transparent text-sm text-slate-900 dark:text-[#F4F7F5] placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {(['all', 'girls', 'boys', 'coLiving'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setHeroType(t)}
                    className={`px-3 h-9 rounded-[var(--app-radius-control)] text-xs font-semibold transition-all ${
                      heroType === t
                        ? 'text-white shadow-sm'
                        : 'bg-[var(--app-surface-subtle)] text-slate-600 dark:text-[#B4C2B8] hover:text-slate-900 dark:hover:text-white'
                    }`}
                    style={heroType === t ? { background: 'var(--theme-gradient)' } : undefined}
                  >
                    {t === 'all' ? 'All' : t === 'girls' ? 'Girls' : t === 'boys' ? 'Boys' : 'Co-Living'}
                  </button>
                ))}

                <AppButton type="submit" color="primary" size="md">
                  Find Stays
                  <ArrowRight className="w-4 h-4" />
                </AppButton>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href={APP_URLS.portal}>
                <AppButton variant="bordered" size="sm">
                  Open Full WebPortal
                </AppButton>
              </a>
              <Link href="/spaces">
                <AppButton variant="ghost" size="sm">
                  Browse Verified Directory
                </AppButton>
              </Link>
              <Link href="/appearance">
                <AppButton variant="ghost" size="sm" startContent={<SlidersHorizontal className="w-3.5 h-3.5" />}>
                  Customize Liquid Glass UI
                </AppButton>
              </Link>
            </div>
          </div>

          {/* Right Live Appearance & Map Teaser Card */}
          <div className="lg:col-span-5 space-y-3">
            <AppCard tone="elevated" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)]">
                    Live Theme & Surface Engine
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                    SchoolzOk Liquid Glass — instant preview across every card
                  </p>
                </div>
                <Link
                  href="/appearance"
                  className="text-xs font-semibold text-[var(--theme-text)] hover:underline"
                >
                  Studio →
                </Link>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {THEME_COLORS.slice(0, 7).map((palette) => {
                  const active = colorTheme === palette.id;
                  return (
                    <button
                      key={palette.id}
                      type="button"
                      onClick={() => setColorTheme(palette.id)}
                      title={palette.name}
                      className={`h-7 px-2.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 border transition-all ${
                        active
                          ? 'border-[rgba(var(--theme-primary-rgb),0.75)] bg-[var(--app-surface-subtle)] text-slate-900 dark:text-white shadow-sm'
                          : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: palette.primary }}
                      />
                      {palette.name}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
                {(['glass', 'tinted', 'ivory', 'crisp'] as const).map((surf) => (
                  <button
                    key={surf}
                    type="button"
                    onClick={() => setSurfaceStyle(surf)}
                    className={`py-1.5 px-2 rounded-[var(--app-radius-control)] text-[11px] font-semibold border capitalize transition-colors ${
                      surfaceStyle === surf
                        ? 'theme-soft-badge'
                        : 'border-[var(--app-glass-border)] text-slate-600 dark:text-[#B4C2B8]'
                    }`}
                  >
                    {surf}
                  </button>
                ))}
              </div>
            </AppCard>

            <AhmedabadPGMap
              pgs={pgs}
              selectedPgId={selectedMapPgId}
              onSelectPg={(pg) => setSelectedMapPgId(pg.id)}
              heightClass="h-[250px]"
            />
          </div>
        </div>
      </section>

      {/* Live PostgreSQL Metrics Strip */}
      {stats && (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Verified Live PGs"
            value={stats.publishedPGs}
            subtitle={`${stats.verifiedPGs} warden-checked residences`}
            icon={Building2}
            badge="LIVE DB"
          />
          <MetricCard
            title="Avg Monthly Rent"
            value={formatInr(stats.avgMonthlyRent)}
            subtitle="Zero hidden brokerage fees"
            icon={Calculator}
          />
          <MetricCard
            title="Total Space Views"
            value={stats.totalViews.toLocaleString('en-IN')}
            subtitle={`${stats.totalUnlocks} direct warden unlocks`}
            icon={Eye}
          />
          <MetricCard
            title="Active Enrollments"
            value={stats.totalEnrollments}
            subtitle={`${stats.acceptedEnrollments} approved student seats`}
            icon={Users}
          />
        </section>
      )}

      {/* Featured PGs Showcase */}
      <section id="spaces" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)]">
              Real-Time Verified Inventory
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5]">
              Featured Ahmedabad Residences
            </h2>
          </div>
          <Link href="/spaces">
            <AppButton variant="bordered" size="sm">
              View All {pgs.length} Verified Spaces
              <ArrowRight className="w-4 h-4" />
            </AppButton>
          </Link>
        </div>

        {loading && <LoadingState label="Fetching live verified PGs from PostgreSQL..." />}
        {error && <ErrorState message={error} onRetry={loadData} />}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {pgs.slice(0, 6).map((pg) => (
              <PGPropertyCard
                key={pg.id}
                pg={pg}
                href={`${APP_URLS.portal}/pg/${pg.id}`}
                external
                ctaLabel="Inspect & Enroll"
              />
            ))}
          </div>
        )}
      </section>

      {/* Why Students & Parents Choose PGCity */}
      <section id="experience" className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--theme-text)]">
            3-Website Synchronized Ecosystem
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5]">
            Transparent Living, From First Click to Move-In
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: BadgeCheck,
              title: '100% Physical Warden Audit',
              desc: 'Every property undergoes on-site CCTV, biometric entry, fire-safety, and kitchen hygiene verification before publication.',
            },
            {
              icon: Calculator,
              title: 'True Cost Calculator',
              desc: 'See base rent, refundable security deposit, electricity per-unit terms, and laundry upfront with zero hidden surprise fees.',
            },
            {
              icon: Users,
              title: 'Lifestyle Roommate Match',
              desc: 'Filter compatible flatmates by food habit (Jain / Pure Veg), sleep schedule, college, and target locality.',
            },
            {
              icon: Utensils,
              title: 'Weekly Tiffin & Mess RSVP',
              desc: 'Inspect daily menus and RSVP for meals right inside WebPortal so kitchen teams cook fresh with minimal waste.',
            },
            {
              icon: ShieldCheck,
              title: '24×7 SOS & Parent Share',
              desc: 'One-click WhatsApp parent brochure cards and instant emergency alert logging to guardians & warden desks.',
            },
            {
              icon: Layers,
              title: 'Same Liquid Glass UX Everywhere',
              desc: 'Switch effortlessly between LandingWebSite, WebPortal, Admin Console, and our Flutter app with 13 palettes & 10 fonts.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <AppCard key={item.title} className="p-5 space-y-2.5">
                <div className="w-10 h-10 rounded-[var(--app-radius-control)] theme-soft-badge border flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#B4C2B8] leading-relaxed">
                  {item.desc}
                </p>
              </AppCard>
            );
          })}
        </div>
      </section>

      {/* Partner / Owner Onboarding Inquiry Form -> Saved in PostgreSQL & visible in Admin Portal */}
      <section id="partner" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full theme-soft-badge border text-xs font-bold">
            <HeartHandshake className="w-3.5 h-3.5" />
            For Hostel & PG Owners
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F7F5]">
            List Your Residence on PGCity
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#B4C2B8] leading-relaxed">
            Receive pre-verified university & internship tenant leads without brokerage commissions.
            Your submission writes directly into the PGCity Admin Console onboarding pipeline.
          </p>
          <div className="space-y-2 pt-2 text-xs text-slate-600 dark:text-[#B4C2B8]">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Direct student enrollments & visit scheduling in Admin Portal
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              360° virtual room showcase & digital rent invoice ledger
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Priority placement in Navrangpura, SG Highway, Chharodi & Prahlad Nagar
            </p>
          </div>
          <div className="pt-2">
            <a href={`${APP_URLS.admin}/inquiries`}>
              <AppButton variant="bordered" size="sm">
                View Inquiry Queue in Admin Portal (:4002)
              </AppButton>
            </a>
          </div>
        </div>

        <AppCard tone="elevated" className="lg:col-span-7">
          <AppCardBody className="p-6">
            {submittedInquiry ? (
              <div className="py-6 space-y-4 text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5]">
                    Partner Inquiry Recorded!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-[#B4C2B8]">
                    Reference ID: <code className="font-mono font-bold">{submittedInquiry.id}</code> for{' '}
                    <strong>{submittedInquiry.propertyName}</strong> ({submittedInquiry.locality}).
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2 pt-2">
                  <AppButton variant="bordered" size="sm" onPress={() => setSubmittedInquiry(null)}>
                    Submit Another Residence
                  </AppButton>
                  <a href={`${APP_URLS.admin}/inquiries`}>
                    <AppButton color="primary" size="sm">
                      Inspect in Admin Portal
                    </AppButton>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePartnerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <AppInput
                    label="Owner / Manager Name"
                    placeholder="e.g. Rajesh Patel"
                    value={ownerName}
                    onValueChange={setOwnerName}
                    isRequired
                  />
                  <AppInput
                    label="Property / Residence Name"
                    placeholder="e.g. Skyline Residency PG"
                    value={propertyName}
                    onValueChange={setPropertyName}
                    isRequired
                  />
                  <AppInput
                    label="Contact Phone"
                    placeholder="+91 98250 XXXXX"
                    value={phone}
                    onValueChange={setPhone}
                    isRequired
                  />
                  <AppInput
                    label="Official Email"
                    type="email"
                    placeholder="owner@residence.in"
                    value={email}
                    onValueChange={setEmail}
                    isRequired
                  />
                  <AppSelect
                    label="Locality Zone"
                    selectedKeys={new Set([locality])}
                    onSelectionChange={(keys) => {
                      const val = Array.from(keys)[0];
                      if (val) setLocality(String(val));
                    }}
                  >
                    {['Navrangpura', 'SG Highway', 'Chharodi', 'Prahlad Nagar', 'Bodakdev', 'Vastrapur'].map(
                      (loc) => (
                        <SelectItem key={loc}>{loc}</SelectItem>
                      )
                    )}
                  </AppSelect>
                  <AppSelect
                    label="Accommodation Category"
                    selectedKeys={new Set([pgType])}
                    onSelectionChange={(keys) => {
                      const val = Array.from(keys)[0] as 'girls' | 'boys' | 'coLiving' | undefined;
                      if (val) setPgType(val);
                    }}
                  >
                    <SelectItem key="girls">Girls PG</SelectItem>
                    <SelectItem key="boys">Boys PG</SelectItem>
                    <SelectItem key="coLiving">Co-Living Studio</SelectItem>
                  </AppSelect>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-start">
                  <AppInput
                    label="Total Beds"
                    type="number"
                    min={4}
                    value={bedsCount}
                    onValueChange={setBedsCount}
                    isRequired
                  />
                  <div className="sm:col-span-2">
                    <AppTextarea
                      label="Facilities & Inspection Notes"
                      placeholder="Meals included, AC sharing types, distance to metro/university..."
                      value={notes}
                      onValueChange={setNotes}
                      minRows={2}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#96A69B]">
                    <MapPin className="w-3.5 h-3.5 text-[var(--theme-text)]" />
                    Ahmedabad Verification Desk
                  </span>
                  <AppButton type="submit" color="primary" isLoading={submittingPartner}>
                    Submit Property for Audit
                  </AppButton>
                </div>
              </form>
            )}
          </AppCardBody>
        </AppCard>
      </section>
    </main>
  );
}
