'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  AppButton,
  AppCard,
  AppInput,
  AppSelect,
  ErrorState,
  LoadingState,
  PageHeader,
  PaginationBar,
  SelectItem,
  notify,
  type ChatMessageModel,
  type PGModel,
  type PagedResult,
} from '@pgcity/shared';
import { MessageSquare, Send } from 'lucide-react';

function ChatContent() {
  const sp = useSearchParams();
  const initialPgId = sp.get('pgId') || '';

  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [selectedPgId, setSelectedPgId] = React.useState(initialPgId);
  const [messages, setMessages] = React.useState<ChatMessageModel[]>([]);
  const [msgTotalItems, setMsgTotalItems] = React.useState(0);
  const [msgPage, setMsgPage] = React.useState(1);
  const [msgPageSize, setMsgPageSize] = React.useState(20);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [text, setText] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const loadPGs = React.useCallback(async () => {
    try {
      const pgRes = await fetch('/api/pgs?page=1&pageSize=200', { cache: 'no-store' });
      const pgJson = (await pgRes.json()) as { data?: PagedResult<PGModel>; error?: string };
      if (!pgRes.ok || !pgJson.data) throw new Error(pgJson.error || 'Failed to load properties');
      setPgs(pgJson.data.items);
      setSelectedPgId((prev) => prev || initialPgId || pgJson.data?.items[0]?.id || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to chat database');
      setLoading(false);
    }
  }, [initialPgId]);

  const loadMessages = React.useCallback(async () => {
    if (!selectedPgId) return;
    setLoading(true);
    setError(null);
    try {
      const qs = new URLSearchParams({
        pgId: selectedPgId,
        page: String(msgPage),
        pageSize: String(msgPageSize),
      });
      const msgRes = await fetch(`/api/chats?${qs.toString()}`, { cache: 'no-store' });
      const msgJson = (await msgRes.json()) as { data?: PagedResult<ChatMessageModel>; error?: string };
      if (!msgRes.ok || !msgJson.data) throw new Error(msgJson.error || 'Failed to load chats');
      setMessages(msgJson.data.items);
      setMsgTotalItems(msgJson.data.totalItems);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to chat database');
    } finally {
      setLoading(false);
    }
  }, [msgPage, msgPageSize, selectedPgId]);

  React.useEffect(() => {
    loadPGs();
  }, [loadPGs]);

  React.useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !selectedPgId || sending) return;
    setSending(true);
    try {
      const res = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pgId: selectedPgId, text: text.trim() }),
      });
      const json = (await res.json()) as {
        data?: { userMessage: ChatMessageModel; replyMessage: ChatMessageModel };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Failed to send');
      setText('');
      await loadMessages();
    } catch (err) {
      notify.error('Chat Error', err instanceof Error ? err.message : 'Unable to send message');
    } finally {
      setSending(false);
    }
  };

  const activeMessages = messages;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Direct Warden & Landlord Messaging"
        subtitle="Zero-spam verified property threads stored inside shared PostgreSQL"
      />

      {loading && <LoadingState label="Loading verified messaging threads..." />}
      {error && <ErrorState message={error} onRetry={loadMessages} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4 space-y-2">
            <AppSelect
              label="Active PG Thread"
              selectedKeys={selectedPgId ? new Set([selectedPgId]) : new Set()}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0];
                if (v) {
                  setSelectedPgId(String(v));
                  setMsgPage(1);
                }
              }}
            >
              {pgs.map((pg) => (
                <SelectItem key={pg.id}>{`${pg.name} (${pg.locality})`}</SelectItem>
              ))}
            </AppSelect>

            <div className="hidden lg:block space-y-2 pt-2">
              {pgs.map((pg) => (
                <AppButton
                  key={pg.id}
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  onClick={() => {
                    setSelectedPgId(pg.id);
                    setMsgPage(1);
                  }}
                  className={`block w-full text-left p-3 rounded-[var(--app-radius-control)] border transition-colors ${
                    selectedPgId === pg.id
                      ? 'theme-soft-badge'
                      : 'app-glass-card border-[var(--app-glass-border)] hover:bg-[var(--app-surface-subtle)]'
                  }`}
                >
                  <p className="text-xs font-bold truncate">{pg.name}</p>
                  <p className="text-[11px] opacity-75 truncate">{pg.locality}</p>
                </AppButton>
              ))}
            </div>
          </div>

          <AppCard className="lg:col-span-8 p-5 space-y-4">
            <div className="space-y-3 min-h-[280px] max-h-[420px] overflow-y-auto pr-1">
              {activeMessages.length === 0 ? (
                <div className="py-12 text-center text-xs text-slate-500 dark:text-[#96A69B]">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  Start a conversation with the warden about room tours, deposit terms, or curfew policies.
                </div>
              ) : (
                activeMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-lg rounded-[var(--app-radius-card)] px-4 py-2.5 text-sm ${
                        msg.sender === 'user'
                          ? 'text-white'
                          : 'bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] text-slate-800 dark:text-[#F4F7F5]'
                      }`}
                      style={msg.sender === 'user' ? { background: 'var(--theme-gradient)' } : undefined}
                    >
                      <p>{msg.text}</p>
                      <p className="text-[10px] opacity-70 mt-1">
                        {msg.sender === 'landlord' ? `${msg.pgName} Warden` : 'You'} •{' '}
                        {new Date(msg.timestamp).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              noValidate
              onSubmit={handleSend}
              className="pt-3 border-t border-[var(--app-glass-border)] flex gap-2 items-center"
            >
              <div className="flex-1">
                <AppInput
                  aria-label="Message warden"
                  placeholder="Ask about visit hours, veg kitchen timings, or single-bed availability..."
                  value={text}
                  onValueChange={setText}
                />
              </div>
              <AppButton type="submit" color="primary" isLoading={sending} startContent={<Send className="w-4 h-4" />}>
                Send
              </AppButton>
            </form>
            <PaginationBar
              page={msgPage}
              pageSize={msgPageSize}
              totalItems={msgTotalItems}
              itemLabel="messages"
              onPageChange={setMsgPage}
              onPageSizeChange={(nextSize) => {
                setMsgPageSize(nextSize);
                setMsgPage(1);
              }}
            />
          </AppCard>
        </div>
      )}
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<LoadingState label="Opening chat hub..." />}>
      <ChatContent />
    </Suspense>
  );
}
