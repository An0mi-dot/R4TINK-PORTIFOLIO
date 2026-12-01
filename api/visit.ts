import { createHash } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createClient } from 'redis';

interface ApiRequest extends IncomingMessage {
  method?: string;
  body?: {
    source?: string;
  };
}

interface ApiResponse extends ServerResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

const VALID_SOURCES = new Set(['discord', 'x', 'direto', 'outros']);

function getTodayBRT(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function getClientIp(req: ApiRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') {
    return forwarded.split(',')[0]?.trim() ?? '';
  }
  return '';
}

function getVisitorFingerprint(req: ApiRequest, ip: string): string {
  const ua = typeof req.headers['user-agent'] === 'string' ? req.headers['user-agent'] : 'unknown';
  const raw = `${ip || 'no-ip'}::${ua}`;
  return createHash('sha256').update(raw).digest('hex').slice(0, 16);
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ignoredIps = (process.env.IGNORED_IPS || '')
    .split(',')
    .map((ip) => ip.trim())
    .filter(Boolean);
  const clientIp = getClientIp(req);
  if (clientIp && ignoredIps.includes(clientIp)) {
    return res.status(200).json({ ok: true, ignored: true });
  }

  const redisUrl = process.env.REDIS_URL || process.env.STORAGE_URL;
  if (!redisUrl) {
    return res.status(500).json({ error: 'Redis URL not configured' });
  }

  const rawSource = String(req.body?.source ?? 'direto').toLowerCase();
  const source = VALID_SOURCES.has(rawSource) ? rawSource : 'direto';
  const fingerprint = getVisitorFingerprint(req, clientIp);

  const client = createClient({ url: redisUrl });

  try {
    await client.connect();
    const today = getTodayBRT();

    // sAdd returns 1 if this visitor fingerprint is new, 0 if they already visited before
    const isNewVisitor = await client.sAdd('r4tink:visits:unique_set', fingerprint);

    const tasks: Array<Promise<unknown>> = [
      client.incr('r4tink:visits:total'),
      client.incr(`r4tink:visits:day:${today}`),
      client.incr(`r4tink:visits:source:${source}`),
    ];

    if (isNewVisitor === 1) {
      tasks.push(client.incr('r4tink:visits:unique'));
    } else {
      tasks.push(client.incr('r4tink:visits:repeat'));
    }

    const [total, todayCount] = (await Promise.all(tasks)) as [number, number, ...unknown[]];

    return res.status(200).json({
      ok: true,
      total,
      today: todayCount,
      source,
      isRepeat: isNewVisitor === 0,
    });
  } catch (err) {
    console.error('Visit tracking error:', err);
    return res.status(500).json({ error: 'Failed to record visit' });
  } finally {
    if (client.isOpen) {
      await client.quit().catch(() => {});
    }
  }
}
