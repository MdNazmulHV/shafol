# TeaVerse website v2 build notes
Built 24 Dec 2026, local only, NOT deployed publicly.
Pages: index, menu, story, gallery, visit. Shared css/style.css, js/main.js.
Mix: Chai Thela poster hero (huge script logo, portrait dish overlapping, pill nav),
Chaayos portrait 3:4 tiles + bento, Chai Point honest stats band + dark split story.
Dark maroon/amber/cream, logo orange #E86A1C, real traced logo SVG header/footer/hero.
Motion: rotating dish, scroll-scrubbed realistic pour (v1 frames), menu tabs slide top to bottom, reveals, reduced-motion respected.
Hero picture element: separate desktop 3:4 / tablet square / mobile 4:5 crops from real photos.
Real-first: hero, tiles (tandoori/malai), bento (stadium/pasta/chaap/chocolate), split stall,
menu photos (tandoori/malai/chocolate/horlicks/coffee/lemon/pasta/chaap/honey nuts),
gallery 10 of 13, story owners + Al-Amin/Sharif, visit stall. Generated only gaps:
pour frames, dudh cha, kaju badam, special cha, luchi, overhead spread.
Consent pending: owners-portrait and alamin-sharif used only in story context; confirm partner
consent before public deploy. No customer faces in hero. FB low-res (lemon mint, honey nuts,
chaap carousel) used small only.
Truth: no current price/phone/hours/rating/open claim. Menu archive 2022-23 labelled.
TeaVerse2 not linked (personal profile, not a Page).
Verified: local server 200, screenshots desktop 1440x900 + mobile 390x844 all 5 pages + pour,
scrollWidth within viewport on all (no horizontal overflow).

Premium hero pass 25 Dec 2026: user chose premium hero before deploy. 12 generated
photoreal hero images in assets/hero-premium/ (Tandoori Cha, Malai Cha, Chicken Pasta,
Chaap+Luchi x desktop 3:4 1200x1600 / tablet 1:1 1400x1400 / mobile 4:5 1280x1600,
separately generated not crops, WebP q82, dark maroon-brown, steam visible, no red table/
text/logo/faces). index.html picture sources updated 12/12, rotation/dots/names/logo unchanged.
Verified Playwright desktop 1440x900, tablet 834x1112, mobile 390x844: no overflow
(scrollWidth=innerWidth), rotation Tandoori->Malai works. Screenshots screenshots/premium/.
Caveats: tandoori desktop + malai tablet steam wisps fade to top edge (natural, not hard cut).
Generated stand-ins, real photos remain elsewhere on site. NOT deployed.

Gallery memory archive 25 Dec 2026: gallery.html rebuilt as full archive.
Pool 195 posts (150 FB + 45 IG); 134 post thumbnails downloaded (61 text/quote
posts had no image), plus 43 existing real photos = 177 files, 140 unique after
perceptual-hash dedupe, 82 shown after excluding quote/encyclopedia graphics,
AI images, logo-only, map screenshots, stock and near-duplicate crops.
Categories Cha 27, People 25, Food 12, Stall 10, Menu 4, Moments 4, with date
captions, filters, masonry, lazy load, lightbox prev/next/keyboard.
Images in assets/gallery/ WebP max 1000px, 4.0MB total. Only gallery.html and
assets/gallery/ edited (deploy agent parallel). People photos are memory archive;
names only where known from captions.

Owners + gallery live 25 Dec 2026: Owners section added story.html#owners and home
teaser before Visit. Round profile photos assets/owners/fazle-siam.jpg (ফজলে সিয়াম,
Founder at TeaVerse) and mahadi-hassan-eimon.jpg (Mahadi Hassan Eimon, আগের ওনার).
Copy: business currently closed, they handed TeaVerse to Nazmul who built its brand,
memory kept with respect. No written-agreement claim. Grid auto-fit ready for 2 more
owners. Redeployed Vercel production same project teaverse-website, deployment
dpl_8xUmkU4k8KaFhGFaa49p9BAsfYqP READY, alias teaverse-website.vercel.app.
Deploy copy in /tmp/tv-deploy recompressed 48 images under 88KB (CLI arg limit),
originals untouched. Verified live 200: home, menu, story, gallery, visit, css, js,
both owner photos, gallery 82/82 images. Screenshots screenshots/owners/ (local same
build; live screenshot blocked by tunnel error in headless Chromium).

Unseen Bangladesh UI + truth copy 25 Dec 2026: no italic anywhere (grep zero,
em/i upright, italic font axis removed). Floating glass pill nav, full-screen
night hero image, glass quick bar Cha/Food/Gallery/Visit, feature row, signature
cards hover zoom rounded, gallery strip 6, footer finishing full-width image all
pages. Invented poetic lines removed: owners Alia entrepreneurs factual, menu
occasion cards replaced with dated record cards, owners filler removed, visit
says business closed archive, pour phases factual. Banned phrases grep zero.
Deployed Vercel production dpl_EF8QJtRvHAd8HRKiPZnUm15GPoNu, live 200 all pages.
Screenshots screenshots/unseen/ desktop+mobile home, desktop menu.

Light redesign + Teas live 25 Dec 2026: light mode white theme, EN/BN language
toggle, founders section now 4 owners (assets/owners/ fazle-siam.jpg,
mahadi-hassan-eimon.jpg, al-amin.jpg, sharif.jpg), gallery natural masonry,
verified menu, pour sequence rebuilt as 8 frames assets/pour-seq/pour-01..08.webp.
New teas.html (31 teas, assets/teas/*.webp) with Teas nav link between Menu and
Story on all 6 pages. Deployed Vercel production same project teaverse-website,
deployment dpl_5aP6hfZJ7kgyQnDA2orWufEvk9Z9 READY, alias
teaverse-website.vercel.app (first attempt dpl_BFnsvZ2xiDhzrRQ2CtM7yQ1LvMGm
superseded minutes later after a teas.html edit landed mid-deploy).
Deploy copy staged /tmp/tv-deploy (228 files; screenshots/, BUILD-NOTES.md and
assets/teas/raw/ generation scratch excluded), 53 images recompressed under
88KB in the copy only (CLI arg limit), originals untouched; unchanged files
referenced by SHA from earlier uploads, 94 files uploaded this round.
Verified live 200: /, menu, story, gallery, visit, teas, css/style.css,
js/main.js, assets/pour-seq/pour-08.webp, assets/owners/al-amin.jpg and
sharif.jpg; live index/story HTML contain Shafol Ventures, story contains
The Founders, live index and teas.html byte-identical to staged copies.

All Types of Tea page 25 Dec 2026: teas.html + assets/teas/ only, NOT deployed,
other pages untouched. 31 teas: 13 Bangladesh (seven layer Sreemangal, tandoori,
malai, rong, dudh, lebu, ada, masala, Kashmiri, Sylhet garden, CTC, orthodox,
green) + 18 world (Assam, Darjeeling, Ceylon, Earl Grey, English Breakfast,
matcha, sencha, oolong, pu-erh, white, jasmine, chamomile, rooibos, Moroccan
mint, Turkish cay, Thai iced, bubble, chai latte). Each origin/taste/served
EN+BN data-en/data-bn, source link per card. Filters All/Bangladesh/World/
Black/Green/Milk cha/Herbal/Iced verified (31/13/2 herbal), BN toggle verified.
Images: real TeaVerse photos tandoori/malai/Kashmiri, other 28 generated
tea-only no people/hands, white tabletop, WebP, no text on images. Raw sheets
in ~/workspace/t-verse/teas-raw/. Light white page, self-contained inline CSS.
NAV INTEGRATION NEEDED: add Teas link (teas.html, data-en Teas data-bn চা) to
nav of index/menu/story/gallery/visit, between Menu and Story, then deploy.
Screenshots screenshots/teas/ desktop+mobile+BN, no overflow.

Menu restore 25 Dec 2026: user said previous menu style good, long tall images bad.
Root cause: signature tiles huge at top, side menu photo stretched tall.
Fix local ready: ruled board first after hero, tabs Cha/Coffee-Coolers/Food,
items slide top-bottom, hover/tap photo swap side capped 25rem 4/5 height auto,
signature tiles compact 3:4 label band below board, premium no-human tile/side
images proper crops, verified archive menu/prices, EN/BN, no italic/em dash.
Screenshots screenshots/menu-restore/ desktop+mobile+tiles verified visually.
Deploy attempted: all 276 files uploaded to Vercel, create_deployment failed
402 payment_required api-deployments-free-per-day more than 100, retry in 24h.
Live still previous version 200. Redeploy same files when limit resets.

Story audit + footer Shafol backlink 25 Dec 2026: story gaps/timeline dangling
line/mobile stats+founders fixed locally, screenshots/story-audit before/after
EN+BN. Footer all 6 pages: TeaVerse is a Shafol Ventures business, by Shafol,
Your Digital Business Solution, linked https://shafol.dpdns.org EN/BN.
Deploy attempt blocked: Vercel 402 api-deployments-free-per-day, retry 24h.
Local ready, live still previous deployment.
