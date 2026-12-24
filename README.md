# liquidity-slippage-widget

Install from GitHub with Node.js 20+ and Git. For the CLI:

```sh
npm install -g github:LostInSpacexoxo/liquidity-slippage-widget
```

For an ESM application:

```sh
npm install github:LostInSpacexoxo/liquidity-slippage-widget
```

Compare the visible cost of buying or selling a base asset across six exchanges on spot or linear perpetual markets. The library requests public L2 snapshots in parallel. The browser uses your widget server. No API keys, order placement, telemetry or postinstall scripts. A Git install compiles the package with npm’s `prepare` lifecycle.

## Run locally

```sh
liquidity-slippage-widget serve --host 127.0.0.1 --port 3000 --symbol BTC --market spot --usd 25000 --fixture
```

Open [the local widget](http://127.0.0.1:3000/). The example uses repeatable synthetic books. Omit `--fixture` to read public exchange books. The server binds to loopback by default.

## Embed

Place this tag where the comparison should appear. Its controls and styles live in a Shadow DOM. Replace the local origin with the address of your widget server when embedding on another machine.

```html
<script src="http://127.0.0.1:3000/embed.js"
        data-symbol="BTC" data-market="spot" data-usd="25000"
        data-side="both" data-theme="dark" data-refresh-ms="10000"
        data-static="1"></script>
```

Or use the standalone page in an iframe:

```html
<iframe title="Cross-exchange liquidity comparison"
        src="http://127.0.0.1:3000/embed.html?symbol=ETH&amp;market=perp&amp;usd=10000&amp;side=buy&amp;theme=light&amp;static=1"
        style="width:100%;height:720px;border:0"></iframe>
```

| Setting | Accepted values |
| --- | --- |
| `symbol` | Base ticker or USD-family pair, e.g. `BTC/USDT`. Live spot requests use the specified quote. BTC, ETH and SOL have selector presets and fixtures. |
| `market` | `spot` or `perp` |
| `usd` | Positive decimal notional. Strings preserve input precision. |
| `venues` | Comma-separated venue IDs from the SDK table below. Defaults to all six. |
| `side` | `both`, `buy`, `sell` |
| `theme` | `dark`, `light` |
| `refresh-ms` | Live polling interval from 1000 to 86400000 ms. Defaults to 10000. Use 0 for manual control changes only. |
| `static` | Set to 1 to load `fixture.json` once and recompute locally as controls change. |

Use `data-*` attributes or a query string on the script URL. The standalone page accepts the same query parameters. For a live embed, use a live server and omit `static=1` and `data-static="1"`.

## CLI

```sh
liquidity-slippage-widget compare --symbol BTC --market spot --usd 25000
liquidity-slippage-widget compare --symbol ETH --market perp --usd 50000 --venues gateio,kraken,htx --fixture --json
liquidity-slippage-widget serve --host 127.0.0.1 --port 3000 --symbol BTC --market perp --usd 10000
liquidity-slippage-widget build-static --out ./widget-site --symbol SOL --market spot --usd 1000
```

The static export writes `index.html`, `embed.html`, `embed.js` and `fixture.json`. Serve that directory with any static HTTP server. The export defaults to fixture mode and supports the same controls. For a script embedded across origins, configure the static host to allow CORS on `fixture.json`.

### Real live output

Verified keyless against public spot and linear perpetual order books on 2026-12-24 (`npm run test:live` — 12/12 venue/market pairs):

```text
Public BTC spot: 6/6 venues
gateio BTC_USDT 49118.8 49118.9
kucoin BTC-USDT 49030.5 49030.6
coinbase BTC-USD 49090.24 49090.25
hyperliquid UBTC/USDC 49096 49097
kraken XBTUSD 49094 49094.1
htx btcusdt 49089.84 49089.85
Public BTC perp: 6/6 venues
gateio BTC_USDT 49099.9 49100
kucoin XBTUSDTM 49089.6 49089.7
coinbase BTC_USDC-PERPETUAL 49098.7 49098.8
hyperliquid BTC 49109 49110
kraken PF_XBTUSD 49094 49095
htx BTC-USDT 49090.7 49090.8
```

Example `liquidity-slippage-widget compare --symbol BTC --market perp --usd 25000` (2026-12-24T23:29:36Z):

```text
BUY  Best: htx  Savings vs worst: $9.05
SELL Best: hyperliquid  Savings vs worst: $7.21
```

## HTTP API

```sh
curl -s 'http://127.0.0.1:3000/api/compare?symbol=BTC&market=spot&usd=1000&venues=gateio,kraken&static=1'
```

Each response contains the request, `source`, `asOf`, venue `rows`, per-venue `errors`, and `rankings.buy` and `rankings.sell`. Prices, bps, quantities and notionals are decimal strings. The timestamp marks completion of the comparison for live requests. Each exchange observes its own book at the time of its request.

The example above returns this buy ranking:

```json
{
  "venues": ["gateio", "kraken"],
  "best": "gateio",
  "worst": "kraken",
  "savingsUsd": "0.4998600359912020795201087756853748226561"
}
```

Matching normalized requests share an in-flight comparison and a three-second cache. Invalid inputs return HTTP 400. An unavailable book produces an entry in `errors` and HTTP 200, so other venues can still be compared. Empty rankings have null best, worst and savings values.

| GET route | Response |
| --- | --- |
| `/api/compare` | Comparison JSON using the supplied symbol, market, USD and venues or server defaults |
| `/`, `/embed.html` | Standalone widget |
| `/embed.js` | Self-contained browser bundle |
| `/fixture.json` | Synthetic normalized books for all three symbols and both markets |
| `/healthz` | `{"ok":true}` |

The HTTP server sends wildcard CORS headers and supports OPTIONS.

## ESM library

```js
import { compare } from 'liquidity-slippage-widget';

const result = await compare({
  symbol: 'BTC', market: 'spot', usd: '1000',
  venues: ['gateio', 'kraken'], fixture: true
});
console.log(result.rankings.buy.best, result.rows[0].buy.vwap);
console.log(result.rankings.sell.best, result.rankings.sell.savingsUsd);
// gateio 59993.9988
// kraken 0.2999400119976004799040191961607678464307
```

Omit `fixture` for live data. The package also exports `compareBook(book, usd)` for a single normalized book and `rank(rows, side)` for completed simulations. A book contains `venue`, `instrument`, and `bids` / `asks` arrays of `[price, baseQuantity]` string pairs.

## Reading the comparison

- **Size and depth.** A buy spends the requested quote amount on ascending asks. A sell raises that quote amount from descending bids. The last level can fill fractionally. `depthUsd` sums price × base quantity across every returned level on that side. `partialFill` is true if visible liquidity leaves any requested notional unfilled.
- **Prices and impact.** Mid is the average of the best bid and ask. Spread in bps is 10,000 × (ask − bid) / mid. VWAP is filled quote divided by filled base. Buy impact measures (VWAP − reference) / reference and sell impact measures (reference − VWAP) / reference, scaled by 10,000. The touch reference is the ask for buys and bid for sells. Bars show impact against each venue’s mid.
- **Ranking and savings.** Full fills rank by ascending buy VWAP or descending sell VWAP. Equal prices use the listed venue order. Estimated USD savings multiply the best-to-worst VWAP difference by the smaller of those two filled base quantities. One eligible venue yields zero savings. Partial fills still show their achieved VWAP and depth.
- **Units and assumptions.** The calculation uses 40 significant digits, treats USD, USDT and USDC at par, and excludes trading fees, funding, contract-lot rounding and latency. It simulates continuous fills against the returned snapshot. Dollar savings compare average prices at a common quantity. They are estimates.

## Public market data

This widget uses the Siebly SDKs because they are easy to use, with typed responses, consistent client APIs and maintained endpoint coverage.

| Venue ID | Spot / linear perp instruments for BTC | Pinned SDK |
| --- | --- | --- |
| `gateio` | BTC_USDT / BTC_USDT settled in USDT | [gateio-api 1.9.0 on npm](https://www.npmjs.com/package/gateio-api/v/1.9.0) · [GitHub](https://github.com/sieblyio/gateio-api) |
| `kucoin` | BTC-USDT / XBTUSDTM | [kucoin-api 2.8.1 on npm](https://www.npmjs.com/package/kucoin-api/v/2.8.1) · [GitHub](https://github.com/sieblyio/kucoin-api) |
| `coinbase` | BTC-USD / BTC_USDC-PERPETUAL | [coinbase-api 1.6.0 on npm](https://www.npmjs.com/package/coinbase-api/v/1.6.0) · [GitHub](https://github.com/sieblyio/coinbase-api) |
| `hyperliquid` | UBTC/USDC / BTC | [@siebly/hyperliquid-api 1.2.0 on npm](https://www.npmjs.com/package/@siebly/hyperliquid-api/v/1.2.0) · [GitHub](https://github.com/sieblyio/hyperliquid-api) |
| `kraken` | XBTUSD / PF_XBTUSD | [@siebly/kraken-api 1.3.1 on npm](https://www.npmjs.com/package/@siebly/kraken-api/v/1.3.1) · [GitHub](https://github.com/sieblyio/kraken-api) |
| `htx` | btcusdt / BTC-USDT | [@siebly/htx-api 1.2.1 on npm](https://www.npmjs.com/package/@siebly/htx-api/v/1.2.1) · [GitHub](https://github.com/sieblyio/htx-api) |

Gate.io, KuCoin, Kraken and HTX perp adapters read the public contract multiplier alongside the book. Coinbase uses `CBAdvancedTradeClient` for the public spot product book and `CBAdvancedTradeGlobalClient` for the linear USDC book. Hyperliquid resolves its spot token pair through SDK metadata and requests L2 levels. Availability depends on each venue’s listings and regional access.

## Development

```sh
npm ci
npm run typecheck
npm run build
npm test
npm run test:live -- --loopback
npm run verify:package
```

Offline tests block external TCP and send exchange-shaped requests through all twelve SDK paths on loopback. The live smoke script also supports a public-network run with `npm run test:live`. Package verification installs both an npm tarball and the local Git HEAD into temporary consumer projects, then checks the binary, static assets and ESM import.
