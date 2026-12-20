'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppInput,
  AppStatusChip,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  notify,
  type CommunityQAModel,
  type PagedResult,
  type RoommateModel,
} from '@pgcity/shared';
import { BadgeCheck, Send, Trash2 } from 'lucide-react';

export default function AdminCommunityModerationPage() {
  const [qaList, setQaList] = React.useState<CommunityQAModel[]>([]);
  const [qaTotal, setQaTotal] = React.useState(0);
  const [qaPage, setQaPage] = React.useState(1);
  const [qaPageSize, setQaPageSize] = React.useState(5);
  const [roommates, setRoommates] = React.useState<RoommateModel[]>([]);
  const [rmTotal, setRmTotal] = React.useState(0);
  const [rmPage, setRmPage] = React.useState(1);
  const [rmPageSize, setRmPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [replyDrafts, setReplyDrafts] = React.useState<Record<string, string>>({});

  const loadData = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        qaPage: String(qaPage),
        qaPageSize: String(qaPageSize),
        rmPage: String(rmPage),
        rmPageSize: String(rmPageSize),
      });
      const res = await fetch(`/api/community?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as {
        data?: { qa: PagedResult<CommunityQAModel>; roommates: PagedResult<RoommateModel> };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load moderation feeds');
      setQaList(json.data.qa.items);
      setQaTotal(json.data.qa.totalItems);
      setRoommates(json.data.roommates.items);
      setRmTotal(json.data.roommates.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to moderation database');
    } finally {
      setLoading(false);
    }
  }, [qaPage, qaPageSize, rmPage, rmPageSize]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const sendStaffReply = async (questionId: string) => {
    const text = (replyDrafts[questionId] || '').trim();
    if (!text) return;
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId,
          text,
          responder: 'PGCity Operations Staff',
          isStaff: true,
        }),
      });
      const json = (await res.json()) as { data?: CommunityQAModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to post official answer');
      setQaList((prev) => prev.map((q) => (q.id === questionId ? json.data! : q)));
      setReplyDrafts((prev) => ({ ...prev, [questionId]: '' }));
      notify.success('Verified Staff Reply Added', 'Synced with Student WebPortal Q&A.');
    } catch (err) {
      notify.error('Reply Error', err instanceof Error ? err.message : 'Try again');
    }
  };

  const removeRoommate = async (id: string, name: string) => {
    try {
      const res = await fetch(`/api/roommates/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      notify.info('Roommate Card Removed', `${name}'s listing archived.`);
      loadData();
    } catch (err) {
      notify.error('Moderation Failed', err instanceof Error ? err.message : 'Try again');
    }
  };

  if (loading) return <LoadingState label="Loading Q&A & roommate moderation feeds..." />;
  if (error) return <ErrorState message={error} onRetry={loadData} />;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Staff Q&A Desk & Roommate Moderation"
        subtitle="Publish verified staff answers and moderate public student roommate listings"
      />

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5]">
          Student Community Questions ({qaTotal})
        </h2>
        <div className="space-y-4">
          {qaList.map((qa) => (
            <AppCard key={qa.id} className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full theme-soft-badge border">
                    {qa.pgName || 'General Ahmedabad'}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5] mt-1">
                    {qa.question}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#96A69B]">
                    Asked by {qa.asker} • {qa.upvotes} upvotes
                  </p>
                </div>
              </div>

              {qa.answers.map((ans, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] text-xs space-y-1"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-bold">{ans.responder}</span>
                    {ans.isStaff && (
                      <AppStatusChip
                        label="Staff Verified"
                        color="success"
                        size="sm"
                        icon={<BadgeCheck className="w-3 h-3" />}
                      />
                    )}
                  </div>
                  <p className="text-slate-600 dark:text-[#B4C2B8]">{ans.text}</p>
                </div>
              ))}

              <div className="flex gap-2 pt-1">
                <div className="flex-1">
                  <AppInput
                    aria-label="Official staff answer"
                    placeholder="Write verified staff clarification..."
                    value={replyDrafts[qa.id] || ''}
                    onValueChange={(v) => setReplyDrafts((prev) => ({ ...prev, [qa.id]: v }))}
                  />
                </div>
                <AppButton
                  size="sm"
                  color="primary"
                  startContent={<Send className="w-3.5 h-3.5" />}
                  onPress={() => sendStaffReply(qa.id)}
                >
                  Post Staff Answer
                </AppButton>
              </div>
            </AppCard>
          ))}
        </div>
        <PaginationBar
          page={qaPage}
          pageSize={qaPageSize}
          totalItems={qaTotal}
          itemLabel="questions"
          onPageChange={setQaPage}
          onPageSizeChange={(nextSize) => {
            setQaPageSize(nextSize);
            setQaPage(1);
          }}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-[#F4F7F5]">
          Active Roommate Board ({rmTotal})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {roommates.map((rm) => (
            <AppCard key={rm.id} className="p-4 flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-[#F4F7F5] truncate">
                  {rm.fullName} ({rm.gender}, {rm.age})
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#96A69B] truncate">
                  {rm.collegeOrCompany} • {rm.targetLocality}
                </p>
                <p className="text-xs text-slate-600 dark:text-[#B4C2B8] line-clamp-2">{rm.bio}</p>
              </div>
              <AppButton
                isIconOnly
                size="sm"
                variant="flat"
                color="danger"
                onPress={() => removeRoommate(rm.id, rm.fullName)}
                title="Remove post"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </AppButton>
            </AppCard>
          ))}
        </div>
        <PaginationBar
          page={rmPage}
          pageSize={rmPageSize}
          totalItems={rmTotal}
          itemLabel="profiles"
          onPageChange={setRmPage}
          onPageSizeChange={(nextSize) => {
            setRmPageSize(nextSize);
            setRmPage(1);
          }}
        />
      </section>
    </div>
  );
}
