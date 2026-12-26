#!/usr/bin/env python3
"""Verify the built Shilpo BD site: links, images, WhatsApp, copy rules."""
import os, re, sys, urllib.parse, collections, base64

ROOT = os.path.dirname(os.path.abspath(__file__))
WA = "https://wa.me/8801521749687"
HYPE = ["সেরা জিনিস", "সীমিত অফার", "এখনই কিনুন", "limited offer", "buy now"]

pages = []
for dp, dns, fs in os.walk(ROOT):
    dns[:] = [d for d in dns if d not in ("assets-src", "__pycache__")]
    for f in fs:
        if f.endswith(".html"):
            pages.append(os.path.join(dp, f))

errors, imgrefs = [], collections.Counter()
for p in sorted(pages):
    rel = os.path.relpath(p, ROOT)
    s = open(p, encoding="utf-8").read()
    if "\u2014" in s:
        errors.append(f"{rel}: em dash found")
    if "eyebrow" in s.lower():
        errors.append(f"{rel}: eyebrow text found")
    for w in HYPE:
        if w in s.lower():
            errors.append(f"{rel}: selling hype found: {w}")
    for token in ('class="nav"', "<footer", 'class="wa"', WA, "01521-749687",
                  'lang="en"', 'name="viewport"'):
        if token not in s:
            errors.append(f"{rel}: missing {token}")
    for m in re.finditer(r'<img(?![^>]*\balt=)[^>]*>', s):
        errors.append(f"{rel}: img without alt: {m.group(0)[:80]}")
    urls = [m.group(1) for m in re.finditer(r'(?:href|src)="([^"]+)"', s) if "'+" not in m.group(1)]
    for m in re.finditer(r'srcset="([^"]+)"', s):
        urls += [part.strip().split()[0] for part in m.group(1).split(",") if part.strip()]
    urls += [m.group(1).strip("'\"") for m in re.finditer(r'url\(([^)]+)\)', s)]
    for u in urls:
        if u.startswith(("http://", "https://", "mailto:", "tel:", "#", "data:")):
            continue
        path = urllib.parse.urlparse(u).path
        if path.endswith(".webp"):
            imgrefs[path] += 1
        target = os.path.join(ROOT, path.lstrip("/"))
        if not (os.path.isfile(target) or os.path.isfile(os.path.join(target, "index.html"))):
            errors.append(f"{rel}: broken internal reference {u}")

# every referenced webp needs a b64 twin that decodes to the same bytes (push ships the twin)
for path in sorted(imgrefs):
    f = os.path.join(ROOT, path.lstrip("/"))
    if not os.path.isfile(f + ".b64"):
        errors.append(f"{path}: missing b64 twin")
    elif base64.b64decode(open(f + ".b64").read()) != open(f, "rb").read():
        errors.append(f"{path}: b64 twin does not match webp")

css = open(os.path.join(ROOT, "assets/style.css"), encoding="utf-8").read()
for token in ("overflow-x:clip", "minmax(min(260px,100%)", "@media(max-width:760px)",
              "safe-area-inset-bottom"):
    if token not in css:
        errors.append(f"style.css: missing mobile safeguard {token}")

print(f"pages: {len(pages)}")
print("image references:", dict(imgrefs.most_common()))
if errors:
    print(f"FAIL: {len(errors)} errors")
    for e in errors[:50]:
        print(" -", e)
    sys.exit(1)
print("OK: all internal links and image references resolve; header, footer and "
      "WhatsApp 01521749687 present on every page; no em dash, eyebrow or hype.")
