import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeContentManifest } from './generate-content-manifest.mjs';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(rootDir, 'www');

// Keep the exact same runtime web files as GitHub Pages (_site)
const entries = [
  'index.html',
  '404.html',
  'manifest.webmanifest',
  'sw.js',
  'assets'
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const entry of entries) {
  const src = path.join(rootDir, entry);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required web asset: ${entry}`);
  }
  const dest = path.join(outDir, entry);
  fs.cpSync(src, dest, { recursive: true });
}

const manifest = writeContentManifest(rootDir, path.join(outDir, 'content-manifest.json'));
console.log(`Prepared web assets in ${path.relative(rootDir, outDir)}/ (content v${manifest.version})`);
