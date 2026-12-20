'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppStatusChip,
  EmptyState,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  notify,
  type NotificationModel,
  type PagedResult,
} from '@pgcity/shared';
import { Bell, CheckCheck } from 'lucide-react';

export default function NotificationsPage() {
  const [items, setItems] = React.useState<NotificationModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [unreadCount, setUnreadCount] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadNotifications = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });
      const res = await fetch(`/api/notifications?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as {
        data?: PagedResult<NotificationModel>;
        meta?: { unreadCount?: number };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load notifications');
      setItems(json.data.items);
      setTotalItems(json.data.totalItems);
      setUnreadCount(json.meta?.unreadCount ?? 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch alerts');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  React.useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markRead = async (notificationId?: string) => {
    try {
      const res = await fetch('/api/notifications', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notificationId, page, pageSize }),
      });
      const json = (await res.json()) as {
        data?: PagedResult<NotificationModel>;
        meta?: { unreadCount?: number };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to update alerts');
      setItems(json.data.items);
      setTotalItems(json.data.totalItems);
      setUnreadCount(json.meta?.unreadCount ?? 0);
      notify.success(notificationId ? 'Marked as Read' : 'All Notifications Marked Read');
    } catch (err) {
      notify.error('Update Failed', err instanceof Error ? err.message : 'Try again');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications & Enrollment Updates"
        subtitle="Real-time alerts from Enrollment Admin decisions, SOS logs, and PG availability"
        actions={
          unreadCount > 0 ? (
            <AppButton
              size="sm"
              variant="bordered"
              startContent={<CheckCheck className="w-4 h-4" />}
              onPress={() => markRead()}
            >
              Mark All Read
            </AppButton>
          ) : undefined
        }
      />

      {loading && <LoadingState label="Loading alerts from PostgreSQL..." />}
      {error && <ErrorState message={error} onRetry={loadNotifications} />}
      {!loading && !error && items.length === 0 && (
        <EmptyState
          icon={Bell}
          title="No Alerts Right Now"
          description="Enrollment updates and safety confirmations will appear here automatically."
        />
      )}

      {!loading && !error && items.length > 0 && (
        <div className="space-y-3">
          {items.map((n) => (
            <AppCard
              key={n.id}
              tone={n.isRead ? 'default' : 'elevated'}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-[#F4F7F5]">
                    {n.title}
                  </span>
                  {!n.isRead && <AppStatusChip label="NEW" color="primary" size="sm" />}
                </div>
                <p className="text-xs text-slate-600 dark:text-[#B4C2B8] leading-relaxed">
                  {n.message}
                </p>
                <p className="text-[11px] text-slate-400">
                  {new Date(n.createdAt).toLocaleString('en-IN')}
                </p>
              </div>
              {!n.isRead && (
                <AppButton size="sm" variant="bordered" onPress={() => markRead(n.id)}>
                  Mark Read
                </AppButton>
              )}
            </AppCard>
          ))}
        </div>
      )}

      {!loading && !error && (
        <PaginationBar
          page={page}
          pageSize={pageSize}
          totalItems={totalItems}
          itemLabel="notifications"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}
    </div>
  );
}
