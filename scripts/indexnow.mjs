#!/usr/bin/env node
// IndexNow automation (TASK-038): submit every sitemap URL in one batch.
// Usage: node scripts/indexnow.mjs [--dry-run]
// Google and Bing sitemap ping endpoints are deprecated, so the supported
// routes are: IndexNow (Bing, Yandex and partners), the Sitemap line in
// robots.txt, and Search Console / Bing Webmaster sitemap submission.
const HOST = 'shafol.dpdns.org';
const KEY = 'shafol20261214indexnowkey123456';
const dryRun = process.argv.includes('--dry-run');

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!urls.length) { console.error('No URLs found in sitemap'); process.exit(1); }
console.log(`${urls.length} URLs from sitemap`);
if (dryRun) { console.log(urls.join('\n')); process.exit(0); }

const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyCheck.ok) { console.error(`Key file HTTP ${keyCheck.status}`); process.exit(1); }

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow HTTP ${res.status}`);
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
