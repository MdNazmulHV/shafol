// Truthful sitemap generation (TASK-092).
//
// lastmod for a route is the latest commit date (%cs) touching that
// route's own source files, so a date is only published when Git
// history actually proves the page changed then. Rules:
//   - Full history: per-route `git log -1` over its source files.
//   - Shallow clone (some CI): if a file's latest visible commit is
//     the shallow boundary, its real change date is unknown, so
//     lastmod is omitted for that route instead of guessed. Set
//     VERCEL_DEEP_CLONE=1 (or fetch-depth: 0 in CI) for full dates.
//   - Uncommitted local edits: the file's mtime date, since the
//     built page really does contain that newer content.
//   - No Git at all: lastmod is omitted, never invented.
// Usage: node scripts/sitemap-lastmod.mjs [outPath]
//        (default public/sitemap.xml; prerender.mjs imports
//        buildSitemap() and writes dist/sitemap.xml at build time)
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SITE_URL = 'https://shafol.dpdns.org';

// Route -> source files whose change means the page content changed.
// Shared chrome (Header/Footer/Layout) is deliberately excluded: a
// nav tweak is not a significant content update for every page.
export const ROUTE_SOURCES = {
  '/': ['src/pages/Home.tsx'],
  '/services': ['src/pages/Services.tsx'],
  '/pricing': ['src/pages/Pricing.tsx'],
  '/enquiry': ['src/pages/Enquiry.tsx'],
  '/work': ['src/pages/Work.tsx', 'src/lib/demos.ts'],
  '/about': ['src/pages/About.tsx'],
  '/faq': ['src/pages/Faq.tsx', 'src/data/faqs.ts'],
  '/contact': ['src/pages/Contact.tsx'],
  '/privacy': ['src/pages/Privacy.tsx'],
  '/terms': ['src/pages/Terms.tsx'],
  '/tools': ['src/pages/Tools.tsx'],
  '/community': ['src/pages/Community.tsx'],
  '/ventures': ['src/pages/Ventures.tsx'],
  '/portfolio-website': ['src/pages/Spoke.tsx'],
  '/business-website': ['src/pages/Spoke.tsx'],
  '/landing-page': ['src/pages/Spoke.tsx'],
  '/website-designer-tangail': ['src/pages/Spoke.tsx'],
  '/blog': ['src/pages/Blog.tsx'],
  '/accessibility': ['src/pages/Blog.tsx'],
  '/whatsapp-order': ['src/pages/WhatsappOrder.tsx'],
  '/bn': ['src/pages/Bn.tsx'],
  '/bn/services': ['src/pages/Bn.tsx'],
  '/bn/pricing': ['src/pages/Bn.tsx'],
  '/bn/work': ['src/pages/Bn.tsx'],
  '/bn/about': ['src/pages/Bn.tsx'],
  '/bn/faq': ['src/pages/Bn.tsx'],
  '/bn/contact': ['src/pages/Bn.tsx'],
};
// Blog posts all render from Blog.tsx today.
for (const slug of [
  'portfolio-website-price-bangladesh', 'student-portfolio-website',
  'freelancer-portfolio-website', 'business-website-bangladesh',
  'landing-page-vs-website', 'website-designer-tangail-guide',
  'domain-hosting-ownership', 'portfolio-website-checklist',
  'ai-website-builder-bangladesh-vs-website-designer',
  'google-trends-category-keyword-research',
  'appear-in-chatgpt-gemini-answers-bangladesh-business',
  'student-portfolio-website-jobs-internships-bangladesh',
  'portfolio-template-vs-custom-website-bangladesh',
  'ai-chat-whatsapp-inquiry-business-website-bangladesh',
  'mobile-first-business-website-bangladesh',
  'bangla-voice-search-website-optimization',
  'garment-buying-house-website-bangladesh-trust-checklist',
  'ecommerce-website-bkash-nagad-bangladesh',
]) ROUTE_SOURCES[`/blog/${slug}`] = ['src/pages/Blog.tsx'];

function git(args) {
  try {
    return execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
  } catch { return null; }
}

const isShallow = git(['rev-parse', '--is-shallow-repository']) === 'true';
const headDate = git(['log', '-1', '--format=%cs']);
const gitDir = git(['rev-parse', '--git-dir']);
const shallowCommits = new Set(
  gitDir && existsSync(join(root, gitDir, 'shallow'))
    ? readFileSync(join(root, gitDir, 'shallow'), 'utf8').split('\n').filter(Boolean)
    : [],
);
// Dirty-file dates in the studio timezone, matching commit dates (%cs
// uses the author's timezone, +06:00 for this repo).
const dhakaDate = (d) => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(d);
const dirtyFiles = new Set(
  (git(['status', '--porcelain', '--', 'src']) || '')
    .split('\n').filter(Boolean).map((l) => l.slice(3).trim()),
);

export function lastmodFor(route) {
  const files = ROUTE_SOURCES[route];
  if (!files || !headDate) return null;
  const dates = [];
  for (const file of files) {
    if (dirtyFiles.has(file)) {
      try { dates.push(dhakaDate(statSync(join(root, file)).mtime)); } catch { /* ignore */ }
    } else {
      const line = git(['log', '-1', '--format=%H %cs', '--', file]);
      const [hash, date] = (line || '').split(' ');
      if (date && !shallowCommits.has(hash)) dates.push(date);
    }
  }
  return dates.length ? dates.sort().at(-1) : null;
}

export function buildSitemap(routes) {
  const urls = routes.map((route) => {
    const lastmod = lastmodFor(route);
    const loc = SITE_URL + (route === '/' ? '/' : route);
    return `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const out = process.argv[2] || join(root, 'public/sitemap.xml');
  const routes = Object.keys(ROUTE_SOURCES);
  // Keep the established sitemap order (main pages, spokes, blog, bn).
  const order = ['/', '/services', '/pricing', '/enquiry', '/work', '/about',
    '/faq', '/contact', '/privacy', '/terms', '/tools', '/community',
    '/portfolio-website', '/business-website', '/landing-page',
    '/website-designer-tangail', '/blog', '/accessibility'];
  const sorted = [...order, ...routes.filter((r) => r.startsWith('/blog/')),
    '/whatsapp-order', ...routes.filter((r) => r.startsWith('/bn'))];
  writeFileSync(out, buildSitemap(sorted));
  const dated = sorted.filter((r) => lastmodFor(r)).length;
  console.log(`sitemap: ${sorted.length} urls, ${dated} with proven lastmod` +
    `${isShallow ? ' (shallow clone: undated routes omitted, not guessed)' : ''} -> ${out}`);
}
