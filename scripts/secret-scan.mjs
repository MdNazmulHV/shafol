#!/usr/bin/env node
// Secret scan fallback (TASK-102) until CI workflow push is unblocked.
// Usage: node scripts/secret-scan.mjs [dir]   (default: current directory)
// Prints file and pattern name only, never the matched value.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const root = process.argv[2] || '.';
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'dist-ssr']);
const TEXT_EXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.html', '.txt', '.xml', '.sql', '.yml', '.yaml', '.env', '.example', '']);
const PATTERNS = [
  ['private-key', /-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['github-token', /\bgh[pousr]_[A-Za-z0-9]{30,}\b/],
  ['aws-access-key', /\bAKIA[0-9A-Z]{16}\b/],
  ['openai-style-key', /\bsk-[A-Za-z0-9]{32,}\b/],
  ['supabase-service-role-jwt', /"role"\s*:\s*"service_role"/],
  ['generic-secret-assignment', /(api[_-]?key|secret|password)\s*[:=]\s*['"][^'"]{16,}['"]/i],
];
let hits = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { walk(path); continue; }
    if (!TEXT_EXT.has(extname(name)) || statSync(path).size > 1024 * 1024) continue;
    const text = readFileSync(path, 'utf8');
    for (const [label, re] of PATTERNS) {
      if (re.test(text)) { console.log(`HIT ${label} ${path}`); hits++; }
    }
  }
}
walk(root);
console.log(hits ? `${hits} possible secret(s) found` : 'No secrets found');
process.exit(hits ? 1 : 0);
