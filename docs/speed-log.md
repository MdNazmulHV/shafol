# Speed log

Measured with curl (gzip transfer sizes, cache off). Browser DevTools numbers still owed for first-content timing.

## 2026-12-07 19:00 — homepage, after light redesign + logo swap

| Asset | Transfer size |
|---|---|
| / (HTML shell) | 716 B |
| CSS (index-*.css) | 6,260 B |
| JS main bundle (index-*.js) | 73,903 B |
| logo-mark.png (256px, compressed) | 10,614 B |
| Subtotal before fonts | 91,493 B |
| Google Fonts CSS | 13,284 B |
| woff2 subsets listed in the Fonts CSS | 22 files, 570,424 B total (upper bound: the browser loads only the subsets for characters actually used) |

Estimated homepage total: about 250-350 KB — under the 500 KB budget.

Notes:
- The logo swap (113 KB to 10.6 KB) saved about 102 KB on every page.
- Fonts are the biggest remaining weight and still load from Google at runtime. Phase 2 self-hosts Hind Siliguri + Poppins with only the weights used.
- First content under 2 seconds on Slow 4G: NOT measured yet. Needs a browser check (Chrome DevTools, Network tab, Slow 4G throttle) on the homepage and /free-demo.
