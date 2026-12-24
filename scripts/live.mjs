import { createComparator } from '../dist/index.js';
const args = process.argv.slice(2);
if (args.length > 1 || (args[0] && args[0] !== '--loopback'))
  throw Error('Usage: npm run test:live [-- --loopback]');
let mock;
if (args.includes('--loopback')) {
  await import('../test/offline.mjs');
  mock = await (await import('../test/exchange-server.mjs')).exchangeServer();
}
try {
  const compare = createComparator(mock?.origin);
  for (const market of ['spot', 'perp']) {
    const data = await compare({ symbol: 'BTC', market, usd: '1000' });
    console.log(
      `${mock ? 'Loopback' : 'Public'} BTC ${market}: ${data.rows.length}/${data.venues.length} venues`,
    );
    for (const row of data.rows) console.log(row.venue, row.instrument, row.bestBid, row.bestAsk);
    for (const error of data.errors) console.error(error.venue, error.message);
    if (data.errors.length) process.exitCode = 1;
  }
} finally {
  await mock?.close();
}
