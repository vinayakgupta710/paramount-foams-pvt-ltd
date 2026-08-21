#!/usr/bin/env node
// Pre-renders every raster image in `public/` to WebP at the widths declared in
// image-config.mjs. Runs as `prebuild`, so `npm run build` always has the files
// the custom next/image loader expects.
//
// Only generates widths that make sense for each source (see widthsForSource),
// and records the result in src/lib/imageManifest.json so the loader never
// requests a variant that was not produced.
//
// Incremental: an output is skipped when it is newer than its source, so
// repeat builds cost close to nothing.

import { readdir, stat, mkdir, writeFile, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ALL_WIDTHS, OPT_DIR, QUALITY, RASTER_RE, widthsForSource } from '../image-config.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_ROOT = path.join(PUBLIC_DIR, OPT_DIR);
const MANIFEST = path.join(ROOT, 'src', 'lib', 'imageManifest.json');

/** Every raster image under public/, excluding the generated output itself. */
async function collect(dir, acc = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (full === OUT_ROOT) continue;
      await collect(full, acc);
    } else if (RASTER_RE.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

/** Every generated file currently under the output root. */
async function collectOutputs(dir, acc = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await collectOutputs(full, acc);
    else acc.push(full);
  }
  return acc;
}

/** Remove directories left empty by pruning, depth first. */
async function removeEmptyDirs(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) await removeEmptyDirs(path.join(dir, entry.name));
  }
  if (dir !== OUT_ROOT && (await readdir(dir)).length === 0) {
    await rm(dir, { recursive: true });
  }
}

async function isStale(src, out) {
  if (!existsSync(out)) return true;
  const [a, b] = await Promise.all([stat(src), stat(out)]);
  return a.mtimeMs > b.mtimeMs;
}

async function main() {
  const started = Date.now();
  const sources = await collect(PUBLIC_DIR);

  let written = 0;
  let cached = 0;
  let sourceBytes = 0;
  let outputBytes = 0;
  const failures = [];
  const manifest = {};
  const expected = new Set();

  for (const src of sources) {
    const rel = path.relative(PUBLIC_DIR, src);
    const relNoExt = rel.replace(RASTER_RE, '');
    const urlKey = '/' + rel.split(path.sep).join('/');
    sourceBytes += (await stat(src)).size;

    let sourceWidth = null;
    try {
      sourceWidth = (await sharp(src).metadata()).width ?? null;
    } catch {
      // Unreadable metadata: fall back to generating the full ladder.
    }

    const widths = widthsForSource(sourceWidth);
    // The loader clamps a requested width to this maximum.
    manifest[urlKey] = widths[widths.length - 1];

    for (const width of widths) {
      const out = path.join(OUT_ROOT, `${relNoExt}-${width}.webp`);
      expected.add(out);

      if (!(await isStale(src, out))) {
        outputBytes += (await stat(out)).size;
        cached++;
        continue;
      }

      try {
        await mkdir(path.dirname(out), { recursive: true });
        const buf = await sharp(src)
          // withoutEnlargement keeps a narrow source from being blown up. The
          // width ladder above already avoids generating pointless duplicates.
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: QUALITY })
          .toBuffer();

        await writeFile(out, buf);
        outputBytes += buf.byteLength;
        written++;
      } catch (err) {
        failures.push(`${rel} @${width}w: ${err.message}`);
      }
    }
  }

  // Drop variants whose source is gone, or whose width is no longer generated.
  let pruned = 0;
  if (existsSync(OUT_ROOT)) {
    for (const file of await collectOutputs(OUT_ROOT)) {
      if (!expected.has(file)) {
        await rm(file);
        pruned++;
      }
    }
    await removeEmptyDirs(OUT_ROOT);
  }

  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

  const mb = (n) => (n / 1024 / 1024).toFixed(1);
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    `images: ${sources.length} sources (${mb(sourceBytes)} MB) -> ` +
      `${written + cached} variants (${mb(outputBytes)} MB), ` +
      `${written} written, ${cached} cached, ${pruned} pruned, ${secs}s`,
  );
  console.log(`        widths ${ALL_WIDTHS.join('/')}, manifest: ${path.relative(ROOT, MANIFEST)}`);

  // A missing variant means the loader would emit a 404, so fail the build
  // rather than shipping broken images.
  if (failures.length) {
    console.error(`image optimization failed for ${failures.length} output(s):`);
    for (const line of failures.slice(0, 20)) console.error(`  ${line}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('image optimization failed:', err);
  process.exit(1);
});
