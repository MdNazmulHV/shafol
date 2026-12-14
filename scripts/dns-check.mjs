#!/usr/bin/env node
// Read-only DNS check (TASK-022, TASK-099, TASK-100) via DNS-over-HTTPS.
// Usage: node scripts/dns-check.mjs
const DOMAIN = 'shafol.dpdns.org';
async function lookup(name, type) {
  const r = await fetch(`https://dns.google/resolve?name=${name}&type=${type}`);
  const d = await r.json();
  return (d.Answer || []).map((a) => a.data);
}
const checks = [
  ['A apex', DOMAIN, 'A'],
  ['CNAME www', `www.${DOMAIN}`, 'CNAME'],
  ['MX', DOMAIN, 'MX'],
  ['TXT apex (SPF)', DOMAIN, 'TXT'],
  ['TXT _dmarc', `_dmarc.${DOMAIN}`, 'TXT'],
  ['CAA', DOMAIN, 'CAA'],
  ['DS', DOMAIN, 'DS'],
  ['NS', DOMAIN, 'NS'],
];
for (const [label, name, type] of checks) {
  const ans = await lookup(name, type);
  console.log(`${label}: ${ans.length ? ans.join(' | ') : 'NONE'}`);
}
