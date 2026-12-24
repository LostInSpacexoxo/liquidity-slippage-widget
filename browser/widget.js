import { D, normalize } from '../src/core.ts';
import { fromFixture } from '../src/fixture.ts';
import css from './widget.css';

const script = document.currentScript;
const source = new URL(script.src, document.baseURI);
const config = new URLSearchParams(Object.entries(JSON.parse(script.dataset.defaults || '{}')));
for (const [key, value] of Object.entries(script.dataset)) {
  config.set(
    key.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()),
    value,
  );
}
if (script.hasAttribute('data-page')) {
  for (const [key, value] of new URLSearchParams(location.search)) config.set(key, value);
}
for (const [key, value] of source.searchParams) config.set(key, value);

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function fmt(decimal, places = 2) {
  const d = new D(decimal);
  if (!d.isZero() && d.abs().lt(new D(10).pow(-places))) return d.toSignificantDigits(3).toString();
  return d.toFixed(places).replace(/\B(?=(\d{3})+\.)/g, ',');
}
const names = {
  gateio: 'Gate.io',
  kucoin: 'KuCoin',
  coinbase: 'Coinbase',
  hyperliquid: 'Hyperliquid',
  kraken: 'Kraken',
  htx: 'HTX',
};
const host = el('liquidity-slippage-widget');
if (script.parentElement === document.head) {
  if (document.body) document.body.prepend(host);
  else document.addEventListener('DOMContentLoaded', () => document.body.prepend(host), { once: true });
} else {
  script.before(host);
}
const root = host.attachShadow({ mode: 'open' });
const style = el('style', css);
const panel = el('main', undefined, 'panel');
root.append(style, panel);
panel.dataset.theme = config.get('theme') === 'light' ? 'light' : 'dark';
const header = el('header');
const mark = el('div', undefined, 'mark');
mark.setAttribute('aria-hidden', 'true');
mark.append(el('i'), el('i'), el('i'), el('i'));
const heading = el('div');
heading.append(
  el('h1', 'Liquidity comparator'),
  el('div', 'Cross-exchange order book analysis', 'subtitle'),
);
const theme = el('button', undefined, 'theme');
function themeLabel() {
  theme.textContent = panel.dataset.theme === 'dark' ? 'Light theme' : 'Dark theme';
}
themeLabel();
theme.onclick = () => {
  panel.dataset.theme = panel.dataset.theme === 'dark' ? 'light' : 'dark';
  themeLabel();
};
header.append(mark, heading, theme);

const controls = el('div', undefined, 'controls');
const status = el('div', undefined, 'status');
status.setAttribute('role', 'status');
const output = el('section');
panel.append(header, controls, status, output);
let query;
try {
  query = normalize(Object.fromEntries(config));
} catch (error) {
  status.textContent = error.message;
}
if (query) {
  if (host.isConnected) mount();
  else document.addEventListener('DOMContentLoaded', mount, { once: true });
}

function mount() {
  let side = ['buy', 'sell'].includes(config.get('side')) ? config.get('side') : 'both';
  let refresh = config.get('refresh-ms') ?? '10000';
  const refreshValid = (value) =>
    /^\d+$/.test(value) && (+value === 0 || (+value >= 1000 && +value <= 86400000));
  if (!refreshValid(refresh)) refresh = '10000';
  const fixture = config.get('static') === '1';
  let last,
    snapshot,
    timer,
    request = 0,
    controller;
  const syncers = [];
  function field(text, child) {
    const field = el('label', undefined, 'field');
    field.append(el('span', text, 'label'), child);
    controls.append(field);
  }
  function select(text, values, active, change) {
    const input = el('select');
    for (const [value, name] of values) {
      const opt = el('option', name);
      opt.value = value;
      if (value === active) opt.selected = true;
      input.append(opt);
    }
    input.onchange = () => change(input.value);
    field(text, input);
  }
  function group(title, choices, current, action) {
    const outer = el('div', undefined, 'field');
    const bar = el('div', undefined, 'group');
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', title);
    outer.append(el('span', title, 'label'), bar);
    controls.append(outer);
    for (const [value, name] of choices) {
      const button = el('button', name);
      button.onclick = () => action(value);
      syncers.push(() => button.setAttribute('aria-pressed', String(current() === value)));
      bar.append(button);
    }
    return bar;
  }
  const symbols = [...new Set([query.symbol, 'BTC', 'ETH', 'SOL'])];
  select(
    'Symbol',
    symbols.map((s) => [s, s]),
    query.symbol,
    (s) => {
      query.symbol = s;
      load();
    },
  );
  group(
    'Market',
    [
      ['spot', 'Spot'],
      ['perp', 'Perp'],
    ],
    () => query.market,
    (v) => {
      query.market = v;
      load();
    },
  );
  group(
    'Show',
    [
      ['both', 'Both'],
      ['buy', 'Buy'],
      ['sell', 'Sell'],
    ],
    () => side,
    (v) => {
      side = v;
      draw();
    },
  );
  const pills = group(
    'Order size · USD',
    [
      ['1000', '$1k'],
      ['10000', '$10k'],
      ['50000', '$50k'],
      ['250000', '$250k'],
    ],
    () => query.usd,
    (v) => {
      amount.value = v;
      query.usd = v;
      load();
    },
  );
  const amount = el('input');
  amount.type = 'number';
  amount.min = '0';
  amount.step = 'any';
  amount.value = query.usd;
  amount.setAttribute('aria-label', 'Custom USD amount');
  amount.onchange = () => {
    try {
      query.usd = normalize({ ...query, usd: amount.value }).usd;
      load();
    } catch (e) {
      invalidate(e.message);
    }
  };
  pills.append(amount);
  const poll = el('input');
  poll.type = 'number';
  poll.min = '0';
  poll.step = '1000';
  poll.value = refresh;
  poll.disabled = fixture;
  poll.setAttribute('aria-label', 'Refresh interval in milliseconds');
  poll.onchange = () => {
    if (!refreshValid(poll.value)) {
      invalidate('Refresh must be 0 or between 1,000 and 86,400,000 ms.');
      return;
    }
    refresh = poll.value;
    load();
  };
  field('Refresh · ms', poll);

  function invalidate(message) {
    ++request;
    controller?.abort();
    clearTimeout(timer);
    last = undefined;
    output.replaceChildren();
    status.textContent = message;
  }
  function draw() {
    for (const sync of syncers) sync();
    output.replaceChildren();
    if (!last) return;
    const sides = side === 'both' ? ['buy', 'sell'] : [side];
    const summary = el('div', undefined, 'summary');
    output.append(summary);
    for (const s of sides) {
      const ranking = last.rankings[s];
      const best = last.rows.find((r) => r.venue === ranking.best);
      const card = el('article', undefined, 'card ' + s);
      card.append(
        el('div', s === 'buy' ? '↗  Best buy' : '↘  Best sell', 'label'),
        el('strong', best ? names[best.venue] : 'No complete fill'),
        el('div', best ? '$' + fmt(best[s].vwap) + ' VWAP' : 'Insufficient visible depth', 'price'),
      );
      if (ranking.venues.length > 1)
        card.append(
          el('div', '$' + fmt(ranking.savingsUsd) + ' savings vs ' + names[ranking.worst], 'saving'),
        );
      summary.append(card);
    }
    for (const s of sides) renderTable(s);
    for (const error of last.errors)
      output.append(el('p', (names[error.venue] ?? error.venue) + ' · ' + error.message, 'warning'));
  }
  function renderTable(s) {
    const block = el('article', undefined, 'results ' + s);
    const title = el('div', undefined, 'section-head');
    title.append(
      el('h2', s === 'buy' ? 'Buy execution' : 'Sell execution'),
      el('span', last.symbol + ' / ' + last.market.toUpperCase(), 'mono'),
    );
    const scroll = el('div', undefined, 'scroll');
    const table = el('table');
    const heads = el('tr');
    for (const label of [
      'Venue',
      'VWAP · USD',
      'Impact vs mid · bps',
      'Vs touch · bps',
      'Depth · USD',
      'Fill',
    ])
      heads.append(el('th', label));
    const thead = el('thead');
    thead.append(heads);
    table.append(thead);
    const tbody = el('tbody');
    table.append(tbody);
    const ranked = last.rankings[s].venues;
    const max = Math.max(0.001, ...last.rows.map((r) => Number(r[s].impactMidBps)));
    const sorted = [...last.rows].sort(
      (a, b) =>
        (ranked.includes(a.venue) ? ranked.indexOf(a.venue) : 99) -
        (ranked.includes(b.venue) ? ranked.indexOf(b.venue) : 99),
    );
    for (const row of sorted) {
      const fill = row[s],
        tr = el('tr');
      const venue = el('td', names[row.venue]);
      if (row.venue === ranked[0]) venue.append(el('small', 'Best', 'badge'));
      venue.append(el('div', row.instrument, 'instrument'));
      const impact = el('td'),
        line = el('div', undefined, 'line'),
        bar = el('i');
      bar.style.width = Math.max(0, Math.min(100, (100 * Number(fill.impactMidBps)) / max)) + '%';
      line.append(bar);
      impact.append(el('span', fmt(fill.impactMidBps)), line);
      tr.append(
        venue,
        el('td', fmt(fill.vwap)),
        impact,
        el('td', fmt(fill.impactTouchBps)),
        el('td', fmt(fill.depthUsd)),
        el('td', fill.partialFill ? 'Partial' : 'Full', fill.partialFill ? 'warning' : 'muted'),
      );
      tbody.append(tr);
    }
    scroll.append(table);
    block.append(title, scroll);
    output.append(block);
  }
  async function load() {
    const seq = ++request;
    clearTimeout(timer);
    controller?.abort();
    controller = new AbortController();
    const sameBook =
      last && last.symbol === query.symbol && last.usd === query.usd && last.market === query.market;
    if (!sameBook) {
      last = undefined;
      draw();
    }
    status.textContent = fixture ? 'Loading fixture…' : 'Reading public order books…';
    try {
      const url = new URL(fixture ? './fixture.json' : './api/compare', source);
      if (!fixture) url.search = new URLSearchParams({ ...query, venues: query.venues.join(',') });
      let data;
      if (fixture && snapshot) data = snapshot;
      else {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('Request failed (HTTP ' + res.status + ').');
        data = await res.json();
      }
      if (seq !== request) return;
      if (fixture) snapshot = data;
      last = fixture ? fromFixture(data, query) : data;
      status.textContent =
        (last.source === 'fixture' ? 'Fixture' : 'Live') +
        '  ·  ' +
        last.rows.length +
        '/' +
        query.venues.length +
        ' venues  ·  ' +
        new Date(last.asOf).toLocaleTimeString();
      draw();
    } catch (e) {
      if (seq === request) status.textContent = e.message;
    } finally {
      if (seq === request && !fixture && +refresh && host.isConnected) {
        timer = setTimeout(() => {
          if (host.isConnected) load();
        }, +refresh);
      }
    }
  }
  load();
}
