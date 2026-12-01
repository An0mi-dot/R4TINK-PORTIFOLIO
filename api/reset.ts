import type { IncomingMessage, ServerResponse } from 'node:http';
import { createClient } from 'redis';

interface ApiRequest extends IncomingMessage {
  method?: string;
  body?: {
    password?: string;
  };
}

interface ApiResponse extends ServerResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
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

  const client = createClient({ url: redisUrl });

  try {
    await client.connect();
    const keys = await client.keys('r4tink:visits:*');
    if (keys.length > 0) {
      await client.del(keys);
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Reset error:', err);
    return res.status(500).json({ error: 'Failed to reset stats' });
  } finally {
    if (client.isOpen) {
      await client.quit().catch(() => {});
    }
  }
}
