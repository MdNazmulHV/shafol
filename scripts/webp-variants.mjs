#!/usr/bin/env node
// WebP variants at build time (TASK-033), no binary upload needed.
// Converts public/demo-*.jpg and public/hero-video-poster.jpg into
// dist/<name>-480.webp and dist/<name>-800.webp using sharp.
// Safe no-op when sharp is not installed yet: add sharp to devDependencies
// with an updated package-lock.json, then run this after `vite build`
// and point demo img srcSet at the generated files. Until then the
// existing JPGs keep serving, so nothing can 404.
// Usage: node scripts/webp-variants.mjs [--strict]
import { readdirSync, existsSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const strict = process.argv.includes('--strict');
let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.log('sharp not installed, skipping WebP variants');
  process.exit(strict ? 1 : 0);
}
if (!existsSync('dist')) mkdirSync('dist');
const files = readdirSync('public').filter((f) => /^(demo-.*|hero-video-poster)\.jpg$/.test(f));
for (const file of files) {
  const name = basename(file, '.jpg');
  for (const width of [480, 800]) {
    await sharp(join('public', file)).resize({ width }).webp({ quality: 72 }).toFile(join('dist', `${name}-${width}.webp`));
    await sharp(join('public', file)).resize({ width }).avif({ quality: 55 }).toFile(join('dist', `${name}-${width}.avif`));
  }
}
console.log(`WebP variants generated for ${files.length} images`);
