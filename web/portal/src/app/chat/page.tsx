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
  SelectItem,
  notify,
  type ChatMessageModel,
  type PGModel,
} from '@pgcity/shared';
import { MessageSquare, Send } from 'lucide-react';

function ChatContent() {
  const sp = useSearchParams();
  const initialPgId = sp.get('pgId') || '';

  const [pgs, setPgs] = React.useState<PGModel[]>([]);
  const [selectedPgId, setSelectedPgId] = React.useState(initialPgId);
  const [messages, setMessages] = React.useState<ChatMessageModel[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [text, setText] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const loadThreads = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [pgRes, msgRes] = await Promise.all([
        fetch('/api/pgs', { cache: 'no-store' }),
        fetch('/api/chats', { cache: 'no-store' }),
      ]);
      const pgJson = (await pgRes.json()) as { data?: PGModel[]; error?: string };
      const msgJson = (await msgRes.json()) as { data?: ChatMessageModel[]; error?: string };
      if (!pgRes.ok || !pgJson.data) throw new Error(pgJson.error || 'Failed to load properties');
      if (!msgRes.ok || !msgJson.data) throw new Error(msgJson.error || 'Failed to load chats');
      setPgs(pgJson.data);
      setMessages(msgJson.data);
      setSelectedPgId((prev) => prev || initialPgId || pgJson.data?.[0]?.id || '');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect to chat database');
    } finally {
      setLoading(false);
    }
  }, [initialPgId]);

  React.useEffect(() => {
    loadThreads();
  }, [loadThreads]);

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
      setMessages((prev) => [...prev, json.data!.userMessage, json.data!.replyMessage]);
      setText('');
    } catch (err) {
      notify.error('Chat Error', err instanceof Error ? err.message : 'Unable to send message');
    } finally {
      setSending(false);
    }
  };

  const activeMessages = messages.filter((m) => m.pgId === selectedPgId);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Direct Warden & Landlord Messaging"
        subtitle="Zero-spam verified property threads stored inside shared PostgreSQL"
      />

      {loading && <LoadingState label="Loading verified messaging threads..." />}
      {error && <ErrorState message={error} onRetry={loadThreads} />}

      {!loading && !error && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4 space-y-2">
            <AppSelect
              label="Active PG Thread"
              selectedKeys={selectedPgId ? new Set([selectedPgId]) : new Set()}
              onSelectionChange={(keys) => {
                const v = Array.from(keys)[0];
                if (v) setSelectedPgId(String(v));
              }}
            >
              {pgs.map((pg) => (
                <SelectItem key={pg.id}>{`${pg.name} (${pg.locality})`}</SelectItem>
              ))}
            </AppSelect>

            <div className="hidden lg:block space-y-2 pt-2">
              {pgs.map((pg) => (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => setSelectedPgId(pg.id)}
                  className={`w-full text-left p-3 rounded-[var(--app-radius-control)] border transition-colors ${
                    selectedPgId === pg.id
                      ? 'theme-soft-badge'
                      : 'app-glass-card border-[var(--app-glass-border)] hover:bg-[var(--app-surface-subtle)]'
                  }`}
                >
                  <p className="text-xs font-bold truncate">{pg.name}</p>
                  <p className="text-[11px] opacity-75 truncate">{pg.locality}</p>
                </button>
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
