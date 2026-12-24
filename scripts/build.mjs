import { build } from 'esbuild-wasm';
import { writeFile, chmod } from 'node:fs/promises';
import { makeFixture } from '../dist/fixture.js';
await build({
  entryPoints: ['browser/widget.js'],
  bundle: true,
  outfile: 'public/embed.js',
  format: 'iife',
  target: 'es2020',
  loader: { '.css': 'text' },
  legalComments: 'inline',
  minify: true,
});
await writeFile('public/fixture.json', JSON.stringify(makeFixture(), null, 2) + '\n');
await chmod('dist/cli.js', 0o755);
