import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const run = promisify(execFile);
const repo = fileURLToPath(new URL('../', import.meta.url));
const dir = await mkdtemp(join(tmpdir(), 'liquidity-install-'));
const npm = process.env.npm_execpath;
const invoke = (args, cwd) => run(process.execPath, [npm, ...args], { cwd, maxBuffer: 4 * 1024 * 1024 });
try {
  const { stdout } = await invoke(['pack', '--json', '--pack-destination', dir], repo);
  // npm can print prepare output before the JSON on older releases.
  const [pack] = JSON.parse(stdout.slice(stdout.indexOf('[\n')));
  for (const file of [
    'dist/cli.js',
    'dist/index.js',
    'dist/index.d.ts',
    'public/embed.js',
    'public/embed.html',
    'public/fixture.json',
  ]) {
    assert.ok(
      pack.files.some((entry) => entry.path === file),
      file,
    );
  }
  const { stdout: sha } = await run('git', ['rev-parse', 'HEAD'], { cwd: repo });
  const targets = {
    tarball: join(dir, pack.filename),
    git: 'git+' + pathToFileURL(repo).href + '#' + sha.trim(),
  };
  for (const [mode, source] of Object.entries(targets)) {
    const cwd = join(dir, mode);
    await mkdir(cwd);
    await writeFile(
      join(cwd, 'package.json'),
      JSON.stringify({ name: 'widget-consumer', private: true, type: 'module' }),
    );
    await invoke(['install', '--no-audit', '--no-fund', source], cwd);
    const bin = join(cwd, 'node_modules', '.bin', 'liquidity-slippage-widget');
    const { stdout: output } = await run(bin, ['compare', '--fixture', '--json'], { cwd });
    assert.equal(JSON.parse(output).rows.length, 6);
    await run(bin, ['build-static', '--out', join(cwd, 'site')], { cwd });
    const { stdout: imported } = await run(
      process.execPath,
      [
        '--input-type=module',
        '-e',
        "import { compare } from 'liquidity-slippage-widget'; console.log((await compare({fixture:true,market:'perp'})).rows.length)",
      ],
      { cwd },
    );
    assert.equal(imported.trim(), '6');
    console.log(mode + ' install passed (binary, static assets, ESM import)');
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}
