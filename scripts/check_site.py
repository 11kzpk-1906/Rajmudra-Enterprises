#!/usr/bin/env python3
"""Dependency-free checks for the Rajmudra static website."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
HTML_FILE = ROOT / "index.html"
ROBOTS_FILE = ROOT / "robots.txt"
SITEMAP_FILE = ROOT / "sitemap.xml"
SITE_ORIGIN = "https://www.rajmudraent.com"


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = set()
        self.duplicates = set()
        self.links = []
        self.has_skip_link = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        element_id = attrs.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicates.add(element_id)
            self.ids.add(element_id)

        if tag in {"a", "link", "script", "img"}:
            value = attrs.get("href") if tag in {"a", "link"} else attrs.get("src")
            if value:
                self.links.append((tag, value))

        if tag == "a" and attrs.get("class") == "skip-link":
            self.has_skip_link = True


def fail(message):
    print(f"FAIL: {message}")
    return 1


def main():
    errors = []
    if not HTML_FILE.is_file():
        return fail("index.html is missing")

    parser = SiteParser()
    parser.feed(HTML_FILE.read_text(encoding="utf-8"))

    if parser.duplicates:
        errors.append("duplicate HTML IDs: " + ", ".join(sorted(parser.duplicates)))
    if not parser.has_skip_link:
        errors.append("keyboard skip link is missing")

    for tag, value in parser.links:
        parsed = urlsplit(value)
        if parsed.scheme or parsed.netloc or value.startswith(("data:", "javascript:")):
            continue

        if parsed.fragment and not parsed.path and parsed.fragment not in parser.ids:
            errors.append(f"broken in-page anchor: #{parsed.fragment}")
            continue

        if parsed.path:
            relative = unquote(parsed.path).lstrip("/")
            target = (ROOT / relative).resolve()
            if parsed.path.startswith("/"):
                target = (ROOT / relative).resolve()
            if target.is_dir():
                target = target / "index.html"
            if not target.is_file():
                errors.append(f"missing local {tag} target: {value}")

    if not ROBOTS_FILE.is_file():
        errors.append("robots.txt is missing")
    else:
        robots = ROBOTS_FILE.read_text(encoding="utf-8")
        expected = f"Sitemap: {SITE_ORIGIN}/sitemap.xml"
        if expected not in robots:
            errors.append("robots.txt does not reference the production sitemap")

    if not SITEMAP_FILE.is_file():
        errors.append("sitemap.xml is missing")
    else:
        try:
            tree = ET.parse(SITEMAP_FILE)
            locations = [
                node.text.strip()
                for node in tree.getroot().iter()
                if node.tag.endswith("loc") and node.text
            ]
            if f"{SITE_ORIGIN}/" not in locations:
                errors.append("sitemap.xml does not contain the production homepage")
        except ET.ParseError as exc:
            errors.append(f"sitemap.xml is invalid: {exc}")

    if errors:
        for error in errors:
            print(f"FAIL: {error}")
        return 1

    print(f"PASS: checked {len(parser.links)} local/external HTML references, "
          f"{len(parser.ids)} unique IDs, skip navigation, robots.txt and sitemap.xml.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
