import {
  D,
  venues,
  report,
  compareBook,
  type Book,
  type Level,
  type Query,
  type Row,
  type VenueError,
} from './core.js';
import { instrumentFor } from './instruments.js';

export interface Fixture {
  asOf: string;
  books: Record<string, Book[]>;
}
export function makeFixture(): Fixture {
  const books: Fixture['books'] = {};
  for (const [symbol, reference] of Object.entries({ BTC: 60000, ETH: 3000, SOL: 150 })) {
    for (const market of ['spot', 'perp'] as const) {
      books[symbol + '/' + market] = venues.map((venue, i) => {
        const center = new D(reference).mul(market === 'spot' ? 1 : '1.001').mul(1 + (i - 2) / 10000);
        const side = (sign: number): Level[] =>
          [1, 4, 12, 35].map((step, index) => {
            const price = center.mul(new D(1).add(new D(sign * step * ((i % 3) + 1)).div(10000)));
            const quantity = new D([3000, 12000, 50000, 140000][index])
              .mul(i + 2)
              .div(3)
              .div(reference)
              .toSignificantDigits(12);
            return [price.toString(), quantity.toString()];
          });
        return {
          venue,
          instrument: instrumentFor(venue, symbol, market),
          bids: side(-1),
          asks: side(1),
        };
      });
    }
  }
  return { asOf: '2026-12-24T00:00:00.000Z', books };
}

export function fromFixture(fixture: Fixture, query: Query) {
  const books = fixture.books[query.symbol.split('/')[0] + '/' + query.market];
  const rows: Row[] = [],
    errors: VenueError[] = [];
  for (const venue of query.venues) {
    try {
      const instrument = instrumentFor(venue, query.symbol, query.market);
      const book = books?.find((b) => b.venue === venue && b.instrument === instrument);
      if (!book) throw new Error('Book missing from fixture.');
      rows.push(compareBook(book, query.usd));
    } catch (e) {
      errors.push({ venue, message: e instanceof Error ? e.message : 'Invalid fixture.' });
    }
  }
  return report(query, rows, errors, 'fixture', fixture.asOf);
}
