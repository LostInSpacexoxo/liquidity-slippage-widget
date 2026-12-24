import { Decimal } from 'decimal.js';

export const D = Decimal.clone({ precision: 40 });
export const venues = ['gateio', 'kucoin', 'coinbase', 'hyperliquid', 'kraken', 'htx'] as const;
export type Venue = (typeof venues)[number];
export type Market = 'spot' | 'perp';
export type Side = 'buy' | 'sell';
export type Level = [string, string];
export interface Book {
  venue: Venue;
  instrument: string;
  bids: Level[];
  asks: Level[];
}
export interface Options {
  symbol?: string;
  market?: string;
  usd?: string | number;
  venues?: string | readonly string[];
}
export function normalize(input: Options = {}) {
  const symbol = (input.symbol ?? 'BTC').trim().toUpperCase().replace(/[-_]/, '/');
  if (!/^[A-Z0-9]{1,20}(\/(USD|USDC|USDT))?$/.test(symbol))
    throw new Error('Enter a base ticker, optionally with /USD, /USDC or /USDT.');
  const market = input.market ?? 'spot';
  if (market !== 'spot' && market !== 'perp') throw new Error('Market must be spot or perp.');
  const amount = String(input.usd ?? '25000');
  if (amount.length > 100 || !/^\d*\.?\d+(e[+-]?\d+)?$/i.test(amount))
    throw new Error('Enter a positive USD amount.');
  const usd = new D(amount);
  if (!usd.isFinite() || !usd.gt(0) || Math.abs(usd.e) > 999)
    throw new Error('USD amount is outside the supported range.');
  const selected =
    typeof input.venues === 'string'
      ? input.venues.split(',').map((v) => v.trim())
      : (input.venues ?? venues);
  if (!selected.length || selected.some((v) => !venues.includes(v as Venue)))
    throw new Error('Unknown or empty venue selection.');
  return {
    symbol,
    market: market as Market,
    usd: usd.toString(),
    venues: venues.filter((v) => selected.includes(v)),
  };
}
export type Query = ReturnType<typeof normalize>;

function levels(input: Level[], ascending: boolean) {
  const rows = input
    .map(([p, q]) => {
      const price = new D(p),
        quantity = new D(q);
      if (!price.isFinite() || !price.gt(0) || !quantity.isFinite() || quantity.lt(0))
        throw new Error('Invalid order book level.');
      return { price, quantity };
    })
    .filter((row) => row.quantity.gt(0));
  if (!rows.length) throw new Error('Empty order book side.');
  return rows.sort((a, b) => (ascending ? a.price.cmp(b.price) : b.price.cmp(a.price)));
}

function walk(rows: ReturnType<typeof levels>, target: Decimal, mid: Decimal, side: Side) {
  let remaining = target,
    depth = new D(0),
    base = new D(0);
  for (const { price, quantity } of rows) {
    const available = price.mul(quantity);
    depth = depth.add(available);
    if (remaining.isZero()) continue;
    const take = D.min(remaining, available);
    base = base.add(take.eq(available) ? quantity : take.div(price));
    remaining = remaining.sub(take);
  }
  // For a partial fill, all visible notional was consumed (even for huge targets).
  const quote = remaining.gt(0) ? depth : target;
  const touch = rows[0].price;
  const vwap = quote.lte(touch.mul(rows[0].quantity)) ? touch : quote.div(base);
  const impact = (reference: Decimal) =>
    vwap
      .sub(reference)
      .mul(side === 'buy' ? 10000 : -10000)
      .div(reference)
      .toString();
  return {
    vwap: vwap.toString(),
    baseFilled: base.toString(),
    filledUsd: quote.toString(),
    depthUsd: depth.toString(),
    impactTouchBps: impact(touch),
    impactMidBps: impact(mid),
    partialFill: remaining.gt(0),
  };
}

export function compareBook(book: Book, usd: string) {
  const target = new D(usd);
  if (!target.isFinite() || !target.gt(0)) throw new Error('Expected positive notional.');
  const bids = levels(book.bids, false),
    asks = levels(book.asks, true);
  const bid = bids[0].price,
    ask = asks[0].price;
  if (bid.gt(ask)) throw new Error('Crossed order book.');
  const mid = ask.add(bid).div(2);
  return {
    venue: book.venue,
    instrument: book.instrument,
    bestBid: bid.toString(),
    bestAsk: ask.toString(),
    mid: mid.toString(),
    spreadBps: ask.sub(bid).mul(10000).div(mid).toString(),
    buy: walk(asks, target, mid, 'buy'),
    sell: walk(bids, target, mid, 'sell'),
  };
}
export type Row = ReturnType<typeof compareBook>;
export function rank(rows: Row[], side: Side) {
  const sorted = rows
    .filter((row) => !row[side].partialFill)
    .sort((a, b) => new D(a[side].vwap).cmp(b[side].vwap) * (side === 'buy' ? 1 : -1));
  const first = sorted.at(0),
    last = sorted.at(-1);
  // The smaller completed base fill is the common quantity for the price comparison.
  const savings =
    first && last
      ? new D(first[side].vwap)
          .sub(last[side].vwap)
          .abs()
          .mul(D.min(first[side].baseFilled, last[side].baseFilled))
          .toString()
      : null;
  return {
    venues: sorted.map((row) => row.venue),
    best: first?.venue ?? null,
    worst: last?.venue ?? null,
    savingsUsd: savings,
  };
}

export interface VenueError {
  venue: Venue;
  message: string;
}
export interface Report extends Query {
  source: 'fixture' | 'live';
  asOf: string;
  rows: Row[];
  errors: VenueError[];
  rankings: Record<Side, ReturnType<typeof rank>>;
}
export function report(
  query: Query,
  rows: Row[],
  errors: VenueError[],
  source: Report['source'],
  asOf: string,
): Report {
  return {
    ...query,
    source,
    asOf,
    rows,
    errors,
    rankings: { buy: rank(rows, 'buy'), sell: rank(rows, 'sell') },
  };
}
