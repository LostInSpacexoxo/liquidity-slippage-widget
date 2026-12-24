import test from 'node:test';
import assert from 'node:assert/strict';
import { compareBook, rank } from '../dist/core.js';

const book = {
  venue: 'gateio',
  instrument: 'BTC_USDT',
  bids: [
    ['8', '2'],
    ['10', '1'],
  ],
  asks: [
    ['16', '1'],
    ['12', '1'],
  ],
};

test('walks unsorted levels independently by quote notional', () => {
  const row = compareBook(book, '20');
  assert.equal(row.mid, '11');
  assert.equal(row.buy.vwap, '13.33333333333333333333333333333333333333');
  assert.equal(row.buy.baseFilled, '1.5');
  assert.equal(row.sell.baseFilled, '2.25');
  assert.equal(row.sell.depthUsd, '26');
  assert.equal(row.buy.depthUsd, '28');
  assert.equal(row.buy.partialFill, false);
  assert.equal(compareBook(book, '28').buy.partialFill, false);
  assert.equal(compareBook(book, '28.0000000000000000001').buy.partialFill, true);
});

test('touch and mid impact use side-aware signs', () => {
  const row = compareBook({ ...book, bids: [['99', '2']], asks: [['101', '2']] }, '10');
  assert.equal(row.spreadBps, '200');
  for (const side of ['buy', 'sell']) {
    assert.equal(row[side].impactTouchBps, '0');
    assert.equal(row[side].impactMidBps, '100');
  }
});

test('ranks executable prices separately and excludes partial fills', () => {
  const a = compareBook({ ...book, bids: [['90', '2']], asks: [['100', '2']] }, '100');
  const b = compareBook({ ...book, venue: 'htx', bids: [['95', '2']], asks: [['110', '2']] }, '100');
  const c = compareBook({ ...book, venue: 'kraken' }, '100');
  assert.deepEqual(rank([a, b, c], 'buy').venues, ['gateio', 'htx']);
  assert.deepEqual(rank([a, b, c], 'sell').venues, ['htx', 'gateio']);
  assert.equal(rank([c], 'buy').best, null);
  assert.equal(rank([a, b], 'buy').savingsUsd, '9.090909090909090909090909090909090909091');
});

test('fractional limits, thin books and fixed-quote selection', async () => {
  const { compare } = await import('../dist/index.js');
  const data = await compare({ symbol: 'btc-usdt', fixture: true, usd: '1e50' });
  assert.deepEqual(
    data.rows.map((row) => row.venue),
    ['gateio', 'kucoin', 'htx'],
  );
  assert.equal(data.errors.length, 3);
  assert.deepEqual(data.rankings.buy, { venues: [], best: null, worst: null, savingsUsd: null });
  const large = compareBook(book, '1e100');
  assert.equal(large.buy.filledUsd, '28');
  assert.equal(large.sell.filledUsd, '26');
  const small = compareBook(book, '0.00000000000000000012');
  assert.equal(small.buy.baseFilled, '1e-20');
  assert.equal(small.buy.vwap, '12');
});
