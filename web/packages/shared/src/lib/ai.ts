import fs from 'node:fs';
import path from 'node:path';
import { listPGs } from '../db/repository';
import type { PGModel } from '../types/pgcity';

function readEnvValue(key: string): string {
  if (process.env[key]) return process.env[key] ?? '';
  const candidates = [
    path.resolve(process.cwd(), '.env'),
    path.resolve(process.cwd(), '..', '.env'),
    path.resolve(process.cwd(), '..', '..', '.env'),
  ];
  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      if (trimmed.slice(0, eq).trim() === key) {
        return trimmed.slice(eq + 1).trim();
      }
    }
  }
  return '';
}

function scorePgForQuery(pg: PGModel, query: string): number {
  const q = query.toLowerCase();
  let score = pg.isVerified ? 5 : 0;

  if (q.includes('girl') || q.includes('women') || q.includes('female') || q.includes('hl')) {
    score += pg.type === 'girls' ? 20 : pg.type === 'coLiving' ? 6 : -10;
  }
  if (q.includes('boy') || q.includes('male')) {
    score += pg.type === 'boys' ? 20 : pg.type === 'coLiving' ? 6 : -10;
  }
  if (q.includes('co-liv') || q.includes('coliv') || q.includes('studio') || q.includes('intern')) {
    score += pg.type === 'coLiving' ? 20 : 0;
  }
  if (q.includes(pg.locality.toLowerCase())) score += 25;
  if (q.includes('nirma') || q.includes('sg highway') || q.includes('got') || q.includes('chharodi')) {
    if (pg.locality.toLowerCase().includes('sg highway') || pg.locality.toLowerCase().includes('chharodi')) score += 22;
  }
  if (q.includes('cept') || q.includes('navrangpura') || q.includes('ld') || q.includes('gujarat university')) {
    if (pg.locality.toLowerCase().includes('navrangpura')) score += 22;
  }
  if (q.includes('ac') && pg.amenities.some((a) => a.toLowerCase() === 'ac')) score += 12;
  if ((q.includes('veg') || q.includes('food') || q.includes('tiffin')) && pg.foodOption.toLowerCase().includes('veg')) {
    score += 10;
  }
  const budgetMatch = q.match(/(\d{4,5})/);
  if (budgetMatch) {
    const budget = Number(budgetMatch[1]);
    if (pg.monthlyRent <= budget) score += 15;
    else score -= 8;
  }
  if (q.includes('budget') || q.includes('cheap') || q.includes('affordable')) {
    score += Math.max(0, 15 - Math.floor((pg.monthlyRent - 7000) / 1000));
  }
  if (pg.availability === 'available') score += 4;
  return score;
}

export async function generatePgAssistantReply(
  userMessage: string,
  history: Array<{ role: 'user' | 'assistant'; content: string }> = []
): Promise<{ reply: string; recommendedPGs: PGModel[]; provider: 'groq' | 'postgres-matcher' }> {
  const allPGs = await listPGs({ sort: 'recommended' });
  const ranked = [...allPGs]
    .map((pg) => ({ pg, score: scorePgForQuery(pg, userMessage) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.pg);

  const apiKey = readEnvValue('GROQ_API_KEY');
  const model = readEnvValue('GROQ_MODEL') || 'llama-3.3-70b-versatile';
  const baseUrl = (readEnvValue('GROQ_BASE_URL') || 'https://api.groq.com/openai/v1').replace(/\/$/, '');

  if (apiKey && !apiKey.includes('your_') && !apiKey.includes('placeholder')) {
    try {
      const catalogContext = allPGs
        .map(
          (pg) =>
            `- [${pg.id}] ${pg.name} | Type: ${pg.type} | Locality: ${pg.locality} (${pg.distanceKm} km from hub) | Rent: ₹${pg.monthlyRent}/mo | Deposit: ₹${pg.securityDeposit} | Sharing: ${pg.sharingType} | Food: ${pg.foodOption} | Availability: ${pg.availability} | Amenities: ${pg.amenities.join(', ')}`
        )
        .join('\n');

      const response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.35,
          max_tokens: 450,
          messages: [
            {
              role: 'system',
              content:
                `You are PGCity AI Advisor for verified PG accommodations in Ahmedabad. Recommend ONLY properties present in the live PostgreSQL catalog below. Never invent rents, rules, or phone numbers.\n\nLIVE CATALOG:\n${catalogContext}`,
            },
            ...history.slice(-6),
            { role: 'user', content: userMessage },
          ],
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          return { reply: content, recommendedPGs: ranked, provider: 'groq' };
        }
      }
    } catch {
      // Fall through cleanly to PostgreSQL catalog matcher response when remote inference is unreachable
    }
  }

  if (ranked.length === 0) {
    return {
      reply:
        'There are currently no published PGs matching your catalog query. Ask the Admin Portal to publish new verified accommodations.',
      recommendedPGs: [],
      provider: 'postgres-matcher',
    };
  }

  const summaryLines = ranked
    .map(
      (pg, index) =>
        `${index + 1}. **${pg.name}** (${pg.locality}) — ₹${pg.monthlyRent.toLocaleString('en-IN')}/mo • ${pg.sharingType} • ${pg.foodOption} (${pg.availability})`
    )
    .join('\n');

  return {
    reply: `Based on live PGCity PostgreSQL inventory (${allPGs.length} published properties), here are your best verified matches:\n\n${summaryLines}\n\nOpen any recommended card below to calculate true move-in rent, unlock direct warden contact, or submit an enrollment request.`,
    recommendedPGs: ranked,
    provider: 'postgres-matcher',
  };
}
