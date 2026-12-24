#!/usr/bin/env python3
"""Build the served hero images for Unseen Japan from the staging area.

Reads  <staging>/credits.json                       (source of truth, 943 slots)
       <staging>/wiring/exclusions.json             (optional slot_ids to skip)
Writes public/images/places/<place_id>/hero.webp
       public/images/hubs/<hub-dir>/hero.webp       (hub-dir = basename of the
                                                     directory in webp_filename,
                                                     e.g. hub-region-kanto-hero)
       src/data/images.json                         (the wiring contract)

Served images are WebP, quality 88-90 (default 88), max width 1600
(default; never upscaled), encoded from the staged 1920px WebP by default.
Masters stay out of the repo: they are never copied in, and are only *read*
from staging if --source master/auto is explicitly requested. Defaults were
picked from a 63-image sample of the 943 credits: staged-WebP source at
1600px/q88/method-5 estimates ~339 MB served total, under the <350 MB
target, while encoding from masters at 1600px estimates ~363 MB.

Idempotent: a destination that already exists with the expected dimensions
and is at least as new as its source is left untouched, and images.json is
only rewritten when its content actually changes (so the "generated"
timestamp is stable across no-op reruns). After changing --quality (which
does not change dimensions), rerun with --force.

Exclusions file formats accepted (slot_ids to skip):
  ["PLACE-...", "HUB-..."]
  [{"slot_id": "PLACE-...", ...}, ...]
  {"exclusions": [...]} / {"slot_ids": [...]} / {"excluded": [...]}
  {"PLACE-...": "reason", ...}

Usage:
  python3 scripts/build-images.py [--staging DIR] [--repo DIR]
                                  [--max-width 1600] [--quality 88]
                                  [--source auto|master|webp]
                                  [--jobs N] [--method 5] [--force] [--no-prune]

Requires Pillow (python3 -m pip install Pillow).
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed
from datetime import datetime, timezone
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:  # pragma: no cover
    sys.exit("Pillow is required: python3 -m pip install Pillow")

DEFAULT_STAGING = Path.home() / "workspace" / "unseen-japan-images"
TARGET_BYTES = 350_000_000  # served total target: < 350 MB (decimal)
SAFE_SEGMENT = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]*$")


# --------------------------------------------------------------------------- #
# Input parsing
# --------------------------------------------------------------------------- #
def load_exclusions(path: Path) -> set[str]:
    """Return the set of slot_ids to skip, tolerating several file shapes."""
    if not path.is_file():
        return set()
    raw = json.loads(path.read_text(encoding="utf-8"))

    items: object = raw
    if isinstance(raw, dict):
        for key in ("exclusions", "slot_ids", "excluded", "exclude", "skip"):
            if key in raw:
                items = raw[key]
                break
        else:
            # Mapping of slot_id -> reason/anything.
            return {str(k) for k in raw}

    excluded: set[str] = set()
    if isinstance(items, list):
        for item in items:
            if isinstance(item, str):
                excluded.add(item)
            elif isinstance(item, dict) and item.get("slot_id"):
                excluded.add(str(item["slot_id"]))
    elif isinstance(items, dict):
        excluded = {str(k) for k in items}
    return excluded


def clean_name(name: str) -> str:
    """Drop trailing parentheticals, e.g. 'Kanto (212 places)' -> 'Kanto'."""
    return re.sub(r"\s*\([^)]*\)\s*$", "", name or "").strip()


def alt_bn(row: dict) -> str:
    """Simple Bangla alt template built from the (English) name."""
    name = clean_name(row.get("name") or "") or (row.get("alt_en") or "").strip()
    return f"{name}, জাপান" if name else "জাপান"


def plan_row(row: dict, staging: Path, repo: Path, source_mode: str) -> dict:
    """Resolve one credits row to its contract key, src, dest and source file."""
    slot_id = str(row.get("slot_id") or "")
    if slot_id.startswith("PLACE-"):
        place_id = str(row.get("place_id") or "")
        if not SAFE_SEGMENT.match(place_id):
            raise ValueError(f"{slot_id}: unsafe place_id {place_id!r}")
        key = f"place:{place_id}"
        rel = Path("images") / "places" / place_id / "hero.webp"
    elif slot_id.startswith("HUB-"):
        suffix = slot_id[len("HUB-"):]
        if not SAFE_SEGMENT.match(suffix):
            raise ValueError(f"{slot_id}: unsafe hub suffix {suffix!r}")
        key = f"hub:{suffix}"
        # Dest dir from the slot, not the staging path: third-pass hub
        # files are flat (…/webp/hub/<name>.webp), older ones nested.
        rel = Path("images") / "hubs" / f"hub-{suffix}" / "hero.webp"
    elif slot_id.startswith("TRAIN-"):
        suffix = slot_id[len("TRAIN-"):]
        if not SAFE_SEGMENT.match(suffix):
            raise ValueError(f"{slot_id}: unsafe train suffix {suffix!r}")
        key = f"hub:train-{suffix}"
        rel = Path("images") / "hubs" / f"train-{suffix}" / "hero.webp"
    elif slot_id.startswith("DIARY-"):
        suffix = slot_id[len("DIARY-"):]
        if not SAFE_SEGMENT.match(suffix):
            raise ValueError(f"{slot_id}: unsafe diary suffix {suffix!r}")
        key = f"hub:diary-{suffix}"
        rel = Path("images") / "hubs" / f"diary-{suffix}" / "hero.webp"
    elif slot_id.startswith("SITE-HOME"):
        key = "hub:home-hero"
        rel = Path("images") / "hubs" / "home-hero" / "hero.webp"
    else:
        raise ValueError(f"unknown slot_id prefix: {slot_id!r}")

    master = staging / str(row.get("filename") or "")
    staged_webp = staging / str(row.get("webp_filename") or "")
    if source_mode == "master":
        source = master
    elif source_mode == "webp":
        source = staged_webp
    else:  # auto: master for a single-generation encode, else staged WebP
        source = master if master.is_file() else staged_webp

    return {
        "slot_id": slot_id,
        "key": key,
        "row": row,
        "source": source,
        "dest": repo / "public" / rel,
        "src": "/" + rel.as_posix(),
    }


# --------------------------------------------------------------------------- #
# Image work (runs in worker processes)
# --------------------------------------------------------------------------- #
def expected_size(source: Path, max_width: int) -> tuple[int, int]:
    with Image.open(source) as im:
        im = ImageOps.exif_transpose(im)
        width, height = im.size
    if width > max_width:
        height = max(1, round(height * max_width / width))
        width = max_width
    return width, height


def build_one(job: dict) -> dict:
    """Encode one served WebP unless the destination is already up to date."""
    source, dest = Path(job["source"]), Path(job["dest"])
    max_width, quality, force = job["max_width"], job["quality"], job["force"]

    width, height = expected_size(source, max_width)

    if not force and dest.is_file() and dest.stat().st_mtime >= source.stat().st_mtime:
        try:
            with Image.open(dest) as existing:
                if existing.format == "WEBP" and existing.size == (width, height):
                    return {"key": job["key"], "status": "skipped",
                            "width": width, "height": height,
                            "bytes": dest.stat().st_size}
        except Exception:
            pass  # unreadable destination: fall through and rewrite it

    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_name(f".hero.{os.getpid()}.tmp.webp")
    try:
        with Image.open(source) as im:
            im = ImageOps.exif_transpose(im)
            # Keep alpha only if the source really has it; photos become RGB.
            if im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info):
                im = im.convert("RGBA")
            else:
                im = im.convert("RGB")
            if im.width > max_width:  # downscale only, never upscale
                im = im.resize((width, height), Image.LANCZOS)
            # No EXIF/ICC passthrough: served files stay lean, credits live
            # in images.json.
            im.save(tmp, "WEBP", quality=quality, method=job.get("method", 5))
        os.replace(tmp, dest)  # atomic publish
    finally:
        tmp.unlink(missing_ok=True)

    return {"key": job["key"], "status": "written",
            "width": width, "height": height, "bytes": dest.stat().st_size}


# --------------------------------------------------------------------------- #
# Main
# --------------------------------------------------------------------------- #
def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--staging", type=Path, default=DEFAULT_STAGING,
                        help=f"staging dir with credits.json (default {DEFAULT_STAGING})")
    parser.add_argument("--repo", type=Path,
                        default=Path(__file__).resolve().parent.parent,
                        help="code repo root (default: parent of scripts/)")
    parser.add_argument("--max-width", type=int, default=1600,
                        help="max served width in px, never upscale (default 1600)")
    parser.add_argument("--quality", type=int, default=88,
                        help="WebP quality, 88-90 only (default 88)")
    parser.add_argument("--source", choices=("auto", "master", "webp"),
                        default="webp",
                        help="encode from staged WebP (default), staging master, "
                             "or auto (master if present, else staged WebP)")
    parser.add_argument("--jobs", type=int, default=min(4, os.cpu_count() or 1),
                        help="parallel encoder processes (default up to 4)")
    parser.add_argument("--method", type=int, default=5, choices=range(7),
                        help="WebP encoder effort 0-6 (default 5: ~2%% smaller "
                             "than 4; 6 saves ~1%% more but is much slower)")
    parser.add_argument("--force", action="store_true",
                        help="re-encode everything (e.g. after a quality change)")
    parser.add_argument("--no-prune", action="store_true",
                        help="keep served hero.webp files no longer in credits/"
                             "newly excluded instead of removing them")
    args = parser.parse_args(argv)

    if not 88 <= args.quality <= 90:
        parser.error("--quality must be within 88-90 (no quality compromise below 88)")
    if args.max_width < 1:
        parser.error("--max-width must be positive")

    staging, repo = args.staging.expanduser(), args.repo.expanduser()
    credits_path = staging / "credits.json"
    if not credits_path.is_file():
        sys.exit(f"credits.json not found: {credits_path}")
    credits = json.loads(credits_path.read_text(encoding="utf-8"))
    if isinstance(credits, dict):  # tolerate {"images": [...]} / {"credits": [...]}
        credits = credits.get("images") or credits.get("credits") or []
    if not isinstance(credits, list):
        sys.exit(f"unexpected credits.json shape in {credits_path}")

    excluded = load_exclusions(staging / "wiring" / "exclusions.json")
    known_slots = {str(r.get("slot_id")) for r in credits}
    unknown_excluded = sorted(excluded - known_slots)
    if unknown_excluded:
        print(f"warning: {len(unknown_excluded)} excluded slot_id(s) not in "
              f"credits.json: {', '.join(unknown_excluded[:10])}"
              f"{' ...' if len(unknown_excluded) > 10 else ''}")

    plans, errors, seen_keys, seen_dests = [], [], set(), set()
    n_excluded = 0
    for row in credits:
        if str(row.get("slot_id")) in excluded:
            n_excluded += 1
            continue
        try:
            plan = plan_row(row, staging, repo, args.source)
        except ValueError as exc:
            errors.append(str(exc))
            continue
        if plan["key"] in seen_keys:
            errors.append(f"duplicate contract key: {plan['key']}")
            continue
        if plan["dest"] in seen_dests:
            errors.append(f"duplicate destination: {plan['dest']}")
            continue
        if not plan["source"].is_file():
            errors.append(f"{plan['slot_id']}: source missing: {plan['source']}")
            continue
        seen_keys.add(plan["key"])
        seen_dests.add(plan["dest"])
        plans.append(plan)

    # Aliases: duplicate place entries for the same subject reuse a verified
    # staging image (wiring/aliases.json: target place_id -> source place_id).
    # Used when the target's own downloaded image was excluded as wrong/weak
    # but a sibling entry's image was visually verified for the same place.
    aliases_path = staging / "wiring" / "aliases.json"
    if aliases_path.is_file():
        aliases = json.loads(aliases_path.read_text(encoding="utf-8"))
        by_place = {str(p["row"].get("place_id")): p for p in plans
                    if p["key"].startswith("place:")}
        credit_by_place = {str(r.get("place_id")): r for r in credits}
        for target, source_place in sorted(aliases.items()):
            key = f"place:{target}"
            if key in seen_keys:
                continue
            source_plan = by_place.get(str(source_place))
            if source_plan is None:
                errors.append(f"alias {target}: source place {source_place} not wired")
                continue
            rel = Path("images") / "places" / target / "hero.webp"
            dest = repo / "public" / rel
            if dest in seen_dests:
                errors.append(f"alias {target}: duplicate destination {dest}")
                continue
            row = dict(source_plan["row"])
            target_row = credit_by_place.get(target)
            if target_row:  # keep target name/alt, source credit/licence
                for field in ("name", "alt_en"):
                    if target_row.get(field):
                        row[field] = target_row[field]
            seen_keys.add(key)
            seen_dests.add(dest)
            plans.append({"slot_id": f"ALIAS-{target}", "key": key, "row": row,
                          "source": source_plan["source"], "dest": dest,
                          "src": "/" + rel.as_posix()})

    # Extra contract keys sharing an already-planned file (no extra encode):
    # trains are collected per service (TRAIN-nozomi) but the Trains table
    # looks up per route id (hub:train-tokyo-kyoto-nozomi); diary images
    # are collected per article title but Diary looks up per article slug.
    extra_keys: dict[str, dict] = {}
    trains_ts = repo / "src" / "data" / "trains.ts"
    if trains_ts.is_file():
        by_name = {str(p["row"].get("name")): p for p in plans
                   if p["slot_id"].startswith("TRAIN-")}
        for route_id, service in re.findall(
                r'\{ id: "([^"]+)", name: "([^"]+)"',
                trains_ts.read_text(encoding="utf-8")):
            plan = by_name.get(service)
            if plan is None:
                errors.append(f"train route {route_id}: no image for {service!r}")
            else:
                extra_keys[f"hub:train-{route_id}"] = plan
    diary_ts = repo / "src" / "data" / "diary.ts"
    if diary_ts.is_file():
        by_title = {str(p["row"].get("name")): p for p in plans
                    if p["slot_id"].startswith("DIARY-")}
        for slug, title in re.findall(
                r'slug: "([^"]+)", title: "([^"]+)"',
                diary_ts.read_text(encoding="utf-8")):
            plan = by_title.get(title)
            if plan is None:
                errors.append(f"diary article {slug}: no image for title {title!r}")
            elif f"hub:diary-{slug}" not in seen_keys:
                extra_keys[f"hub:diary-{slug}"] = plan

    if errors:
        for error in errors:
            print(f"error: {error}", file=sys.stderr)
        sys.exit(f"{len(errors)} error(s); nothing written")

    # Encode (parallel; each job owns its destination).
    jobs = [{"key": p["key"], "source": str(p["source"]), "dest": str(p["dest"]),
             "max_width": args.max_width, "quality": args.quality,
             "force": args.force, "method": args.method} for p in plans]
    results: dict[str, dict] = {}
    if args.jobs > 1 and len(jobs) > 1:
        with ProcessPoolExecutor(max_workers=args.jobs) as pool:
            futures = [pool.submit(build_one, job) for job in jobs]
            for future in as_completed(futures):
                result = future.result()  # encoder errors abort loudly
                results[result["key"]] = result
    else:
        for job in jobs:
            result = build_one(job)
            results[result["key"]] = result

    # Prune served heroes that are excluded / no longer in credits, so an
    # exclusion actually unwires the image instead of leaving it served.
    pruned = 0
    if not args.no_prune:
        desired = {p["dest"] for p in plans}
        for kind in ("places", "hubs"):
            root = repo / "public" / "images" / kind
            if not root.is_dir():
                continue
            for hero in sorted(root.glob("*/hero.webp")):
                if hero not in desired:
                    hero.unlink()
                    pruned += 1
                    try:
                        hero.parent.rmdir()  # only if now empty
                    except OSError:
                        pass

    # Contract file. Rewrite only on real change so reruns are no-ops.
    images = {}
    for plan in plans:
        row, result = plan["row"], results[plan["key"]]
        images[plan["key"]] = {
            "src": plan["src"],
            "alt": row.get("alt_en") or clean_name(row.get("name") or ""),
            "altBn": alt_bn(row),
            "author": row.get("author") or "",
            "licence": row.get("licence") or "",
            "attribution": row.get("attribution") or "",
            "sourceUrl": row.get("source_url") or "",
            "width": result["width"],
            "height": result["height"],
        }
    for key, plan in extra_keys.items():
        images[key] = dict(images[plan["key"]])
    images = dict(sorted(images.items()))

    contract_path = repo / "src" / "data" / "images.json"
    contract_path.parent.mkdir(parents=True, exist_ok=True)
    generated = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    if contract_path.is_file():
        try:
            previous = json.loads(contract_path.read_text(encoding="utf-8"))
            if previous.get("images") == images and previous.get("generated"):
                generated = previous["generated"]  # unchanged: keep stamp
        except (ValueError, AttributeError):
            pass
    contract_text = json.dumps({"generated": generated, "images": images},
                               ensure_ascii=False, indent=2) + "\n"
    contract_written = True
    if contract_path.is_file() and contract_path.read_text(encoding="utf-8") == contract_text:
        contract_written = False
    else:
        tmp = contract_path.with_name(".images.json.tmp")
        tmp.write_text(contract_text, encoding="utf-8")
        os.replace(tmp, contract_path)

    # Report.
    total_bytes = sum(r["bytes"] for r in results.values())
    n_places = sum(1 for p in plans if p["key"].startswith("place:"))
    n_hubs = len(plans) - n_places
    n_written = sum(1 for r in results.values() if r["status"] == "written")
    n_skipped = len(results) - n_written
    print(f"credits: {len(credits)}  excluded: {n_excluded}  "
          f"wired: {len(plans)} ({n_places} places, {n_hubs} hubs)")
    print(f"encoded: {n_written} written, {n_skipped} up-to-date skipped, "
          f"{pruned} pruned  (WebP q{args.quality}, max width {args.max_width}, "
          f"source={args.source}, jobs={args.jobs})")
    print(f"images.json: {'written' if contract_written else 'unchanged'} "
          f"({contract_path})")
    if plans:
        print(f"served total: {total_bytes:,} bytes = "
              f"{total_bytes / 1e6:.1f} MB ({total_bytes / 1048576:.1f} MiB), "
              f"avg {total_bytes / len(plans) / 1000:.0f} KB "
              f"({total_bytes / len(plans) / 1024:.0f} KiB) per image")
    if total_bytes >= TARGET_BYTES:
        print(f"WARNING: served total is over the <350 MB target "
              f"({total_bytes / 1e6:.1f} MB); lower --max-width "
              f"(quality stays >= 88) and rerun with --force")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
