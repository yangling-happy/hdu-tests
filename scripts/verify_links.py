#!/usr/bin/env python3
"""Verify all HTTP/HTTPS links in README.md, docs/courses.md, and data/catalog.json."""
import concurrent.futures
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
}
SKIP_DOMAINS = (
    "img.shields.io",
)


def extract_urls(md_path: Path) -> list[str]:
    text = md_path.read_text(encoding="utf-8")
    # Match Markdown links [label](url) and bare https URLs, stopping before whitespace or CJK punctuation
    urls = re.findall(r'https?://[^\s)\]>"]+', text)
    cleaned = []
    for u in urls:
        u = u.rstrip(".,;:`'\"）。，；：！？")
        if "<" in u or ">" in u:
            continue
        if any(d in u for d in SKIP_DOMAINS):
            continue
        cleaned.append(u)
    return cleaned


def check_url(url: str) -> tuple[str, int, str]:
    for attempt in range(3):
        # Use HEAD first for speed, fall back to GET if 405/403/etc.
        for method in ("HEAD", "GET"):
            req = urllib.request.Request(url, headers=HEADERS, method=method)
            try:
                with urllib.request.urlopen(req, timeout=18) as resp:
                    return url, resp.status, ""
            except urllib.error.HTTPError as e:
                if e.code == 429:
                    time.sleep(3 * (attempt + 1))
                    break
                if method == "HEAD" and e.code in (400, 403, 405, 406, 500):
                    continue
                return url, e.code, str(e)
            except Exception as e:
                if method == "HEAD":
                    continue
                if attempt < 2:
                    time.sleep(2)
                    break
                return url, 0, str(e)
    return url, 0, "max retries exceeded"


def main() -> int:
    all_urls: dict[str, set[str]] = {}
    for rel in ("README.md", "docs/courses.md", "docs/cs.md", "docs/exams.md", "CONTRIBUTING.md"):
        p = ROOT / rel
        if p.exists():
            for u in extract_urls(p):
                all_urls.setdefault(u, set()).add(rel)

    cat_path = ROOT / "data/catalog.json"
    if cat_path.exists():
        cat = json.loads(cat_path.read_text(encoding="utf-8"))
        for item in cat.get("repositories", []):
            if item.get("url"):
                all_urls.setdefault(item["url"], set()).add("data/catalog.json")
            if item.get("site_url"):
                all_urls.setdefault(item["site_url"], set()).add("data/catalog.json")

    unique_urls = sorted(all_urls.keys())
    print(f"Checking {len(unique_urls)} unique URLs across repository files...", flush=True)

    failed = []
    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        futs = {ex.submit(check_url, u): u for u in unique_urls}
        for i, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            url, status, err = fut.result()
            if 200 <= status < 400:
                ok += 1
            else:
                failed.append((url, status, err, sorted(all_urls[url])))
                print(f"  [FAIL {status}] {url} ({err}) in {sorted(all_urls[url])}", flush=True)
            if i % 50 == 0 or i == len(unique_urls):
                print(f"Progress: {i}/{len(unique_urls)} (ok={ok}, fail={len(failed)})", flush=True)

    print(f"\nSummary: {ok}/{len(unique_urls)} OK, {len(failed)} failed.")
    if failed:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
