#!/usr/bin/env python3
"""Static QA for the generated site in web/: SEO head, headings, images, links, JSON-LD,
sitemap and robots. No dependencies. Exit code 1 when any check fails.

    python3 tests/qa/check-static.py
"""
from __future__ import annotations

import json
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[2]
WEB = ROOT / "web"
ORIGIN = "https://www.dynex.vn"
INDEXED = ["index.html", "about/index.html", "services/index.html", "contact/index.html"]
NOINDEX = ["thank-you/index.html", "404.html"]
BANNED = re.compile(r"protolabs|hubs\.com|3d hubs|ctfassets|lorem ipsum", re.I)


class Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title = ""
        self._in_title = False
        self._past_head = False
        self.meta: dict[str, str] = {}
        self.links: list[dict[str, str]] = []
        self.ids: set[str] = set()
        self.headings: list[tuple[int, str]] = []
        self.imgs: list[dict[str, str]] = []
        self.anchors: list[str] = []
        self.jsonld: list[str] = []
        self._ld = False
        self._ld_buf = ""
        self.html_lang = ""
        self.labels_for: set[str] = set()
        self.controls: list[dict[str, str]] = []

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if "id" in a:
            self.ids.add(a["id"])
        if tag == "html":
            self.html_lang = a.get("lang", "")
        elif tag == "title" and not self._past_head:
            self._in_title = True
        elif tag == "meta":
            key = a.get("name") or a.get("property")
            if key:
                self.meta[key] = a.get("content", "")
        elif tag == "link":
            self.links.append(a)
        elif re.fullmatch(r"h[1-6]", tag):
            self.headings.append((int(tag[1]), tag))
        elif a.get("role") == "heading":
            self.headings.append((int(a.get("aria-level", "2")), f"{tag}[role=heading]"))
        elif tag == "img":
            self.imgs.append(a)
        if tag == "a" and "href" in a:
            self.anchors.append(a["href"])
        if tag == "script" and a.get("type") == "application/ld+json":
            self._ld, self._ld_buf = True, ""
        if tag == "label" and a.get("for"):
            self.labels_for.add(a["for"])
        if tag in {"input", "select", "textarea"}:
            self.controls.append(a)

    def handle_endtag(self, tag):
        if tag == "title":
            self._in_title = False
        if tag == "head":
            self._past_head = True
        if tag == "script" and self._ld:
            self.jsonld.append(self._ld_buf)
            self._ld = False

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if self._ld:
            self._ld_buf += data


def parse(rel: str) -> Page:
    p = Page()
    p.feed((WEB / rel).read_text(encoding="utf-8"))
    return p


def url_for(rel: str) -> str:
    return "/" + rel.removesuffix("index.html")


def resolve(path: str) -> Path | None:
    path = path.split("?")[0]
    target = WEB / path.lstrip("/")
    if path.endswith("/"):
        target = target / "index.html"
    return target if target.is_file() else None


def main() -> int:
    errors: list[str] = []
    warns: list[str] = []
    pages = {rel: parse(rel) for rel in INDEXED + NOINDEX}

    for rel, p in pages.items():
        e = lambda msg: errors.append(f"{rel}: {msg}")  # noqa: E731
        src = (WEB / rel).read_text(encoding="utf-8")
        if BANNED.search(src):
            e(f"template brand text left: {BANNED.search(src).group(0)!r}")
        if p.html_lang not in {"en", "vi"}:
            e("missing <html lang>")
        if "viewport" not in p.meta:
            e("missing viewport meta")
        if not (10 <= len(p.title) <= 65):
            e(f"title length {len(p.title)} (want 10–65): {p.title!r}")
        desc = p.meta.get("description", "")
        if rel in INDEXED and not (70 <= len(desc) <= 160):
            e(f"description length {len(desc)} (want 70–160)")
        robots = p.meta.get("robots", "")
        if rel in INDEXED and "noindex" in robots:
            e("indexed page has noindex")
        if rel in NOINDEX and "noindex" not in robots:
            e("utility page should be noindex")
        if rel in INDEXED:
            canon = [l["href"] for l in p.links if l.get("rel") == "canonical"]
            if canon != [ORIGIN + url_for(rel)]:
                e(f"canonical {canon} != {ORIGIN + url_for(rel)}")
            for k in ("og:title", "og:description", "og:image", "og:url", "twitter:card"):
                if not p.meta.get(k):
                    e(f"missing {k}")
        # Headings: exactly one h1, first heading is the h1, no level jumps going down
        h1 = [h for h in p.headings if h[0] == 1]
        if len(h1) != 1:
            e(f"{len(h1)} h1 elements")
        if p.headings and p.headings[0][0] != 1:
            e(f"first heading is {p.headings[0][1]}, not h1")
        for (la, ta), (lb, tb) in zip(p.headings, p.headings[1:]):
            if lb > la + 1:
                warns.append(f"{rel}: heading jumps {ta}(h{la}) -> {tb}(h{lb})")
        # Images
        for img in p.imgs:
            if "alt" not in img:
                e(f"img without alt: {img.get('src')}")
            if not (img.get("width") and img.get("height")):
                warns.append(f"{rel}: img without width/height: {img.get('src')}")
            if img.get("src", "").startswith("/") and not resolve(img["src"]):
                e(f"img missing on disk: {img['src']}")
        # Links
        for href in p.anchors:
            if href.startswith(("mailto:", "tel:", "http://", "https://")) or href.startswith("?"):
                if href.startswith("http") and urlparse(href).netloc.endswith("dynex.vn"):
                    warns.append(f"{rel}: absolute internal link {href}")
                continue
            path, _, frag = href.partition("#")
            target_rel = rel if not path else None
            if path:
                f = resolve(path)
                if not f:
                    e(f"dead link {href}")
                    continue
                target_rel = str(f.relative_to(WEB))
            if frag:
                tp = pages.get(target_rel) or parse(target_rel)
                if frag not in tp.ids:
                    e(f"anchor #{frag} not found on {target_rel} (link {href})")
        for l in p.links:
            h = l.get("href", "")
            if h.startswith("/") and not resolve(h):
                e(f"<link> target missing: {h}")
        # Forms: every visible control has a label
        for c in p.controls:
            if c.get("type") in {"hidden", "submit"} or c.get("tabindex") == "-1":
                continue
            if c.get("id") not in p.labels_for and not c.get("aria-label"):
                e(f"form control without label: {c.get('name')}")
        # JSON-LD
        for raw in p.jsonld:
            try:
                data = json.loads(raw)
            except json.JSONDecodeError as ex:
                e(f"invalid JSON-LD: {ex}")
                continue
            if data.get("@context") != "https://schema.org" or "@type" not in data:
                e("JSON-LD without schema.org @context/@type")

    # Titles and descriptions unique across indexed pages
    titles = [pages[r].title for r in INDEXED]
    if len(set(titles)) != len(titles):
        errors.append("duplicate <title> across pages")
    descs = [pages[r].meta.get("description") for r in INDEXED]
    if len(set(descs)) != len(descs):
        errors.append("duplicate meta description across pages")

    # Sitemap and robots
    sm = (WEB / "sitemap.xml").read_text(encoding="utf-8")
    locs = re.findall(r"<loc>(.*?)</loc>", sm)
    want = [ORIGIN + url_for(r) for r in INDEXED]
    if sorted(locs) != sorted(want):
        errors.append(f"sitemap urls {locs} != {want}")
    robots = (WEB / "robots.txt").read_text(encoding="utf-8")
    if f"Sitemap: {ORIGIN}/sitemap.xml" not in robots:
        errors.append("robots.txt does not point at the sitemap")

    # Pages that must not exist any more
    for gone in ("partner-network", "services/cnc-machining", "services/sheet-metal-fabrication"):
        if (WEB / gone).exists():
            errors.append(f"removed page still present: web/{gone}")

    for w in warns:
        print("WARN ", w)
    for err in errors:
        print("FAIL ", err)
    print(f"\n{len(pages)} pages checked: {len(errors)} failure(s), {len(warns)} warning(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
