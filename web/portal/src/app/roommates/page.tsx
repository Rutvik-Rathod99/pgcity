'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppInput,
  AppModal,
  AppSelect,
  AppStatusChip,
  AppTextarea,
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  SelectItem,
  formatInr,
  notify,
  type PagedResult,
  type RoommateModel,
} from '@pgcity/shared';
import { BadgeCheck, Phone, Plus, Search, Users } from 'lucide-react';

export default function RoommateFinderPage() {
  const [items, setItems] = React.useState<RoommateModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [search, setSearch] = React.useState('');
  const [genderFilter, setGenderFilter] = React.useState('All');
  const [foodFilter, setFoodFilter] = React.useState('All');

  const [modalOpen, setModalOpen] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const [fullName, setFullName] = React.useState('');
  const [gender, setGender] = React.useState<'Male' | 'Female'>('Male');
  const [age, setAge] = React.useState('21');
  const [collegeOrCompany, setCollegeOrCompany] = React.useState('');
  const [targetLocality, setTargetLocality] = React.useState('Navrangpura');
  const [budgetMax, setBudgetMax] = React.useState('10000');
  const [foodHabit, setFoodHabit] = React.useState<'pureVeg' | 'jain' | 'vegEgg' | 'nonVeg'>('pureVeg');
  const [sleepHabit, setSleepHabit] = React.useState<'earlyBird' | 'nightOwl' | 'flexible'>('flexible');
  const [contactNumber, setContactNumber] = React.useState('');
  const [bio, setBio] = React.useState('');

  const loadRoommates = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (genderFilter !== 'All') qs.set('gender', genderFilter);
      if (foodFilter !== 'All') qs.set('foodHabit', foodFilter);
      qs.set('page', String(page));
      qs.set('pageSize', String(pageSize));
      const res = await fetch(`/api/roommates?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<RoommateModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load roommates');
      setItems(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch roommate board');
    } finally {
      setLoading(false);
    }
  }, [foodFilter, genderFilter, page, pageSize, search]);

  React.useEffect(() => {
    loadRoommates();
  }, [loadRoommates]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/roommates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          gender,
          age: Number(age),
          collegeOrCompany,
          targetLocality,
          budgetMax: Number(budgetMax),
          foodHabit,
          sleepHabit,
          isSmokingAllowed: false,
          isAlcoholAllowed: false,
          bio,
          contactNumber,
        }),
      });
      const json = (await res.json()) as { data?: RoommateModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to save roommate profile');
      setModalOpen(false);
      setFullName('');
      setCollegeOrCompany('');
      setBio('');
      setContactNumber('');
      notify.success('Roommate Profile Posted', 'Published live to Ahmedabad roommate board.');
      loadRoommates();
    } catch (err) {
      notify.error('Validation Error', err instanceof Error ? err.message : 'Check inputs');
    } finally {
      setSubmitting(false);
    }
  };

  const foodLabel = (f: string) =>
    f === 'pureVeg' ? 'Pure Veg' : f === 'jain' ? 'Jain' : f === 'vegEgg' ? 'Veg + Egg' : 'Non-Veg';
  const sleepLabel = (s: string) =>
    s === 'earlyBird' ? 'Early Bird' : s === 'nightOwl' ? 'Night Owl' : 'Flexible';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Verified Student Roommate Finder"
        subtitle="Match with like-minded students & interns across Ahmedabad by diet, sleep cycle, and budget"
        actions={
          <AppButton
            color="primary"
            size="sm"
            startContent={<Plus className="w-4 h-4" />}
            onPress={() => setModalOpen(true)}
          >
            Post My Profile
          </AppButton>
        }
      />

      <div className="app-glass-card rounded-[var(--app-radius-card)] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <AppInput
          label="Search Campus or Locality"
          placeholder="CEPT, Nirma, Navrangpura..."
          value={search}
          onValueChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          startContent={<Search className="w-4 h-4 text-slate-400" />}
        />
        <AppSelect
          label="Gender"
          selectedKeys={new Set([genderFilter])}
          onSelectionChange={(keys) => {
            const val = Array.from(keys)[0];
            if (val) {
              setGenderFilter(String(val));
              setPage(1);
            }
          }}
        >
          <SelectItem key="All">All Students</SelectItem>
          <SelectItem key="Male">Male</SelectItem>
          <SelectItem key="Female">Female</SelectItem>
        </AppSelect>
        <AppSelect
          label="Food Habit"
          selectedKeys={new Set([foodFilter])}
          onSelectionChange={(keys) => {
            const val = Array.from(keys)[0];
            if (val) {
              setFoodFilter(String(val));
              setPage(1);
            }
          }}
        >
          <SelectItem key="All">Any Food Habit</SelectItem>
          <SelectItem key="pureVeg">Pure Veg</SelectItem>
          <SelectItem key="jain">Jain</SelectItem>
          <SelectItem key="vegEgg">Veg + Egg</SelectItem>
          <SelectItem key="nonVeg">Non-Veg</SelectItem>
        </AppSelect>
      </div>

      {loading && <LoadingState label="Loading verified roommate profiles..." />}
      {error && <ErrorState message={error} onRetry={loadRoommates} />}
      {!loading && !error && items.length === 0 && (
        <EmptyState
          icon={Users}
          title="No Matching Roommates Yet"
          description="Be the first student in this filter to post your roommate card."
          action={
            <AppButton color="primary" size="sm" onPress={() => setModalOpen(true)}>
              Post Roommate Card
            </AppButton>
          }
        />
      )}

      {!loading && !error && items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((rm) => (
            <AppCard key={rm.id} className="p-5 space-y-3">
              <div className="flex items-start gap-3">
                <img
                  src={rm.avatarUrl}
                  alt={rm.fullName}
                  className="w-12 h-12 rounded-full object-cover border border-[var(--app-glass-border)] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5] truncate">
                      {rm.fullName}, {rm.age}
                    </h3>
                    {rm.isVerifiedStudent && (
                      <AppStatusChip
                        label="Verified ID"
                        color="success"
                        size="sm"
                        icon={<BadgeCheck className="w-3 h-3" />}
                      />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#B4C2B8] truncate">{rm.collegeOrCompany}</p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 max-w-full overflow-x-auto flex-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <span className="whitespace-nowrap shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full theme-soft-badge border">
                  {rm.targetLocality}
                </span>
                <span className="whitespace-nowrap shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  Budget ≤ {formatInr(rm.budgetMax)}/mo
                </span>
                <span className="whitespace-nowrap shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  {foodLabel(rm.foodHabit)}
                </span>
                <span className="whitespace-nowrap shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)]">
                  {sleepLabel(rm.sleepHabit)}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-[#B4C2B8] leading-relaxed">{rm.bio}</p>

              <div className="pt-2 border-t border-[var(--app-glass-border)] flex items-center justify-between text-xs">
                <span className="text-slate-500 dark:text-[#96A69B]">
                  {rm.isSmokingAllowed ? 'Smoking OK' : 'Smoke-Free'} •{' '}
                  {rm.isAlcoholAllowed ? 'Social Drinks OK' : 'Zero Alcohol'}
                </span>
                <a
                  href={`tel:${rm.contactNumber}`}
                  className="inline-flex items-center gap-1 font-bold text-[var(--theme-text)] hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {rm.contactNumber}
                </a>
              </div>
            </AppCard>
          ))}
        </div>
      )}

      {!loading && !error && (
        <PaginationBar
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          itemLabel="roommate profiles"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}

      <AppModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Post Your Verified Roommate Card"
        size="xl"
      >
        <form noValidate onSubmit={handleCreate} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <AppInput label="Full Name" value={fullName} onValueChange={setFullName} isRequired />
            <AppInput label="College or Company" value={collegeOrCompany} onValueChange={setCollegeOrCompany} isRequired />
            <AppSelect
              label="Gender"
              selectedKeys={new Set([gender])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0] as 'Male' | 'Female' | undefined;
                if (v) setGender(v);
              }}
            >
              <SelectItem key="Male">Male</SelectItem>
              <SelectItem key="Female">Female</SelectItem>
            </AppSelect>
            <AppInput label="Age" type="number" value={age} onValueChange={setAge} isRequired />
            <AppInput label="Target Locality" value={targetLocality} onValueChange={setTargetLocality} isRequired />
            <AppInput label="Max Budget (₹/mo)" type="number" value={budgetMax} onValueChange={setBudgetMax} isRequired />
            <AppSelect
              label="Food Habit"
              selectedKeys={new Set([foodHabit])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0] as typeof foodHabit | undefined;
                if (v) setFoodHabit(v);
              }}
            >
              <SelectItem key="pureVeg">Pure Veg</SelectItem>
              <SelectItem key="jain">Jain</SelectItem>
              <SelectItem key="vegEgg">Veg + Egg</SelectItem>
              <SelectItem key="nonVeg">Non-Veg</SelectItem>
            </AppSelect>
            <AppSelect
              label="Sleep Cycle"
              selectedKeys={new Set([sleepHabit])}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0] as typeof sleepHabit | undefined;
                if (v) setSleepHabit(v);
              }}
            >
              <SelectItem key="earlyBird">Early Bird</SelectItem>
              <SelectItem key="nightOwl">Night Owl</SelectItem>
              <SelectItem key="flexible">Flexible</SelectItem>
            </AppSelect>
          </div>
          <AppInput label="Contact Number" value={contactNumber} onValueChange={setContactNumber} isRequired />
          <AppTextarea label="Short Bio & Habits" value={bio} onValueChange={setBio} isRequired minRows={2} />
          <div className="flex justify-end gap-2 pt-2">
            <AppButton variant="bordered" onPress={() => setModalOpen(false)}>
              Cancel
            </AppButton>
            <AppButton type="submit" color="primary" isLoading={submitting}>
              Publish Roommate Card
            </AppButton>
          </div>
        </form>
      </AppModal>
    </div>
  );
}
