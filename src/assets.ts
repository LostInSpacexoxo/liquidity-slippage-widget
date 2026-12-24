import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Query } from './core.js';

type Asset = 'embed.js' | 'embed.html' | 'fixture.json';
export async function readAsset(name: Asset, defaults: Query, fixture: boolean) {
  const contents = await readFile(new URL('../public/' + name, import.meta.url), 'utf8');
  if (name !== 'embed.js') return contents;
  const settings = {
    symbol: defaults.symbol,
    market: defaults.market,
    usd: defaults.usd,
    venues: defaults.venues.join(','),
    static: fixture ? '1' : '0',
  };
  return (
    `document.currentScript.dataset.defaults = ${JSON.stringify(JSON.stringify(settings))};\n` + contents
  );
}

export async function buildStatic(dir: string, defaults: Query) {
  await mkdir(dir, { recursive: true });
  for (const name of ['embed.js', 'embed.html', 'fixture.json'] as const) {
    const contents = await readAsset(name, defaults, true);
    await writeFile(join(dir, name), contents);
    if (name === 'embed.html') await writeFile(join(dir, 'index.html'), contents);
  }
}
