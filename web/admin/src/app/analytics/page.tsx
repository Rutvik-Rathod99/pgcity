'use client';

import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AppCard,
  ErrorState,
  LoadingState,
  MetricCard,
  PageHeader,
  formatInr,
  type AdminStatsSummary,
  type PGModel,
  type PagedResult,
} from '@pgcity/shared';
import { Eye, LockOpen, TrendingUp, Users } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const [stats, setStats] = React.useState<AdminStatsSummary | null>(null);
  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadAnalytics = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, pgRes] = await Promise.all([
        fetch('/api/stats', { cache: 'no-store' }),
        fetch('/api/pgs?page=1&pageSize=200', { cache: 'no-store' }),
      ]);
      const statsJson = (await statsRes.json()) as { data?: AdminStatsSummary; error?: string };
      const pgJson = (await pgRes.json()) as { data?: PagedResult<PGModel>; error?: string };
      if (!statsRes.ok || !statsJson.data) throw new Error(statsJson.error || 'Stats failed');
      if (!pgRes.ok || !pgJson.data) throw new Error(pgJson.error || 'PGs failed');
      setStats(statsJson.data);
      setPgs(pgJson.data.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to compute analytics');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  if (loading) return <LoadingState label="Building Recharts PostgreSQL analytics..." />;
  if (error || !stats) return <ErrorState message={error || 'Analytics unavailable'} onRetry={loadAnalytics} />;

  const unlockRate =
    stats.totalViews > 0 ? ((stats.totalUnlocks / stats.totalViews) * 100).toFixed(1) : '0.0';
  const enrollmentConv =
    stats.totalUnlocks > 0
      ? ((stats.totalEnrollments / stats.totalUnlocks) * 100).toFixed(1)
      : '0.0';

  const tariffChartData = pgs.map((pg) => ({
    name: pg.name.split(' ').slice(0, 2).join(' '),
    rent: pg.monthlyRent,
    deposit: pg.securityDeposit,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Conversion Funnel & Pricing Analytics"
        subtitle="Live PostgreSQL metrics across views, rewarded contact unlocks, enrollments & zone tariffs"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Discovery Views" value={stats.totalViews} icon={Eye} />
        <MetricCard
          title="View -> Unlock Rate"
          value={`${unlockRate}%`}
          subtitle={`${stats.totalUnlocks} unlocked contacts`}
          icon={LockOpen}
        />
        <MetricCard
          title="Unlock -> Lead Rate"
          value={`${enrollmentConv}%`}
          subtitle={`${stats.totalEnrollments} enrollments`}
          icon={Users}
        />
        <MetricCard
          title="Catalog Average Rent"
          value={formatInr(stats.avgMonthlyRent)}
          subtitle="Across active inventory"
          icon={TrendingUp}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <AppCard className="p-5 space-y-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
              Locality Demand vs Lead Generation
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#96A69B]">
              Views, contact unlocks, and enrollment applications grouped by zone
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.localityBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="locality" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="views"
                  name="Views"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.22}
                />
                <Area
                  type="monotone"
                  dataKey="unlocks"
                  name="Unlocks"
                  stroke="#0ea5e9"
                  fill="#0ea5e9"
                  fillOpacity={0.25}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </AppCard>

        <AppCard className="p-5 space-y-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
              Monthly Rent vs Security Deposit (₹)
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#96A69B]">
              Price transparency comparison across active properties
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tariffChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="rent" name="Monthly Rent (₹)" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="deposit" name="Deposit (₹)" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AppCard>
      </div>
    </div>
  );
}
