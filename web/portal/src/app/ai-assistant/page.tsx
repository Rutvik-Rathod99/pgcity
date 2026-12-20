'use client';

import React from 'react';
import {
  AppButton,
  AppCard,
  AppInput,
  PGPropertyCard,
  PageHeader,
  notify,
  type PGModel,
} from '@pgcity/shared';
import { Bot, Send, Sparkles } from 'lucide-react';
import { useCompare } from '@/context/CompareContext';

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  recommendedPGs?: PGModel[];
  provider?: string;
}

const QUICK_PROMPTS = [
  'Best Girls PG near CEPT Navrangpura under ₹9,000',
  'AC Boys PG near Nirma University SG Highway',
  'Co-Living studio for intern in Prahlad Nagar',
  'Compare pure veg tiffin options available now',
];

export default function AiAdvisorPage() {
  const { isComparing, toggleCompare } = useCompare();
  const [turns, setTurns] = React.useState<ChatTurn[]>([
    {
      id: 'intro',
      role: 'assistant',
      text: 'Hello! I am PGCity AI Advisor connected live to our verified Ahmedabad PostgreSQL PG catalog. Tell me your college/office zone, monthly budget, and food or AC preference!',
    },
  ]);
  const [input, setInput] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || sending) return;
    setSending(true);

    const userTurn: ChatTurn = { id: `u_${Date.now()}`, role: 'user', text: clean };
    const nextTurns = [...turns, userTurn];
    setTurns(nextTurns);
    setInput('');

    try {
      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: nextTurns.slice(-6).map((t) => ({ role: t.role, content: t.text })),
        }),
      });
      const json = (await res.json()) as {
        data?: { reply: string; recommendedPGs: PGModel[]; provider: string };
        error?: string;
      };
      if (!res.ok || !json.data) throw new Error(json.error || 'Advisor failed to respond');

      setTurns((prev) => [
        ...prev,
        {
          id: `a_${Date.now()}`,
          role: 'assistant',
          text: json.data!.reply,
          recommendedPGs: json.data!.recommendedPGs,
          provider: json.data!.provider,
        },
      ]);
    } catch (err) {
      notify.error('AI Advisor Error', err instanceof Error ? err.message : 'Please try again');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="PGCity Smart AI Stay Advisor"
        subtitle="Real-time PostgreSQL catalog reasoning — zero hallucinated prices or unverified listings"
      />

      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((qp) => (
          <AppButton
            key={qp}
            type="button"
            variant="unstyled"
            size="unstyled"
            onClick={() => sendPrompt(qp)}
            className="px-3 py-1.5 rounded-full text-xs font-semibold theme-soft-badge border hover:opacity-90 transition-opacity"
          >
            <Sparkles className="w-3 h-3 inline mr-1" />
            {qp}
          </AppButton>
        ))}
      </div>

      <AppCard className="p-4 sm:p-5 space-y-4">
        <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
          {turns.map((turn) => (
            <div
              key={turn.id}
              className={`space-y-3 ${turn.role === 'user' ? 'flex flex-col items-end' : ''}`}
            >
              <div
                className={`max-w-3xl rounded-[var(--app-radius-card)] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  turn.role === 'user'
                    ? 'text-white shadow-sm'
                    : 'bg-[var(--app-surface-subtle)] border border-[var(--app-glass-border)] text-slate-800 dark:text-[#F4F7F5]'
                }`}
                style={turn.role === 'user' ? { background: 'var(--theme-gradient)' } : undefined}
              >
                {turn.role === 'assistant' && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[var(--theme-text)] mb-1">
                    <Bot className="w-3.5 h-3.5" />
                    PGCity AI ({turn.provider || 'live catalog'})
                  </div>
                )}
                {turn.text}
              </div>

              {turn.recommendedPGs && turn.recommendedPGs.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full">
                  {turn.recommendedPGs.map((pg) => (
                    <PGPropertyCard
                      key={turn.id + pg.id}
                      pg={pg}
                      href={`/pg/${pg.id}`}
                      isComparing={isComparing(pg.id)}
                      onToggleCompare={toggleCompare}
                      ctaLabel="Inspect"
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="pt-3 border-t border-[var(--app-glass-border)] flex gap-2 items-center"
        >
          <div className="flex-1">
            <AppInput
              aria-label="Ask PGCity AI"
              placeholder="Ask about Navrangpura rent, CEPT distance, pure veg food, AC sharing..."
              value={input}
              onValueChange={setInput}
            />
          </div>
          <AppButton type="submit" color="primary" isLoading={sending} startContent={<Send className="w-4 h-4" />}>
            Ask
          </AppButton>
        </form>
      </AppCard>
    </div>
  );
}
