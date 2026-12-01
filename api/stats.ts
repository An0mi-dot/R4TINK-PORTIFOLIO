import type { IncomingMessage, ServerResponse } from 'node:http';
import { createClient } from 'redis';

interface ApiRequest extends IncomingMessage {
  method?: string;
  body?: {
    password?: string;
    days?: number;
  };
}

interface ApiResponse extends ServerResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

function getDateBRT(daysAgo: number): string {
  const date = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD not configured' });
  }

  const password = req.body?.password ?? '';
  if (password !== adminPassword) {
    return res.status(401).json({ error: 'Senha inválida' });
  }

  const redisUrl = process.env.REDIS_URL || process.env.STORAGE_URL;
  if (!redisUrl) {
    return res.status(500).json({ error: 'Redis URL not configured' });
  }

  const requestedDays = Number(req.body?.days ?? 14);
  const daysCount = Math.max(1, Math.min(365, Number.isFinite(requestedDays) ? Math.floor(requestedDays) : 14));

  const client = createClient({ url: redisUrl });

  try {
    await client.connect();

    const dateLabels: string[] = [];
    for (let i = daysCount - 1; i >= 0; i--) {
      dateLabels.push(getDateBRT(i));
    }

    const keys = [
      'r4tink:visits:total',
      'r4tink:visits:unique',
      'r4tink:visits:repeat',
      'r4tink:visits:source:discord',
      'r4tink:visits:source:x',
      'r4tink:visits:source:direto',
      'r4tink:visits:source:outros',
      ...dateLabels.map((d) => `r4tink:visits:day:${d}`),
    ];
    const values = await client.mGet(keys);

    const total = Number(values[0] ?? 0);
    const unique = Number(values[1] ?? 0);
    const repeat = Number(values[2] ?? 0);
    const sources = {
      discord: Number(values[3] ?? 0),
      x: Number(values[4] ?? 0),
      direto: Number(values[5] ?? 0),
      outros: Number(values[6] ?? 0),
    };
    const days = dateLabels.map((date, idx) => ({
      date,
      count: Number(values[idx + 7] ?? 0),
    }));

    const today = days[days.length - 1]?.count ?? 0;
    const periodTotal = days.reduce((acc, item) => acc + item.count, 0);

    return res.status(200).json({
      total,
      unique,
      repeat,
      today,
      periodTotal,
      daysCount,
      sources,
      days,
    });
  } catch (err) {
    console.error('Stats fetch error:', err);
    return res.status(500).json({ error: 'Failed to load stats' });
  } finally {
    if (client.isOpen) {
      await client.quit().catch(() => {});
    }
  }
}
