#!/usr/bin/env node
// Internal anchor audit (TASK-095).
// Crawls every sitemap route and reports, per route: how many other
// pages link to it (all links, and body-only with header/footer
// stripped), distinct anchor texts, and empty anchors. Exits 1 when
// a route is orphaned (no inbound internal link) or an anchor has
// no text, so it can gate a build.
// Usage: node scripts/anchor-audit.mjs [distDir | baseUrl]
//        default: ./dist when it exists, else https://shafol.dpdns.org
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const arg = process.argv[2];
const local = arg ? existsSync(arg) : existsSync('dist');
const base = (arg && !local ? arg : 'https://shafol.dpdns.org').replace(/\/$/, '');
const distDir = local ? (arg || 'dist') : null;

const sitemap = local
  ? readFileSync(join(distDir, 'sitemap.xml'), 'utf8')
  : await (await fetch(`${base}/sitemap.xml`)).text();
const routes = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)]
  .map((m) => m[1] || '/');
if (!routes.length) { console.error('anchor-audit: no routes in sitemap'); process.exit(1); }

async function pageHtml(route) {
  if (local) {
    const file = route === '/' ? join(distDir, 'index.html') : join(distDir, `${route.slice(1)}.html`);
    return existsSync(file) ? readFileSync(file, 'utf8') : '';
  }
  const r = await fetch(base + (route === '/' ? '/' : route));
  return r.ok ? r.text() : '';
}

const inbound = new Map(routes.map((r) => [r, new Set()]));
const bodyInbound = new Map(routes.map((r) => [r, new Set()]));
const anchors = new Map(routes.map((r) => [r, new Map()]));
let emptyAnchors = 0;

for (const route of routes) {
  const html = await pageHtml(route);
  const body = html
    .replace(/<header[\s\S]*?<\/header>/gi, '')
    .replace(/<footer[\s\S]*?<\/footer>/gi, '');
  for (const [doc, inboundMap] of [[html, inbound], [body, bodyInbound]]) {
    for (const m of doc.matchAll(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
      let href = m[1].split('#')[0].split('?')[0];
      if (href.startsWith(base)) href = href.slice(base.length) || '/';
      if (!inbound.has(href) || href === route) continue;
      inboundMap.get(href).add(route);
      if (doc === html) {
        const text = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        if (!text) emptyAnchors++;
        const seen = anchors.get(href);
        seen.set(text || '(empty)', (seen.get(text || '(empty)') || 0) + 1);
      }
    }
  }
}

let orphans = 0;
for (const route of routes) {
  const n = inbound.get(route).size;
  const b = bodyInbound.get(route).size;
  if (n === 0) orphans++;
  const texts = [...anchors.get(route).entries()]
    .sort((a, z) => z[1] - a[1]).slice(0, 3)
    .map(([t, c]) => `${JSON.stringify(t)}x${c}`).join(', ');
  console.log(`${n === 0 ? 'ORPHAN' : 'ok    '} ${route} inbound=${n} body=${b} anchorTexts=${anchors.get(route).size}${texts ? ` top: ${texts}` : ''}`);
}
const bodyOnly = routes.filter((r) => bodyInbound.get(r).size === 0);
console.log(`Summary: ${routes.length} routes, ${orphans} orphans, ${bodyOnly.length} with no body link (${bodyOnly.join(', ') || 'none'}), ${emptyAnchors} empty anchors`);
process.exit(orphans || emptyAnchors ? 1 : 0);
