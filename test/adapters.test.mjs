import test from 'node:test';
import assert from 'node:assert/strict';
import { createComparator, venues } from '../dist/index.js';
import { exchangeServer } from './exchange-server.mjs';

for (const market of ['spot', 'perp']) {
  test('six public SDKs normalize ' + market + ' depth to base units', async (t) => {
    const mock = await exchangeServer();
    t.after(mock.close);
    const result = await createComparator(mock.origin)({ market, usd: '200' });
    assert.deepEqual(result.errors, []);
    assert.deepEqual(
      result.rows.map((row) => row.venue),
      venues,
    );
    for (const row of result.rows) {
      assert.equal(row.buy.depthUsd, '303', row.instrument);
      assert.equal(row.sell.depthUsd, '198', row.instrument);
      assert.equal(row.sell.partialFill, true);
    }
  });
}
test('lossless wire decimals survive and a failed venue is isolated', async (t) => {
  const mock = await exchangeServer((url) => {
    if (url.pathname === '/market/depth')
      return '{"tick":{"bids":[[99,2]],"asks":[[100.000000000000000001,1]]}}';
    if (url.pathname === '/api/v2') return '{}';
    if (url.pathname.includes('product_book')) return '{"pricebook":{}}';
  });
  t.after(mock.close);
  const result = await createComparator(mock.origin)({ venues: 'htx,coinbase' });
  assert.equal(result.errors[0].venue, 'coinbase');
  assert.equal(result.rows[0].bestAsk, '100.000000000000000001');
});
test('requests the specified spot pair for bases outside the fixture catalog', async (t) => {
  const mock = await exchangeServer((url) => {
    if (url.pathname === '/market/depth' && url.searchParams.get('symbol') === 'dogeusdc') {
      return '{"tick":{"bids":[[0.10,5000]],"asks":[[0.12,5000]]}}';
    }
  });
  t.after(mock.close);
  const result = await createComparator(mock.origin)({ symbol: 'DOGE/USDC', venues: 'htx', usd: '100' });
  assert.deepEqual(result.errors, []);
  assert.equal(result.rows[0].instrument, 'dogeusdc');
  assert.equal(result.rows[0].buy.vwap, '0.12');
});
