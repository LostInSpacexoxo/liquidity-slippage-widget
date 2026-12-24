import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { createWidgetServer } from '../dist/server.js';
import { compare } from '../dist/index.js';

async function listen(t, options) {
  const server = createWidgetServer(options);
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return 'http://127.0.0.1:' + server.address().port;
}
test('coalesces canonical queries, caches results, expires and separates keys', async (t) => {
  let calls = 0;
  const origin = await listen(t, {
    ttlMs: 100,
    comparator: async (options) => {
      calls++;
      await delay(15);
      return compare({ ...options, fixture: true });
    },
  });
  const get = (path) => fetch(origin + '/api/compare' + path).then((r) => r.json());
  const paths = ['?venues=htx,kraken&usd=100', '?venues=kraken,htx&usd=100.00'];
  const [a, b] = await Promise.all(paths.map(get));
  assert.deepEqual(a, b);
  assert.equal(calls, 1);
  assert.deepEqual(await get(paths[0]), a);
  assert.equal(calls, 1);
  await get(paths[0] + '&market=perp');
  assert.equal(calls, 2);
  await delay(110);
  await get(paths[1]);
  assert.equal(calls, 3);
});
test('serves assets, defaults, CORS and validation', async (t) => {
  const origin = await listen(t, { fixture: true, symbol: 'SOL', market: 'perp' });
  for (const [path, content] of [
    ['/', '<!doctype html>'],
    ['/embed.html', 'data-page'],
    ['/embed.js', 'attachShadow'],
    ['/fixture.json', 'SOL/perp'],
    ['/healthz', '"ok":true'],
  ]) {
    const res = await fetch(origin + path);
    assert.equal(res.headers.get('access-control-allow-origin'), '*');
    assert.ok((await res.text()).includes(content));
  }
  const res = await fetch(origin + '/api/compare?venues=htx');
  const data = await res.json();
  assert.equal(data.symbol, 'SOL');
  assert.equal(data.market, 'perp');
  assert.equal(data.rows.length, 1);
  for (const query of ['usd=-1', 'market=option', 'venues=nope', 'symbol=<tag>']) {
    assert.equal((await fetch(origin + '/api/compare?' + query)).status, 400);
  }
  assert.equal((await fetch(origin + '/missing')).status, 404);
  assert.equal((await fetch(origin + '/api/compare', { method: 'OPTIONS' })).status, 204);
  assert.equal((await fetch(origin + '/api/compare', { method: 'POST' })).status, 405);
});
test('a failed comparator releases the in-flight entry for retry', async (t) => {
  let calls = 0;
  const origin = await listen(t, {
    comparator: async () => {
      if (++calls === 1) throw Error('unavailable');
      return compare({ fixture: true });
    },
  });
  assert.equal((await fetch(origin + '/api/compare')).status, 500);
  assert.equal((await fetch(origin + '/api/compare')).status, 200);
});
