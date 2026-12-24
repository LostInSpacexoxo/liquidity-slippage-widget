import test from 'node:test';
import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
import { setImmediate as settle } from 'node:timers/promises';
import { makeFixture } from '../dist/fixture.js';
import { compare } from '../dist/index.js';

const code = await readFile(new URL('../public/embed.js', import.meta.url), 'utf8');
function page(search, fetch) {
  const { document } = parseHTML(
    '<html><body><script src="https://widgets.example/tools/embed.js"></script></body></html>',
  );
  const script = document.querySelector('script');
  Object.defineProperty(document, 'currentScript', { value: script });
  Object.defineProperty(document, 'baseURI', { value: 'https://host.example/' });
  script.setAttribute('src', script.getAttribute('src') + search);
  const timers = new Map();
  vm.runInNewContext(code, {
    document,
    URL,
    URLSearchParams,
    AbortController,
    fetch,
    setTimeout: (fn, ms) => {
      const id = Symbol();
      timers.set(id, { fn, ms });
      return id;
    },
    clearTimeout: (id) => timers.delete(id),
  });
  return { root: document.querySelector('liquidity-slippage-widget').shadowRoot, timers };
}
const button = (root, text) =>
  [...root.querySelectorAll('button')].find((el) => el.textContent === text);
test('Shadow DOM renders and recomputes static controls with one fixture request', async () => {
  const paths = [];
  const { root, timers } = page('?static=1&theme=light', async (url) => {
    paths.push(url.href);
    return { ok: true, json: async () => makeFixture() };
  });
  await settle();
  assert.deepEqual(paths, ['https://widgets.example/tools/fixture.json']);
  assert.equal(root.querySelectorAll('table').length, 2);
  assert.equal(root.querySelectorAll('.line i').length, 12);
  button(root, 'Dark theme').click();
  assert.equal(root.querySelector('main').dataset.theme, 'dark');
  button(root, 'Sell').click();
  assert.equal(root.querySelectorAll('table').length, 1);
  button(root, '$250k').click();
  await settle();
  assert.match(root.textContent ?? root.querySelector('main').textContent, /Partial/);
  button(root, 'Perp').click();
  await settle();
  assert.match(root.querySelector('.mono').textContent, /PERP/);
  const select = root.querySelector('select');
  select.querySelector('option[value=ETH]').selected = true;
  select.onchange();
  await settle();
  assert.match(root.querySelector('.mono').textContent, /ETH/);
  const input = root.querySelector('[aria-label="Custom USD amount"]');
  input.value = '1';
  input.onchange();
  await settle();
  assert.equal(root.querySelector('td.warning'), null);
  assert.equal(root.querySelectorAll('.badge').length, 1);
  assert.equal(paths.length, 1);
  assert.equal(timers.size, 0);
});
test('live mode polls, drops stale responses and treats venue errors as text', async () => {
  const responses = [];
  const { root, timers } = page(
    '?refresh-ms=2000&venues=htx',
    (url) => new Promise((resolve) => responses.push({ url, resolve })),
  );
  button(root, 'Perp').click();
  assert.equal(responses[1].url.searchParams.get('market'), 'perp');
  const current = await compare({ fixture: true, market: 'perp', venues: 'htx' });
  current.errors.push({ venue: 'gateio', message: '<img src=x>' });
  responses[1].resolve({ ok: true, json: async () => current });
  await settle();
  responses[0].resolve({ ok: true, json: async () => ({}) });
  await settle();
  assert.equal(root.querySelector('img'), null);
  assert.match(root.querySelector('p.warning').textContent, /<img/);
  assert.equal([...timers.values()][0].ms, 2000);
  root.querySelector('[aria-label="Refresh interval in milliseconds"]').value = '0';
  root.querySelector('[aria-label="Refresh interval in milliseconds"]').onchange();
  responses[2].resolve({ ok: true, json: async () => current });
  await settle();
  assert.equal(timers.size, 0);
});
