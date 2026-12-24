import type { Market, Venue } from './core.js';

export function instrumentFor(venue: Venue, symbol: string, market: Market) {
  const [base, requested] = symbol.split('/');
  const defaultQuote = {
    gateio: 'USDT',
    kucoin: 'USDT',
    htx: 'USDT',
    hyperliquid: 'USDC',
    kraken: 'USD',
    coinbase: market === 'spot' ? 'USD' : 'USDC',
  }[venue];
  const quote = market === 'spot' ? requested ?? defaultQuote : defaultQuote;
  if (requested && requested !== quote)
    throw new Error(`The configured ${venue} ${market} book is quoted in ${quote}.`);
  const xbt = base === 'BTC' ? 'XBT' : base;
  switch (venue) {
    case 'gateio':
      return `${base}_${quote}`;
    case 'kucoin':
      return market === 'spot' ? `${base}-${quote}` : `${xbt}USDTM`;
    case 'coinbase':
      return market === 'spot' ? `${base}-${quote}` : `${base}_USDC-PERPETUAL`;
    case 'kraken':
      return market === 'spot' ? `${xbt}${quote}` : `PF_${xbt}USD`;
    case 'htx':
      return market === 'spot' ? `${base}${quote}`.toLowerCase() : `${base}-USDT`;
    case 'hyperliquid': {
      const token = ['BTC', 'ETH', 'SOL'].includes(base) ? 'U' + base : base;
      return market === 'spot' ? `${token}/${quote}` : base;
    }
  }
}
