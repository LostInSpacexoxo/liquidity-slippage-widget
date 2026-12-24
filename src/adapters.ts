import { RestClient as Gate } from 'gateio-api';
import { SpotClient as KuSpot, FuturesClient as KuPerp } from 'kucoin-api';
import { CBAdvancedTradeClient, CBAdvancedTradeGlobalClient } from 'coinbase-api';
import { RestClient as Hyperliquid } from '@siebly/hyperliquid-api';
import { SpotClient as KrakenSpot, DerivativesClient as KrakenPerp } from '@siebly/kraken-api';
import { SpotClient as HtxSpot, FuturesClient as HtxPerp } from '@siebly/htx-api';
import { parse } from 'lossless-json';
import { D, type Book, type Level, type Market, type Venue } from './core.js';
import { instrumentFor } from './instruments.js';

type Pair = readonly (string | number)[];
interface Pairs {
  bids: readonly Pair[];
  asks: readonly Pair[];
}

function unpack(rows: Pairs, multiplier: string | number | undefined) {
  if (multiplier === undefined) throw new Error('Missing contract size.');
  const unit = new D(multiplier);
  if (!unit.isFinite() || !unit.gt(0)) throw new Error('Invalid contract size.');
  const side = (levels: readonly Pair[]) =>
    levels.map(([price, size]): Level => [String(price), new D(size).mul(unit).toString()]);
  return { bids: side(rows.bids), asks: side(rows.asks) };
}

function mapSides<T>(book: { bids: T[]; asks: T[] }, pair: (row: T) => Pair): Pairs {
  return { bids: book.bids.map(pair), asks: book.asks.map(pair) };
}

// Keep metadata indices native where exact. Preserve all fractional and large numeric literals.
const network = {
  timeout: 8000,
  maxRedirects: 0,
  maxContentLength: 8 * 1024 * 1024,
  transformResponse: [
    (body: string) =>
      parse(body, null, (literal) =>
        /^-?\d+$/.test(literal) && Number.isSafeInteger(Number(literal)) ? Number(literal) : literal,
      ),
  ],
};

export function createBookLoader(loopbackOrigin?: string) {
  let origin: string | undefined;
  if (loopbackOrigin) {
    const url = new URL(loopbackOrigin);
    if (url.protocol !== 'http:' || url.hostname !== '127.0.0.1')
      throw new Error('Expected HTTP loopback origin.');
    origin = url.origin;
  }
  const opts = { baseUrl: origin };
  const gate = new Gate(origin ? { baseUrl: origin + '/api/v4' } : {}, {
    ...network,
    // Gate supports fractional contract counts on its public futures books.
    transformRequest: [
      (body, headers) => {
        headers.set('X-Gate-Size-Decimal', '1');
        return body;
      },
    ],
  });
  const kuSpot = new KuSpot(opts, network),
    kuPerp = new KuPerp(opts, network);
  const cbSpot = new CBAdvancedTradeClient(opts, network),
    cbPerp = new CBAdvancedTradeGlobalClient(opts, network);
  const hyper = new Hyperliquid(opts, network);
  const krSpot = new KrakenSpot(opts, network),
    krPerp = new KrakenPerp(opts, network);
  const htxSpot = new HtxSpot(opts, network),
    htxPerp = new HtxPerp(opts, network);

  return async function load(venue: Venue, symbol: string, market: Market): Promise<Book> {
    const instrument = instrumentFor(venue, symbol, market);
    const spot = market === 'spot';
    const meta = { venue, instrument };
    switch (venue) {
      case 'gateio': {
        if (spot)
          return {
            ...meta,
            ...unpack(await gate.getSpotOrderBook({ currency_pair: instrument, limit: 100 }), 1),
          };
        const params = { settle: 'usdt' as const, contract: instrument };
        const [book, contract] = await Promise.all([
          gate.getFuturesOrderBook({ ...params, limit: 100 }),
          gate.getFuturesContract(params),
        ]);
        return {
          ...meta,
          ...unpack(
            mapSides(book, (r) => [r.p, r.s]),
            contract.quanto_multiplier,
          ),
        };
      }
      case 'kucoin': {
        const params = { symbol: instrument };
        if (spot) return { ...meta, ...unpack((await kuSpot.getOrderBookLevel100(params)).data, 1) };
        const [book, contract] = await Promise.all([
          kuPerp.getPartOrderBookLevel2Depth100(params),
          kuPerp.getSymbol(params),
        ]);
        return { ...meta, ...unpack(book.data, contract.data.multiplier) };
      }
      case 'coinbase': {
        if (spot) {
          const { pricebook } = await cbSpot.getPublicProductBook({
            product_id: instrument,
            limit: 100,
          });
          return {
            ...meta,
            ...unpack(
              mapSides(pricebook, (r) => [r.price, r.size]),
              1,
            ),
          };
        }
        const book = await cbPerp.getOrderBook({ instrument_name: instrument, depth: 100 });
        return { ...meta, ...unpack(book, 1) };
      }
      case 'hyperliquid': {
        const book = await hyper.getOrderBook({ coin: instrument });
        return {
          ...meta,
          ...unpack(
            mapSides({ bids: book.levels[0], asks: book.levels[1] }, (r) => [r.px, r.sz]),
            1,
          ),
        };
      }
      case 'kraken': {
        if (spot) {
          const { result } = await krSpot.getOrderBook({ pair: instrument, count: 100 });
          return { ...meta, ...unpack(Object.values(result)[0], 1) };
        }
        const [{ orderBook }, { instruments }] = await Promise.all([
          krPerp.getOrderbook({ symbol: instrument }),
          krPerp.getInstruments(),
        ]);
        const contract = instruments.find((c) => c.symbol.toUpperCase() === instrument);
        if (!contract?.contractSize) throw new Error('Missing contract size.');
        return { ...meta, ...unpack(orderBook, contract.contractSize) };
      }
      case 'htx': {
        if (spot)
          return {
            ...meta,
            ...unpack((await htxSpot.getMarketDepth({ symbol: instrument, type: 'step0' })).tick, 1),
          };
        const params = { contract_code: instrument };
        const [book, info] = await Promise.all([
          htxPerp.getLinearSwapMarketDepth({ ...params, type: 'step0' }),
          htxPerp.getLinearSwapContractInfo(params),
        ]);
        const contract = info.data.find((c) => c.contract_code === instrument);
        if (!contract) throw new Error('Missing contract size.');
        return { ...meta, ...unpack(book.tick, contract.contract_size) };
      }
    }
  };
}
