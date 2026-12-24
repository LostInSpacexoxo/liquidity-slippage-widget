import http from 'node:http';
import { once } from 'node:events';

const bids = [[99, 2]],
  asks = [[101, 3]];
const pairs = { bids, asks };
const contracts = { bids: [[99, 200]], asks: [[101, 300]] };
const success = (data) => ({ code: '200000', data });
const depth = (tick) => ({ status: 'ok', tick });

function response(path, query, body) {
  const has = (key, value) => query.get(key) === value;
  switch (path) {
    case '/api/v4/spot/order_book':
      if (has('currency_pair', 'BTC_USDT')) return pairs;
      break;
    case '/api/v4/futures/usdt/order_book':
      if (has('contract', 'BTC_USDT'))
        return { bids: [{ p: '99', s: 200 }], asks: [{ p: '101', s: 300 }] };
      break;
    case '/api/v4/futures/usdt/contracts/BTC_USDT':
      return { quanto_multiplier: '0.01' };
    case '/api/v1/market/orderbook/level2_100':
      if (has('symbol', 'BTC-USDT')) return success(pairs);
      break;
    case '/api/v1/level2/depth100':
      if (has('symbol', 'XBTUSDTM')) return success(contracts);
      break;
    case '/api/v1/contracts/XBTUSDTM':
      return success({ multiplier: 0.01 });
    case '/api/v3/brokerage/market/product_book':
      if (has('product_id', 'BTC-USD'))
        return {
          pricebook: { bids: [{ price: '99', size: '2' }], asks: [{ price: '101', size: '3' }] },
        };
      break;
    case '/api/v2':
      if (
        body.method === 'public/get_order_book' &&
        body.params.instrument_name === 'BTC_USDC-PERPETUAL'
      ) {
        return { id: body.id, jsonrpc: '2.0', result: pairs };
      }
      break;
    case '/info':
      switch (body.type) {
        case 'perpDexs':
          return [null];
        case 'allPerpMetas':
          return [{ universe: [{ name: 'BTC', szDecimals: 5 }] }];
        case 'spotMeta':
          return {
            tokens: [
              { index: 0, name: 'USDC' },
              { index: 1, name: 'UBTC' },
            ],
            universe: [{ index: 5, name: '@5', tokens: [1, 0] }],
          };
        case 'l2Book':
          if (['@5', 'BTC'].includes(body.coin))
            return { coin: body.coin, levels: [[{ px: '99', sz: '2' }], [{ px: '101', sz: '3' }]] };
      }
      break;
    case '/0/public/Depth':
      if (has('pair', 'XBTUSD'))
        return {
          error: [],
          result: { XXBTZUSD: { bids: [['99', '2', 123]], asks: [['101', '3', 123]] } },
        };
      break;
    case '/derivatives/api/v3/orderbook':
      if (has('symbol', 'PF_XBTUSD')) return { result: 'success', orderBook: contracts };
      break;
    case '/derivatives/api/v3/instruments':
      return { result: 'success', instruments: [{ symbol: 'PF_XBTUSD', contractSize: 0.01 }] };
    case '/market/depth':
      if (has('symbol', 'btcusdt')) return depth(pairs);
      break;
    case '/linear-swap-ex/market/depth':
      if (has('contract_code', 'BTC-USDT')) return depth(contracts);
      break;
    case '/linear-swap-api/v1/swap_contract_info':
      if (has('contract_code', 'BTC-USDT'))
        return { status: 'ok', data: [{ contract_code: 'BTC-USDT', contract_size: 0.01 }] };
  }
  throw new Error('Unexpected public request ' + path);
}

export async function exchangeServer(override) {
  const paths = [];
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://127.0.0.1');
      paths.push(url.pathname);
      let body = '';
      for await (const chunk of req) body += chunk;
      if (url.pathname.startsWith('/api/v4/futures/') && req.headers['x-gate-size-decimal'] !== '1') {
        throw new Error('Decimal contract sizes must be enabled');
      }
      const rpc = ['/api/v2', '/info'].includes(url.pathname);
      if (req.method !== (rpc ? 'POST' : 'GET')) throw new Error('Unexpected method');
      const data =
        override?.(url) ??
        JSON.stringify(response(url.pathname, url.searchParams, body && JSON.parse(body)));
      res.writeHead(200, { 'Content-Type': 'application/json' }).end(data);
    } catch (e) {
      res.writeHead(400).end(e.message);
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return {
    origin: 'http://127.0.0.1:' + server.address().port,
    paths,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}
