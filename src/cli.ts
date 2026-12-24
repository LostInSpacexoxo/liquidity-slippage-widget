#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { once } from 'node:events';
import { compare } from './index.js';
import { D, normalize } from './core.js';
import { createWidgetServer } from './server.js';
import { buildStatic } from './assets.js';

const help = `liquidity-slippage-widget 0.1.0
  compare      [--symbol BTC --market spot --usd 25000 --venues gateio,kraken] [--fixture] [--json]
  serve        [--host 127.0.0.1 --port 3000 --symbol BTC --market spot --usd 25000 --fixture]
  build-static --out <dir> [--symbol BTC --market spot --usd 25000]`;

async function main() {
  const [command, ...args] = process.argv.slice(2);
  if (!command || command === '--help' || args.includes('--help')) {
    console.log(help);
    return;
  }
  const string = { type: 'string' } as const,
    boolean = { type: 'boolean' } as const;
  const common = { symbol: string, market: string, usd: string, venues: string };
  switch (command) {
    case 'compare': {
      const { values } = parseArgs({ args, options: { ...common, fixture: boolean, json: boolean } });
      const result = await compare(values);
      if (values.json) console.log(JSON.stringify(result, null, 2));
      else {
        console.log(
          `${result.symbol} ${result.market} · $${result.usd} · ${result.source} · ${result.asOf}`,
        );
        for (const side of ['buy', 'sell'] as const) {
          const ranking = result.rankings[side];
          console.log(
            `\n${side.toUpperCase()}  Best: ${ranking.best ?? '—'}  Savings vs worst: ${ranking.savingsUsd === null ? '—' : '$' + new D(ranking.savingsUsd).toFixed(2)}`,
          );
          console.table(
            result.rows.map((row) => ({
              venue: row.venue,
              instrument: row.instrument,
              vwap: row[side].vwap,
              'impact (bps)': new D(row[side].impactMidBps).toFixed(3),
              'depth ($)': row[side].depthUsd,
              partial: row[side].partialFill,
            })),
          );
        }
        for (const error of result.errors) console.error(error.venue + ': ' + error.message);
      }
      if (!result.rows.length) process.exitCode = 1;
      return;
    }
    case 'serve': {
      const { values } = parseArgs({
        args,
        options: { ...common, host: string, port: string, fixture: boolean },
      });
      const host = values.host ?? '127.0.0.1',
        port = Number(values.port ?? 3000);
      if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Invalid port.');
      const server = createWidgetServer(values);
      server.listen(port, host);
      await once(server, 'listening');
      const address = server.address();
      console.log(
        `Listening on http://${host.includes(':') ? '[' + host + ']' : host}:${typeof address === 'object' && address?.port}`,
      );
      return;
    }
    case 'build-static': {
      const { values } = parseArgs({ args, options: { ...common, out: string } });
      if (!values.out) throw new Error('build-static requires --out <dir>.');
      await buildStatic(values.out, normalize(values));
      console.log('Static widget written to ' + values.out);
      return;
    }
    default:
      throw new Error(help);
  }
}
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
