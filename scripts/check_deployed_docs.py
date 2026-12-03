#!/usr/bin/env python3
"""Check published Docusaurus metadata against the build that was deployed."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys
import time
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET

ORIGIN = "https://docs.stbemu.com"
ATTEMPTS = 4


class Metadata(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.canonicals = []
        self.alternates = {}
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag != "link":
            return
        attrs = dict(attrs)
        if attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))
        if attrs.get("rel") == "alternate" and "hreflang" in attrs:
            language = attrs["hreflang"]
            if language in self.alternates:
                raise ValueError(f"duplicate hreflang: {language}")
            self.alternates[language] = attrs.get("href")


def require_public_url(url):
    if not url:
        raise ValueError("missing URL")
    parts = urlsplit(url)
    if (parts.scheme, parts.netloc) != ("https", "docs.stbemu.com"):
        raise ValueError(f"expected a URL on {ORIGIN}, got {url!r}")


def homepage_metadata(html, canonical, languages):
    page = Metadata(html)
    if page.canonicals != [canonical]:
        raise ValueError(f"expected canonical {canonical}, got {page.canonicals}")
    if len(page.alternates) != languages + 1 or page.alternates.get("x-default") != ORIGIN + "/":
        raise ValueError(f"expected {languages} locale alternates and the English x-default")
    for url in page.alternates.values():
        require_public_url(url)
    if canonical not in page.alternates.values():
        raise ValueError("missing self-referencing language alternate")
    return page.alternates


def sitemap_urls(xml):
    ns = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
    root = ET.fromstring(xml)
    rows = root.findall(f"{ns}url/{ns}loc")
    if root.tag != f"{ns}urlset" or not rows:
        raise ValueError("expected a non-empty sitemap urlset")
    urls = set()
    for row in rows:
        require_public_url(row.text)
        if row.text in urls:
            raise ValueError(f"duplicate sitemap URL: {row.text}")
        urls.add(row.text)
    return urls


def verify(url, parse, expected):
    for attempt in range(ATTEMPTS):
        try:
            # Do not follow redirects: these are the exact published routes.
            response = subprocess.run(
                ["curl", "--silent", "--show-error", "--fail", "--max-time", "12",
                 "--header", "Cache-Control: no-cache", "--write-out", "\n%{http_code}", url],
                check=True, capture_output=True, encoding="utf-8",
            ).stdout
            content, _, status = response.rpartition("\n")
            if status != "200":
                raise ValueError(f"expected HTTP 200, got {status}")
            actual = parse(content)
            if actual != expected:
                if isinstance(expected, set):
                    missing = sorted(expected - actual)[:3]
                    extra = sorted(actual - expected)[:3]
                    raise ValueError(f"sitemap URLs differ: missing {missing}, unexpected {extra}")
                differing = sorted(k for k in actual.keys() | expected.keys()
                                   if actual.get(k) != expected.get(k))
                language = differing[0]
                raise ValueError(f"hreflang {language}: expected {expected.get(language)!r}, "
                                 f"got {actual.get(language)!r}")
            return None
        except (ValueError, ET.ParseError, subprocess.CalledProcessError) as error:
            if attempt == ATTEMPTS - 1:
                return f"{url}: {getattr(error, 'stderr', None) or error}"
            # Pages or its CDN can briefly serve the previous build.
            time.sleep(5 * (attempt + 1))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("build_dir", type=Path)
    build = parser.parse_args().build_dir
    sitemaps = sorted(build.glob("*/sitemap.xml"))
    if not (build / "sitemap.xml").is_file() or not sitemaps:
        parser.error("build directory must contain the root and localized sitemaps")
    sitemaps.insert(0, build / "sitemap.xml")
    jobs = []
    for sitemap in sitemaps:
        prefix = sitemap.parent.relative_to(build).as_posix()
        homepage = ORIGIN + ("/" if prefix == "." else f"/{prefix}/")
        sitemap_url = f"{homepage}sitemap.xml"

        def parse_homepage(html, canonical=homepage):
            return homepage_metadata(html, canonical, len(sitemaps))

        try:
            jobs.append((homepage, parse_homepage,
                         parse_homepage((sitemap.parent / "index.html").read_text(encoding="utf-8"))))
            jobs.append((sitemap_url, sitemap_urls, sitemap_urls(sitemap.read_bytes())))
        except (OSError, ValueError, ET.ParseError) as error:
            parser.error(f"build metadata for {homepage}: {error}")

    with ThreadPoolExecutor(max_workers=8) as pool:
        failures = [error for error in pool.map(lambda job: verify(*job), jobs) if error]
    for failure in failures:
        print(failure, file=sys.stderr)
    if failures:
        return 1
    print(f"Verified {len(sitemaps)} live locale homepages and {len(sitemaps)} sitemaps on {ORIGIN}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
