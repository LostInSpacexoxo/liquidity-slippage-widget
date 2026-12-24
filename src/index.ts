import {
  normalize,
  compareBook,
  report,
  type Options,
  type Report,
  type Row,
  type VenueError,
} from './core.js';
import { fromFixture, makeFixture } from './fixture.js';
import { createBookLoader } from './adapters.js';

export { compareBook, normalize, rank, venues } from './core.js';
export type { Options, Query, Book, Row, Report, Venue, Level, Market } from './core.js';

export function createComparator(loopbackOrigin?: string) {
  let loader: ReturnType<typeof createBookLoader> | undefined;
  const fixture = makeFixture();
  return async (options: Options & { fixture?: boolean } = {}): Promise<Report> => {
    const query = normalize(options);
    if (options.fixture) return fromFixture(fixture, query);
    const load = (loader ??= createBookLoader(loopbackOrigin));
    const results = await Promise.allSettled(
      query.venues.map(async (venue) =>
        compareBook(await load(venue, query.symbol, query.market), query.usd),
      ),
    );
    const rows: Row[] = [],
      errors: VenueError[] = [];
    results.forEach((result, i) => {
      if (result.status === 'fulfilled') rows.push(result.value);
      else
        errors.push({
          venue: query.venues[i],
          message:
            result.reason instanceof Error && result.reason.message.startsWith('The configured ')
              ? result.reason.message
              : 'Public order book unavailable or invalid.',
        });
    });
    return report(query, rows, errors, 'live', new Date().toISOString());
  };
}
export const compare = createComparator();
