// News image 20261129 — "The World Today", Sunday 29 November 2026.
// Node 22, standard library only, no network.
//
// The poster is rendered at build time (build/build_poster.py, PIL +
// Liberation fonts) and shipped in this repo as assets/poster.png.
// This program simply copies that image to /output/entry.png, so every
// run writes the exact same bytes.
//
//   node main.ts [--output <dir>]
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const IMAGE = join(here, 'assets', 'poster.png');

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

if (!existsSync(IMAGE)) {
  process.stderr.write(`news-image: missing ${IMAGE}\n`);
  process.exit(2);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
const dest = join(out, 'entry.png');
copyFileSync(IMAGE, dest);
process.stdout.write(`news-image: wrote ${dest} (1024x1024 PNG, Sunday 29 November 2026)\n`);
