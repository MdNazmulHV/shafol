# Alternative routes for blocked items (2026-12-14)

## WebP variants (TASK-033)
Vercel image optimization endpoint returns 404 on this project, so it is
not a route. `scripts/webp-variants.mjs` generates 480 and 800 width WebP
files into `dist/` at build time from the existing JPGs, so no binary
upload is needed. It is a safe no-op until `sharp` is added to
devDependencies with an updated `package-lock.json`. Only after a build
with sharp succeeds should demo `img srcSet` point at the generated
files, otherwise they would 404. ELS WebP srcset is already live.

## IndexNow and sitemap ping (TASK-038, TASK-021)
`scripts/indexnow.mjs` now submits every sitemap URL (34 on 2026-12-14,
HTTP 200) instead of 3 hardcoded URLs. Run it after each production
deploy. Google and Bing sitemap ping endpoints are deprecated and must
not be used. Supported routes: IndexNow, the Sitemap line in robots.txt,
Search Console and Bing Webmaster sitemap submission.

## DNS exact records needed (TASK-022, TASK-099, TASK-100)
Verified 2026-12-14 with `scripts/dns-check.mjs` (DNS-over-HTTPS):
apex A 216.198.79.1, www CNAME cname.vercel-dns.com, NS
dns1/dns2.digitalplat.org, and no MX, TXT, DMARC, CAA or DS records.
www DNS is correct but www is not attached in Vercel, so
https://www.shafol.dpdns.org does not serve. A www to apex redirect is
now in vercel.json, but it only takes effect after the owner adds
www.shafol.dpdns.org in Vercel Domains with redirect to apex.

No mail is sent from this domain (no MX). Add these at DigitalPlat DNS
to prevent spoofing, and replace them if a mail provider is chosen:
- MX @ priority 0 value "." (null MX, no mail accepted)
- TXT @ "v=spf1 -all"
- TXT _dmarc "v=DMARC1; p=reject; adkim=s; aspf=s"
DKIM cannot exist without a mail provider to issue a selector key.
- CAA @ 0 issue "letsencrypt.org"
- CAA @ 0 issuewild ";"
DNSSEC: this is a subdomain of dpdns.org. A DS record must be published
by the parent zone, so DNSSEC needs DigitalPlat support and cannot be
done from this repo or from subdomain DNS alone.

## Form fallback (TASK-078, TASK-079)
Honeypot was already live. Added in `src/lib/formFallback.ts` and wired
into the enquiry form: client rate limit (3 submits per 10 minutes),
local lead backup in localStorage before insert, cleared on success,
and a WhatsApp link with the typed shop name on the error panel.
Turnstile still needs the owner site key and secret key. Sheet
redundancy still needs a Sheet webhook or service account.

## Staging noindex (TASK-088)
Already live in vercel.json: X-Robots-Tag noindex, nofollow on
*.vercel.app hosts, and the legacy vercel.app domains 308 to apex.

## Secret scan (TASK-102)
CI workflow push is blocked, so `scripts/secret-scan.mjs` is the
fallback. Run it before every push: `node scripts/secret-scan.mjs .`
It prints file and pattern name only, never values. GitHub code search
on 2026-12-14 found no private keys or tokens; the only service_role
match is a comment in the Supabase migration.
