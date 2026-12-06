#!/usr/bin/env python3
"""Sync publicly shared Slite notes into the site as native Markdown posts.

The publish switch is Slite's own "share to web" toggle: a note is synced only if its
public page (https://<workspace>.slite.page/p/<id>) opens without logging in. Notes that
are unshared, archived or deleted disappear from the site on the next run.

Writes   _posts/notes/<topic>/<YYYY-MM-DD>-<slug>.md   (one file per public note)
         assets/img/notes/<note-id>/<hash>.<ext>     (images copied from Slite)
Only files carrying a `slite_id:` front-matter key are ever modified or deleted, so
hand-written posts are safe.

Usage:   SLITE_API_KEY=... python bin/slite_sync.py [--dry-run]
Needs:   Python 3.9+, standard library only. The API key is read from the environment only.
"""

from __future__ import annotations

import argparse
import concurrent.futures as cf
import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

WORKSPACE = "divyanshuagarwal"
API_BASE = "https://api.slite.com/v1"
PUBLIC_URL = "https://{workspace}.slite.page/p/{id}"
SITE_ROOT = Path(__file__).resolve().parent.parent
NOTES_DIR = SITE_ROOT / "_posts" / "notes"
IMG_DIR = SITE_ROOT / "assets" / "img" / "notes"
UA = "div652-notes-sync/1.0"
IMAGE_EXT = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"}


# --------------------------------------------------------------------------- Slite access
class SliteAPI:
    def __init__(self, key: str, workspace: str = WORKSPACE):
        self.key = key
        self.workspace = workspace

    def _get(self, path: str, params: dict | None = None) -> dict:
        url = API_BASE + path + ("?" + urllib.parse.urlencode(params) if params else "")
        req = urllib.request.Request(url, headers={"Authorization": f"Bearer {self.key}", "Accept": "application/json", "User-Agent": UA})
        for attempt in range(5):
            try:
                with urllib.request.urlopen(req, timeout=60) as r:
                    return json.load(r)
            except urllib.error.HTTPError as e:
                if e.code == 429 or e.code >= 500:
                    time.sleep(2 ** attempt)
                    continue
                raise RuntimeError(f"Slite API {path} -> HTTP {e.code}: {e.read()[:200]!r}") from None
        raise RuntimeError(f"Slite API {path} kept failing")

    def list_notes(self) -> list[dict]:
        notes, cursor = [], None
        while True:
            data = self._get("/notes", {"cursor": cursor} if cursor else None)
            notes.extend(data.get("notes", []))
            cursor = data.get("nextCursor")
            if not data.get("hasNextPage") or not cursor:
                return notes

    def get_note(self, note_id: str, fmt: str | None = None) -> dict:
        return self._get(f"/notes/{note_id}", {"format": fmt} if fmt else None)

    def is_public(self, note_id: str) -> bool:
        url = PUBLIC_URL.format(workspace=self.workspace, id=note_id)
        for method in ("HEAD", "GET"):
            try:
                req = urllib.request.Request(url, method=method, headers={"User-Agent": "Mozilla/5.0"})
                with urllib.request.urlopen(req, timeout=30) as r:
                    return r.status == 200
            except urllib.error.HTTPError as e:
                if e.code in (401, 403, 404, 410):
                    return False
            except urllib.error.URLError:
                pass
        raise RuntimeError(f"could not check whether note {note_id} is public")

    def download(self, url: str) -> bytes | None:
        headers = {"User-Agent": UA}
        host = urllib.parse.urlparse(url).hostname or ""
        tries = [headers]
        if host == "slite.com" or host.endswith(".slite.com"):  # only ever send the key to Slite
            tries.append({**headers, "Authorization": f"Bearer {self.key}"})
        for h in tries:
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=60) as r:
                    return r.read()
            except (urllib.error.URLError, TimeoutError):
                continue
        return None


# --------------------------------------------------------------------------- Markdown helpers
def slugify(text: str, fallback: str = "note") -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:80].strip("-") or fallback


def yaml_str(s: str) -> str:
    return json.dumps(s, ensure_ascii=False)  # a JSON string is a valid YAML double-quoted scalar


FENCE = re.compile(r"^\s*(```|~~~)")


def map_outside_code(md: str, fn) -> str:
    """Apply fn to each line that is not inside a fenced code block."""
    out, in_code = [], False
    for line in md.split("\n"):
        if FENCE.match(line):
            in_code = not in_code
            out.append(line)
        else:
            out.append(line if in_code else fn(line))
    return "\n".join(out)


def strip_code(md: str) -> str:
    """The Markdown with fenced code blocks removed (for analysis only)."""
    out, in_code = [], False
    for line in md.split("\n"):
        if FENCE.match(line):
            in_code = not in_code
            continue
        if not in_code:
            out.append(line)
    return "\n".join(out)


def clean_markdown(md: str, title: str) -> str:
    md = md.replace("\r\n", "\n").strip("\n")
    # Drop a leading H1 that repeats the title.
    m = re.match(r"#\s+(.+)\n?", md)
    if m and m.group(1).strip().lower() == title.strip().lower():
        md = md[m.end():].lstrip("\n")
    # The post layout already renders the title as the page's H1, so demote headings one level.
    has_h1 = any(re.match(r"#\s", ln) for ln in strip_code(md).split("\n"))
    if has_h1:
        md = map_outside_code(md, lambda l: "#" + l if re.match(r"#{1,5}\s", l) else l)
    return md.rstrip() + "\n"


def description_of(md: str, limit: int = 155) -> str:
    for block in re.split(r"\n\s*\n", strip_code(md)):
        b = block.strip()
        if not b or b.startswith(("#", "```", "~~~", "|", "![", "<", ">")):
            continue
        text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", b)
        text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
        text = re.sub(r"[*_`]+", "", text)
        text = re.sub(r"^\s*([-*+]|\d+\.)\s+", "", text, flags=re.M)
        text = " ".join(text.split())
        if len(text) >= 20:
            return text if len(text) <= limit else text[: limit - 1].rsplit(" ", 1)[0] + "…"
    return ""


IMG_MD = re.compile(r"(!\[[^\]]*\]\()(\s*<?)(https?://[^)\s>]+)(>?)([^)]*\))")
IMG_HTML = re.compile(r"(<img\b[^>]*?\bsrc=[\"'])(https?://[^\"']+)([\"'])", re.I)


def localise_images(md: str, note_id: str, api, dry_run: bool, log) -> tuple[str, set[Path]]:
    """Copy Slite-hosted images into assets/img/notes/<id>/ and point the Markdown at them."""
    kept: set[Path] = set()
    cache: dict[str, str] = {}

    def local(url: str) -> str:
        if "slite" not in (urllib.parse.urlparse(url).hostname or ""):
            return url  # only copy images hosted by Slite; leave other links alone
        if url in cache:
            return cache[url]
        path = urllib.parse.urlparse(url).path
        ext = os.path.splitext(path)[1].lower()
        ext = ext if ext in IMAGE_EXT else ".png"
        target = IMG_DIR / note_id / (hashlib.sha1(url.split("?")[0].encode()).hexdigest()[:12] + ext)
        rel = "/" + target.relative_to(SITE_ROOT).as_posix()
        if target.exists():
            kept.add(target)
            cache[url] = rel
            return rel
        if dry_run:
            cache[url] = rel
            return rel
        data = api.download(url)
        if not data:
            log(f"    ! could not download image, kept remote link: {url[:90]}")
            cache[url] = url
            return url
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
        kept.add(target)
        cache[url] = rel
        return rel

    md = IMG_MD.sub(lambda m: m.group(1) + m.group(2) + local(m.group(3)) + m.group(4) + m.group(5), md)
    md = IMG_HTML.sub(lambda m: m.group(1) + local(m.group(2)) + m.group(3), md)
    return md, kept


PRIVACY = re.compile(r"(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{9}(?!\d)|\+82[\s-]?0?10[\s-]?\d{4}[\s-]?\d{4}")


# --------------------------------------------------------------------------- sync
def read_front_matter(path: Path) -> dict:
    text = path.read_text(encoding="utf-8", errors="replace")
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    fm = {}
    if m:
        for line in m.group(1).split("\n"):
            k, _, v = line.partition(":")
            if v:
                fm[k.strip()] = v.strip()
    return fm


def render_post(note: dict, topic: str, body: str, public_url: str) -> str:
    created = (note.get("createdAt") or note.get("updatedAt") or "")[:10]
    edited = (note.get("lastEditedAt") or note.get("updatedAt") or "")[:10]
    lines = [
        "---",
        "layout: post",
        f"title: {yaml_str(note.get('title') or 'Untitled')}",
        f"date: {created}",
    ]
    if edited and edited != created:
        lines.append(f"last_modified_at: {edited}")
    desc = description_of(body)
    if desc:
        lines.append(f"description: {yaml_str(desc)}")
    lines += [
        f"categories: [{slugify(topic, 'general')}]",
        f"topic: {yaml_str(topic)}",
        "related_posts: false",
        "render_with_liquid: false",
        f"slite_id: {note['id']}",
        f"slite_url: {public_url}",
        "---",
        "",
    ]
    return "\n".join(lines) + body


def sync(api, dry_run: bool = False, log=print) -> dict:
    notes = [n for n in api.list_notes() if n.get("id") and not n.get("archivedAt")]
    if not notes:
        raise RuntimeError("Slite returned no notes; refusing to delete anything")
    log(f"{len(notes)} notes in Slite; checking which are shared to the web…")
    with cf.ThreadPoolExecutor(8) as ex:
        public_flags = dict(zip((n["id"] for n in notes), ex.map(api.is_public, (n["id"] for n in notes))))
    public = [n for n in notes if public_flags[n["id"]]]
    log(f"{len(public)} are public.")

    by_id = {n["id"]: n for n in notes}
    titles: dict[str, str] = {}

    def topic_of(n: dict) -> str:
        pid = n.get("parentNoteId")
        if not pid:
            return "General"
        if pid not in titles:
            try:
                parent = by_id.get(pid) or api.get_note(pid)
            except RuntimeError:  # e.g. the parent is a channel, not a note
                parent = {}
            titles[pid] = (parent.get("title") or "General").strip()
        return titles[pid]

    existing = {}
    for p in NOTES_DIR.rglob("*.md") if NOTES_DIR.exists() else []:
        sid = read_front_matter(p).get("slite_id")
        if sid:
            existing[sid] = p

    wanted: dict[str, Path] = {}
    used_paths: set[Path] = set()
    kept_images: set[Path] = set()
    stats = {"public": len(public), "written": 0, "unchanged": 0, "removed": 0, "warnings": []}
    for n in sorted(public, key=lambda n: n.get("createdAt") or ""):
        topic = topic_of(n)
        full = api.get_note(n["id"], "md")
        body = clean_markdown(full.get("content") or "", n.get("title") or "")
        body, imgs = localise_images(body, n["id"], api, dry_run, log)
        kept_images |= imgs
        if PRIVACY.search(body):
            stats["warnings"].append(f"{n.get('title')!r} contains what looks like a phone number")
        public_url = PUBLIC_URL.format(workspace=api.workspace, id=n["id"])
        text = render_post({**n, **{k: full.get(k) or n.get(k) for k in ("createdAt", "lastEditedAt", "updatedAt", "title")}}, topic, body, public_url)
        date = (full.get("createdAt") or n.get("createdAt") or "1970-01-01")[:10]
        path = NOTES_DIR / slugify(topic, "general") / f"{date}-{slugify(n.get('title') or '', n['id'].lower())}.md"
        if path in used_paths:
            path = path.with_name(path.stem + "-" + n["id"][:6].lower() + ".md")
        used_paths.add(path)
        wanted[n["id"]] = path
        old = existing.get(n["id"])
        if old and old != path and not dry_run:
            old.unlink()
        if path.exists() and path.read_text(encoding="utf-8") == text:
            stats["unchanged"] += 1
            continue
        stats["written"] += 1
        log(f"  write {path.relative_to(SITE_ROOT).as_posix()}")
        if not dry_run:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8", newline="\n")

    for sid, p in existing.items():
        if sid not in wanted and p.exists():
            stats["removed"] += 1
            log(f"  remove {p.relative_to(SITE_ROOT).as_posix()} (no longer public)")
            if not dry_run:
                p.unlink()
    if IMG_DIR.exists() and not dry_run:
        for img in IMG_DIR.rglob("*"):
            if img.is_file() and img not in kept_images:
                img.unlink()
        for d in sorted(IMG_DIR.rglob("*"), reverse=True):
            if d.is_dir() and not any(d.iterdir()):
                d.rmdir()
    for w in stats["warnings"]:
        log(f"  warning: {w}")
    log(f"done: {stats['written']} written, {stats['unchanged']} unchanged, {stats['removed']} removed")
    return stats


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--dry-run", action="store_true", help="show what would change without writing")
    args = ap.parse_args()
    key = os.environ.get("SLITE_API_KEY", "").strip()
    if not key:
        print("SLITE_API_KEY is not set (Slite: Settings > API).", file=sys.stderr)
        return 2
    sync(SliteAPI(key), dry_run=args.dry_run)
    return 0


if __name__ == "__main__":
    sys.exit(main())
