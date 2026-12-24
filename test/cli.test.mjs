import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile, spawn } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';

const args = ['--import', './test/offline.mjs', 'dist/cli.js'];
const cli = (...flags) => promisify(execFile)(process.execPath, [...args, ...flags]);
test('compare emits fixture JSON, human readable output and validation errors', async () => {
  const json = JSON.parse(
    (
      await cli(
        'compare',
        '--fixture',
        '--json',
        '--symbol',
        'ETH',
        '--usd',
        '123.45',
        '--venues',
        'kraken',
      )
    ).stdout,
  );
  assert.equal(json.usd, '123.45');
  assert.equal(json.rows[0].instrument, 'ETHUSD');
  assert.match((await cli('compare', '--fixture')).stdout, /BUY.*Best:/);
  await assert.rejects(cli('compare', '--usd', '0'), /USD amount/);
});
test('build-static writes portable assets with fixture defaults', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'liquidity-static-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  await cli('build-static', '--out', dir, '--symbol', 'ETH', '--market', 'perp', '--usd', '500');
  assert.deepEqual((await readdir(dir)).sort(), [
    'embed.html',
    'embed.js',
    'fixture.json',
    'index.html',
  ]);
  const js = await readFile(join(dir, 'embed.js'), 'utf8');
  assert.match(js.split('\n')[0], /ETH/);
  assert.ok(JSON.parse(await readFile(join(dir, 'fixture.json'), 'utf8')).books['ETH/perp']);
});
test('serve accepts host, ephemeral port and requested defaults', async (t) => {
  const child = spawn(process.execPath, [
    ...args,
    'serve',
    '--host',
    '127.0.0.1',
    '--port',
    '0',
    '--fixture',
    '--usd',
    '1200',
  ]);
  t.after(() => child.kill());
  const [banner] = await once(child.stdout, 'data');
  const data = await fetch(String(banner).trim().split(' ').at(-1) + '/api/compare').then((r) =>
    r.json(),
  );
  assert.equal(data.usd, '1200');
  assert.equal(data.source, 'fixture');
});
