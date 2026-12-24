import { createServer } from 'node:http';
import { compare } from './index.js';
import { normalize, type Options, type Report } from './core.js';
import { readAsset } from './assets.js';

interface ServerOptions extends Options {
  fixture?: boolean;
  ttlMs?: number;
  comparator?: typeof compare;
}
export function createWidgetServer(options: ServerOptions = {}) {
  const defaults = normalize(options);
  const comparator = options.comparator ?? compare;
  const pending = new Map<string, Promise<Report>>();
  const cache = new Map<string, { expires: number; value: Report }>();
  const ttl = options.ttlMs ?? 3000;
  return createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-store');
    const json = (status: number, data: unknown) =>
      res
        .writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' })
        .end(JSON.stringify(data));
    if (req.method === 'OPTIONS') {
      res.writeHead(204).end();
      return;
    }
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET, OPTIONS');
      json(405, { error: 'Use GET.' });
      return;
    }
    try {
      const url = new URL(req.url ?? '/', 'http://localhost');
      if (url.pathname === '/healthz') {
        json(200, { ok: true });
        return;
      }
      if (url.pathname === '/api/compare') {
        let query;
        try {
          const p = url.searchParams;
          query = normalize({
            symbol: p.get('symbol') ?? defaults.symbol,
            usd: p.get('usd') ?? defaults.usd,
            market: p.get('market') ?? defaults.market,
            venues: p.get('venues') ?? defaults.venues,
          });
        } catch (e) {
          json(400, { error: (e as Error).message });
          return;
        }
        const fixture = !!options.fixture || url.searchParams.get('static') === '1';
        const key = JSON.stringify([query, fixture]);
        const hit = cache.get(key);
        if (hit && hit.expires > Date.now()) {
          json(200, hit.value);
          return;
        }
        let work = pending.get(key);
        if (!work) {
          work = comparator({ ...query, fixture })
            .then((value) => {
              if (cache.size >= 256) cache.delete(cache.keys().next().value!);
              cache.set(key, { value, expires: Date.now() + ttl });
              return value;
            })
            .finally(() => pending.delete(key));
          pending.set(key, work);
        }
        json(200, await work);
        return;
      }
      const name = url.pathname === '/' ? 'embed.html' : url.pathname.slice(1);
      if (name !== 'embed.js' && name !== 'embed.html' && name !== 'fixture.json') {
        json(404, { error: 'Unknown route.' });
        return;
      }
      const mime = {
        'embed.js': 'text/javascript',
        'embed.html': 'text/html',
        'fixture.json': 'application/json',
      }[name];
      const contents = await readAsset(name, defaults, !!options.fixture);
      res.writeHead(200, { 'Content-Type': mime + '; charset=utf-8' }).end(contents);
    } catch {
      json(500, { error: 'Unable to serve the request.' });
    }
  });
}
