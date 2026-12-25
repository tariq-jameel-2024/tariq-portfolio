#!/usr/bin/env python3
"""Sync Tariq Jameel's authored xSypher articles into the portfolio.

Fetches https://xsypher.com/feed.xml, keeps only RSS <item> entries whose
<author> (trimmed) is exactly "Tariq Jameel", then visits every matched article
to extract its exact og:image cover, category/section label, and read time.
The generated JSON is consumed by the statically prerendered /publications
route and is committed by .github/workflows/sync-xsypher.yml.

Uses only the Python standard library. Run from anywhere:

    python3 scripts/sync_xsypher.py
"""

from __future__ import annotations

import json
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import timezone
from email.utils import parsedate_to_datetime
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from typing import Any, TypedDict, cast
from urllib.parse import urljoin

FEED_URL = "https://xsypher.com/feed.xml"
AUTHOR_NAME = "Tariq Jameel"
REQUEST_TIMEOUT_SECONDS = 30
MAX_ATTEMPTS = 3
RETRY_DELAY_SECONDS = 1.5
USER_AGENT = (
    "Mozilla/5.0 (compatible; TariqJameelPortfolioSync/1.0; "
    "+https://tariqjameel-dev.vercel.app)"
)

REPO_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_PATH = REPO_ROOT / "src" / "data" / "xsypher-publications.json"

READ_TIME_RE = re.compile(r"\b(\d+)\s*min\s+read\b", re.IGNORECASE)
FALLBACK_COVER_RE = re.compile(
    r"https://pub-cb79a088effc4ad3a3636de153e20b63\.r2\.dev/"
    r"[^\s\"'<>\\]+\.webp",
    re.IGNORECASE,
)

SECTION_CATEGORIES = {
    "ai": "AI Systems",
    "ai systems": "AI Systems",
    "artificial intelligence": "AI Systems",
    "cloud & infra": "Cloud & Infra",
    "cloud and infra": "Cloud & Infra",
    "cloud-infra": "Cloud & Infra",
    "cloud": "Cloud & Infra",
    "systems": "Hardware & Systems",
    "system": "Hardware & Systems",
    "hardware": "Hardware & Systems",
    "hardware & systems": "Hardware & Systems",
    "cybersecurity": "Cybersecurity",
    "cyber security": "Cybersecurity",
    "security": "Cybersecurity",
}


class PublicationRecord(TypedDict):
    title: str
    url: str
    publishedAt: str
    description: str
    image: str
    category: str
    section: str
    readTime: str
    readMinutes: int
    author: str


class PublicationsPayload(TypedDict):
    source: str
    author: str
    publications: list[PublicationRecord]


class FeedItem(TypedDict):
    title: str
    url: str
    pub_date: str
    description: str
    author: str


class ArticlePageParser(HTMLParser):
    """Collect meta tags, the document title, and JSON-LD blocks from a page."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.meta: dict[str, str] = {}
        self.title = ""
        self.json_ld: list[str] = []
        self._in_title = False
        self._title_parts: list[str] = []
        self._in_json_ld = False
        self._json_ld_parts: list[str] = []

    def handle_starttag(
        self, tag: str, attrs: list[tuple[str, str | None]]
    ) -> None:
        attributes = {key.lower(): (value or "") for key, value in attrs}
        if tag == "meta":
            key = (
                attributes.get("property") or attributes.get("name") or ""
            ).strip().lower()
            content = attributes.get("content", "").strip()
            if key and content and key not in self.meta:
                self.meta[key] = content
        elif tag == "title":
            self._in_title = True
        elif tag == "script" and attributes.get("type", "").lower() == "application/ld+json":
            self._in_json_ld = True
            self._json_ld_parts = []

    def handle_endtag(self, tag: str) -> None:
        if tag == "title":
            self._in_title = False
            self.title = " ".join("".join(self._title_parts).split())
        elif tag == "script" and self._in_json_ld:
            self._in_json_ld = False
            self.json_ld.append("".join(self._json_ld_parts).strip())
            self._json_ld_parts = []

    def handle_data(self, data: str) -> None:
        if self._in_title:
            self._title_parts.append(data)
        if self._in_json_ld:
            self._json_ld_parts.append(data)


def fetch_text(url: str) -> str:
    """Fetch a URL as text with a small bounded retry for transient failures."""
    last_error: Exception | None = None
    for attempt in range(1, MAX_ATTEMPTS + 1):
        request = urllib.request.Request(
            url,
            headers={
                "User-Agent": USER_AGENT,
                "Accept": (
                    "application/rss+xml, application/xml;q=0.9, "
                    "text/xml;q=0.9, text/html;q=0.9, */*;q=0.5"
                ),
            },
        )
        try:
            with urllib.request.urlopen(
                request, timeout=REQUEST_TIMEOUT_SECONDS
            ) as response:
                charset = response.headers.get_content_charset() or "utf-8"
                return response.read().decode(charset, errors="replace")
        except urllib.error.HTTPError as exc:
            last_error = exc
            if 400 <= exc.code < 500 and exc.code != 429:
                raise RuntimeError(f"Request failed for {url}: HTTP {exc.code}") from exc
        except (urllib.error.URLError, TimeoutError, OSError) as exc:
            last_error = exc
        if attempt < MAX_ATTEMPTS:
            time.sleep(RETRY_DELAY_SECONDS * attempt)
    raise RuntimeError(f"Unable to fetch {url}: {last_error}")


def parse_feed(feed_xml: str) -> list[FeedItem]:
    """Return feed items authored by Tariq Jameel (trimmed exact match)."""
    import xml.etree.ElementTree as ET

    try:
        root = ET.fromstring(feed_xml)
    except ET.ParseError as exc:
        raise RuntimeError(f"Feed XML could not be parsed: {exc}") from exc

    items: list[FeedItem] = []
    for item in root.findall("./channel/item"):
        author = (item.findtext("author") or "").strip()
        if author != AUTHOR_NAME:
            continue
        title = " ".join((item.findtext("title") or "").split())
        url = (item.findtext("link") or "").strip()
        pub_date = (item.findtext("pubDate") or "").strip()
        description = " ".join((item.findtext("description") or "").split())
        if not (title and url and pub_date and description):
            raise RuntimeError(
                f"Feed item for {AUTHOR_NAME} is missing required fields: "
                f"{title or url or '(unknown item)'}"
            )
        items.append(
            cast(
                FeedItem,
                {
                    "title": title,
                    "url": url,
                    "pub_date": pub_date,
                    "description": description,
                    "author": author,
                },
            )
        )
    return items


def parse_published_at(pub_date: str, url: str) -> str:
    try:
        published = parsedate_to_datetime(pub_date)
    except (TypeError, ValueError) as exc:
        raise RuntimeError(f"Invalid pubDate for {url}: {pub_date!r}") from exc
    if published.tzinfo is None:
        published = published.replace(tzinfo=timezone.utc)
    return published.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def find_json_ld_section(parser: ArticlePageParser) -> str:
    for block in parser.json_ld:
        try:
            payload: Any = json.loads(block)
        except json.JSONDecodeError:
            continue
        stack = [payload]
        while stack:
            current = stack.pop()
            if isinstance(current, dict):
                section = current.get("articleSection")
                if isinstance(section, str) and section.strip():
                    return section.strip()
                stack.extend(current.values())
            elif isinstance(current, list):
                stack.extend(current)
    return ""


def extract_cover_image(
    parser: ArticlePageParser, article_html: str, article_url: str
) -> str:
    image = parser.meta.get("og:image") or parser.meta.get("twitter:image") or ""
    if not image:
        candidates = [
            unescape(match)
            for match in FALLBACK_COVER_RE.findall(article_html)
            if "/avatars/" not in match
        ]
        if candidates:
            image = candidates[0]
    image = image.strip()
    if not image:
        raise RuntimeError(f"No og:image or primary .webp cover found on {article_url}")
    resolved = urljoin(article_url, image)
    if not resolved.lower().startswith(("http://", "https://")):
        raise RuntimeError(f"Cover image is not an HTTP(S) URL on {article_url}: {image}")
    return resolved


def extract_read_minutes(article_html: str, article_url: str) -> int:
    # xSypher renders the article's own meta row ("category · N min read")
    # before any related-story cards, so the first match is the article itself.
    match = READ_TIME_RE.search(article_html)
    if not match:
        raise RuntimeError(f"Could not find read time on {article_url}")
    minutes = int(match.group(1))
    if minutes <= 0:
        raise RuntimeError(f"Invalid read time on {article_url}: {minutes}")
    return minutes


def normalize_category(section: str) -> str:
    normalized = " ".join(section.strip().lower().split())
    if normalized in SECTION_CATEGORIES:
        return SECTION_CATEGORIES[normalized]
    if "cloud" in normalized or "infra" in normalized:
        return "Cloud & Infra"
    if "system" in normalized or "hardware" in normalized:
        return "Hardware & Systems"
    if normalized == "ai" or "artificial intelligence" in normalized:
        return "AI Systems"
    if "cyber" in normalized or "security" in normalized:
        return "Cybersecurity"
    return section.strip()


def build_publication(item: FeedItem) -> PublicationRecord:
    article_html = fetch_text(item["url"])
    parser = ArticlePageParser()
    try:
        parser.feed(article_html)
        parser.close()
    except Exception as exc:  # noqa: BLE001 - surface a clear sync failure
        raise RuntimeError(f"Could not parse article HTML for {item['url']}: {exc}") from exc

    raw_section = (
        parser.meta.get("article:section", "").strip()
        or find_json_ld_section(parser)
        or "General"
    )
    category = normalize_category(raw_section)
    read_minutes = extract_read_minutes(article_html, item["url"])
    image = extract_cover_image(parser, article_html, item["url"])

    return {
        "title": item["title"],
        "url": item["url"],
        "publishedAt": parse_published_at(item["pub_date"], item["url"]),
        "description": item["description"],
        "image": image,
        "category": category,
        "section": raw_section,
        "readTime": f"{read_minutes} min read",
        "readMinutes": read_minutes,
        "author": item["author"],
    }


def main() -> int:
    feed_xml = fetch_text(FEED_URL)
    feed_items = parse_feed(feed_xml)
    if not feed_items:
        print(
            f"No {AUTHOR_NAME} items found in {FEED_URL}; refusing to overwrite "
            f"{OUTPUT_PATH.relative_to(REPO_ROOT)}.",
            file=sys.stderr,
        )
        return 1

    publications = [build_publication(item) for item in feed_items]
    publications.sort(key=lambda record: record["publishedAt"], reverse=True)

    payload: PublicationsPayload = {
        "source": FEED_URL,
        "author": AUTHOR_NAME,
        "publications": publications,
    }
    serialized = json.dumps(payload, indent=2, ensure_ascii=False) + "\n"

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    temp_path = OUTPUT_PATH.with_suffix(".json.tmp")
    temp_path.write_text(serialized, encoding="utf-8")
    temp_path.replace(OUTPUT_PATH)

    print(
        f"Synced {len(publications)} {AUTHOR_NAME} publications from {FEED_URL} "
        f"-> {OUTPUT_PATH.relative_to(REPO_ROOT)}"
    )
    for record in publications:
        print(
            f"  - {record['publishedAt'][:10]}  {record['category']}  "
            f"{record['readTime']}  {record['title']}"
        )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
