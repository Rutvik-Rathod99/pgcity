'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppInput,
  AppModal,
  AppStatusChip,
  AppTextarea,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  notify,
  type CommunityQAModel,
  type PagedResult,
} from '@pgcity/shared';
import { BadgeCheck, HelpCircle, MessageSquarePlus, ThumbsUp } from 'lucide-react';

export default function CommunityQAPage() {
  const [items, setItems] = React.useState<CommunityQAModel[]>([]);
  const [totalItems, setTotalItems] = React.useState(0);
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(5);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const [askOpen, setAskOpen] = React.useState(false);
  const [question, setQuestion] = React.useState('');
  const [pgName, setPgName] = React.useState('General Ahmedabad PGs');
  const [asker, setAsker] = React.useState('Yuvraj Mehta');
  const [submitting, setSubmitting] = React.useState(false);

  const [replyTargetId, setReplyTargetId] = React.useState<string | null>(null);
  const [replyText, setReplyText] = React.useState('');

  const loadQA = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        page: String(page),
        pageSize: String(pageSize),
      });
      const res = await fetch(`/api/community?${qs.toString()}`, { cache: 'no-store' });
      const json = (await res.json()) as { data?: PagedResult<CommunityQAModel>; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to load Community Q&A');
      setItems(json.data.items);
      setTotalItems(json.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch Q&A board');
    } finally {
      setLoading(false);
    }
  }, [page, pageSize]);

  React.useEffect(() => {
    loadQA();
  }, [loadQA]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'question', question, pgName, asker }),
      });
      const json = (await res.json()) as { data?: CommunityQAModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to post question');
      setAskOpen(false);
      setQuestion('');
      notify.success('Question Published', 'Visible to residents and verified PGCity staff.');
      loadQA();
    } catch (err) {
      notify.error('Post Error', err instanceof Error ? err.message : 'Check input length');
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpvote = async (questionId: string) => {
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'upvote', questionId }),
      });
      const json = (await res.json()) as { data?: CommunityQAModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to upvote');
      setItems((prev) => prev.map((q) => (q.id === questionId ? json.data! : q)));
    } catch (err) {
      notify.error('Upvote Error', err instanceof Error ? err.message : 'Try again');
    }
  };

  const handleReply = async (questionId: string) => {
    if (!replyText.trim()) return;
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'answer',
          questionId,
          text: replyText.trim(),
          responder: asker || 'Resident Member',
          isStaff: false,
        }),
      });
      const json = (await res.json()) as { data?: CommunityQAModel; error?: string };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to post reply');
      setItems((prev) => prev.map((q) => (q.id === questionId ? json.data! : q)));
      setReplyTargetId(null);
      setReplyText('');
      notify.success('Reply Saved');
    } catch (err) {
      notify.error('Reply Error', err instanceof Error ? err.message : 'Check message');
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student & Warden Community Q&A"
        subtitle="Ask candid questions about curfew policies, guest rules, meal spice levels, or locality commutes"
        actions={
          <AppButton
            color="primary"
            size="sm"
            startContent={<MessageSquarePlus className="w-4 h-4" />}
            onPress={() => setAskOpen(true)}
          >
            Ask Question
          </AppButton>
        }
      />

      {loading && <LoadingState label="Loading community threads..." />}
      {error && <ErrorState message={error} onRetry={loadQA} />}

      {!loading && !error && (
        <div className="space-y-4">
          {items.map((qa) => (
            <AppCard key={qa.id} className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-semibold px-2.5 py-0.5 rounded-full theme-soft-badge border">
                      {qa.pgName || 'General Ahmedabad'}
                    </span>
                    <span className="text-slate-500 dark:text-[#96A69B]">Asked by {qa.asker}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-[#F4F7F5] flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-[var(--theme-text)] shrink-0" />
                    {qa.question}
                  </h3>
                </div>

                <AppButton
                  size="sm"
                  variant="bordered"
                  startContent={<ThumbsUp className="w-3.5 h-3.5" />}
                  onPress={() => handleUpvote(qa.id)}
                >
                  {qa.upvotes}
                </AppButton>
              </div>

              {qa.answers.length > 0 && (
                <div className="space-y-2 pl-4 border-l-2 border-[rgba(var(--theme-primary-rgb),0.35)]">
                  {qa.answers.map((ans, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-[var(--app-radius-control)] bg-[var(--app-surface-subtle)] text-xs space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-800 dark:text-white">{ans.responder}</span>
                        {ans.isStaff && (
                          <AppStatusChip
                            label="Verified Staff"
                            color="success"
                            size="sm"
                            icon={<BadgeCheck className="w-3 h-3" />}
                          />
                        )}
                      </div>
                      <p className="text-slate-600 dark:text-[#B4C2B8] leading-relaxed">{ans.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {replyTargetId === qa.id ? (
                <div className="flex gap-2 pt-1">
                  <div className="flex-1">
                    <AppInput
                      aria-label="Write answer"
                      placeholder="Share first-hand advice..."
                      value={replyText}
                      onValueChange={setReplyText}
                    />
                  </div>
                  <AppButton size="sm" color="primary" onPress={() => handleReply(qa.id)}>
                    Post
                  </AppButton>
                  <AppButton size="sm" variant="bordered" onPress={() => setReplyTargetId(null)}>
                    Cancel
                  </AppButton>
                </div>
              ) : (
                <div>
                  <AppButton
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    onClick={() => {
                      setReplyTargetId(qa.id);
                      setReplyText('');
                    }}
                    className="text-xs font-semibold text-[var(--theme-text)] hover:underline"
                  >
                    + Add Community Reply
                  </AppButton>
                </div>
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
          itemLabel="questions"
          onPageChange={setPage}
          onPageSizeChange={(nextSize) => {
            setPageSize(nextSize);
            setPage(1);
          }}
        />
      )}

      <AppModal isOpen={askOpen} onClose={() => setAskOpen(false)} title="Ask the PGCity Community" size="lg">
        <form noValidate onSubmit={handleAsk} className="space-y-3.5">
          <AppInput label="Property or Topic" value={pgName} onValueChange={setPgName} />
          <AppInput label="Your Name" value={asker} onValueChange={setAsker} isRequired />
          <AppTextarea
            label="Your Question"
            placeholder="Ask about quiet study rooms, AC slab billing, visitor passes..."
            value={question}
            onValueChange={setQuestion}
            isRequired
            minRows={3}
          />
          <div className="flex justify-end gap-2 pt-2">
            <AppButton variant="bordered" onPress={() => setAskOpen(false)}>
              Cancel
            </AppButton>
            <AppButton type="submit" color="primary" isLoading={submitting}>
              Post Question
            </AppButton>
          </div>
        </form>
      </AppModal>
    </div>
  );
}
