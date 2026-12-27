import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const CONTENT_SCHEMA_VERSION = 1;

const SINGLE_FILES = [
  'assets/js/trip-data.js',
  'assets/js/route-stops.js'
];

const IMAGE_DIRS = [
  'assets/images/daily-maps',
  'assets/images/scenic-maps'
];

const ALLOWED_IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function sha256File(filePath) {
  const buf = fs.readFileSync(filePath);
  return {
    sha256: crypto.createHash('sha256').update(buf).digest('hex'),
    size: buf.length
  };
}

export function listHotUpdateFiles(rootDir) {
  const relPaths = [...SINGLE_FILES];
  for (const dirRel of IMAGE_DIRS) {
    const absDir = path.join(rootDir, dirRel);
    if (!fs.existsSync(absDir)) continue;
    const names = fs.readdirSync(absDir).sort();
    for (const name of names) {
      const ext = path.extname(name).toLowerCase();
      if (!ALLOWED_IMAGE_EXT.has(ext)) continue;
      relPaths.push(`${dirRel}/${name}`);
    }
  }
  return relPaths.sort();
}

export function buildContentManifest(rootDir) {
  const relPaths = listHotUpdateFiles(rootDir);
  const files = {};
  const digestInput = [];
  for (const rel of relPaths) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs)) {
      throw new Error(`Missing content manifest asset: ${rel}`);
    }
    const meta = sha256File(abs);
    files[rel] = meta;
    digestInput.push(`${rel}:${meta.sha256}`);
  }
  const version = crypto.createHash('sha256').update(digestInput.join('\n')).digest('hex').slice(0, 12);
  return {
    schemaVersion: CONTENT_SCHEMA_VERSION,
    version,
    generatedAt: new Date().toISOString(),
    files
  };
}

export function writeContentManifest(rootDir, outFile) {
  const manifest = buildContentManifest(rootDir);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  return manifest;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const outArg = process.argv[2] || path.join('www', 'content-manifest.json');
  const outFile = path.isAbsolute(outArg) ? outArg : path.join(rootDir, outArg);
  const manifest = writeContentManifest(rootDir, outFile);
  console.log(`Generated content manifest v${manifest.version} (${Object.keys(manifest.files).length} files) -> ${path.relative(rootDir, outFile)}`);
}
