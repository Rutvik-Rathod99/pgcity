'use client';

import React from 'react';
import Link from 'next/link';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AppButton,
  AppCard,
  AppStatusChip,
  ErrorState,
  LoadingState,
  MetricCard,
  PageHeader,
  formatInr,
  getEnrollmentStatusMeta,
  getPgTypeLabel,
  type AdminStatsSummary,
  type EnrollmentModel,
  type PagedResult,
} from '@pgcity/shared';
import {
  Building2,
  Eye,
  FileCheck2,
  HeartHandshake,
  LockOpen,
  PlusCircle,
} from 'lucide-react';

const PIE_COLORS = ['#10b981', '#0ea5e9', '#8b5cf6'];

export default function AdminOverviewPage() {
  const [stats, setStats] = React.useState<AdminStatsSummary | null>(null);
  const [leads, setLeads] = React.useState<EnrollmentModel[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadOverview = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, leadsRes] = await Promise.all([
        fetch('/api/stats', { cache: 'no-store' }),
        fetch('/api/enrollments?page=1&pageSize=5', { cache: 'no-store' }),
      ]);
      const statsJson = (await statsRes.json()) as { data?: AdminStatsSummary; error?: string };
      const leadsJson = (await leadsRes.json()) as { data?: PagedResult<EnrollmentModel>; error?: string };
      if (!statsRes.ok || !statsJson.data) throw new Error(statsJson.error || 'Stats failed');
      if (!leadsRes.ok || !leadsJson.data) throw new Error(leadsJson.error || 'Leads failed');
      setStats(statsJson.data);
      setLeads(leadsJson.data.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to PostgreSQL operations store');
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  if (loading) return <LoadingState label="Computing live PGCity PostgreSQL telemetry..." />;
  if (error || !stats) return <ErrorState message={error || 'Stats unavailable'} onRetry={loadOverview} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Operations Overview"
        subtitle="Shared PostgreSQL analytics synchronized across LandingWebSite (:4000), WebPortal (:4001), and Admin Console (:4002)"
        actions={
          <div className="flex flex-wrap gap-2">
            <Link href="/leads">
              <AppButton variant="bordered" size="sm">
                Review Leads ({stats.pendingEnrollments})
              </AppButton>
            </Link>
            <Link href="/properties/new">
              <AppButton color="primary" size="sm" startContent={<PlusCircle className="w-4 h-4" />}>
                Add PG Property
              </AppButton>
            </Link>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard
          title="Total Residences"
          value={stats.totalPGs}
          subtitle={`${stats.publishedPGs} published live`}
          icon={Building2}
        />
        <MetricCard
          title="Property Views"
          value={stats.totalViews.toLocaleString('en-IN')}
          subtitle={`Avg ${formatInr(stats.avgMonthlyRent)} rent`}
          icon={Eye}
        />
        <MetricCard
          title="Contact Unlocks"
          value={stats.totalUnlocks}
          subtitle="Direct zero-brokerage calls"
          icon={LockOpen}
        />
        <MetricCard
          title="Pending Enrollments"
          value={stats.pendingEnrollments}
          subtitle={`${stats.acceptedEnrollments} approved seats`}
          icon={FileCheck2}
          badge={stats.pendingEnrollments > 0 ? 'ACTION' : undefined}
        />
        <MetricCard
          title="Partner Inquiries"
          value={stats.totalInquiries}
          subtitle="Submitted from Landing"
          icon={HeartHandshake}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <AppCard className="lg:col-span-8 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
                Locality Demand Funnel (Views vs Unlocks)
              </h2>
              <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                Live aggregation from PostgreSQL `pgs` metrics per Ahmedabad neighborhood
              </p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.localityBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="locality" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="views" name="Page Views" fill="#10b981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="unlocks" name="Contact Unlocks" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </AppCard>

        <AppCard className="lg:col-span-4 p-5 space-y-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
              Category Inventory Mix
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#96A69B]">
              Girls, Boys & Co-Living distribution
            </p>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.typeBreakdown.map((t) => ({
                    ...t,
                    label: getPgTypeLabel(t.type),
                  }))}
                  dataKey="count"
                  nameKey="label"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                >
                  {stats.typeBreakdown.map((entry, idx) => (
                    <Cell key={entry.type} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 text-xs">
            {stats.typeBreakdown.map((t, idx) => (
              <span key={t.type} className="flex items-center gap-1.5 font-medium">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                />
                {getPgTypeLabel(t.type)} ({t.count})
              </span>
            ))}
          </div>
        </AppCard>
      </div>

      {/* Recent Enrollment Queue */}
      <AppCard className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5]">
              Recent Student Enrollment Leads
            </h2>
            <p className="text-xs text-slate-500 dark:text-[#96A69B]">
              Incoming applications submitted from WebPortal (:4001)
            </p>
          </div>
          <Link href="/leads">
            <AppButton size="sm" variant="bordered">
              Manage All Leads
            </AppButton>
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-max min-w-full text-left text-sm [&_th]:whitespace-nowrap [&_td]:whitespace-nowrap">
            <thead>
              <tr className="border-b border-[var(--app-glass-border)] text-xs text-slate-500 dark:text-[#96A69B]">
                <th className="py-2.5 pr-4">Applicant</th>
                <th className="py-2.5 pr-4">Target Residence</th>
                <th className="py-2.5 pr-4">Move-In</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--app-glass-border)]">
              {leads.map((lead) => {
                const meta = getEnrollmentStatusMeta(lead.status);
                return (
                  <tr key={lead.id}>
                    <td className="py-3 pr-4">
                      <p className="font-semibold text-slate-900 dark:text-[#F4F7F5]">
                        {lead.applicantName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-[#96A69B]">{lead.occupation}</p>
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-medium">{lead.pgName}</p>
                      <p className="text-xs text-slate-500 dark:text-[#96A69B]">{lead.sharingType}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs">{lead.moveInDate}</td>
                    <td className="py-3 pr-4">
                      <AppStatusChip label={meta.label} color={meta.color} size="sm" />
                    </td>
                    <td className="py-3 text-right">
                      <Link href="/leads">
                        <AppButton size="sm" variant="flat" color="primary">
                          Review
                        </AppButton>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </AppCard>
    </div>
  );
}
