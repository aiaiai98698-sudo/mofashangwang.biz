import json
import os
import sys
import urllib.request
import xml.etree.ElementTree as ET

HOST = "mofashangwang.biz"
KEY = os.environ.get("INDEXNOW_KEY", "").strip()
SITEMAP = os.path.join("docs", ".vitepress", "dist", "sitemap.xml")
DRY_RUN = "--dry-run" in sys.argv

if not KEY:
    print("ERROR: Please set environment variable INDEXNOW_KEY before running.", file=sys.stderr)
    sys.exit(1)

if not os.path.exists(SITEMAP):
    print(f"ERROR: Sitemap not found at {SITEMAP}. Run 'npm run docs:build' first.", file=sys.stderr)
    sys.exit(1)

tree = ET.parse(SITEMAP)
root = tree.getroot()
ns = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
urls = [loc.text.strip() for loc in root.findall(".//sm:loc", ns) if loc.text and loc.text.startswith(f"https://{HOST}/")]

print(f"Loaded {len(urls)} canonical URLs from {SITEMAP}")
if DRY_RUN:
    for u in urls[:10]:
        print("  [DRY-RUN]", u)
    sys.exit(0)

body = json.dumps({
    "host": HOST,
    "key": KEY,
    "keyLocation": f"https://{HOST}/{KEY}.txt",
    "urlList": urls
}).encode("utf-8")

req = urllib.request.Request(
    "https://api.indexnow.org/indexnow",
    data=body,
    headers={"Content-Type": "application/json; charset=utf-8"},
    method="POST",
)
with urllib.request.urlopen(req, timeout=20) as resp:
    print(f"IndexNow API HTTP Status: {resp.status} (Note: 200/202 means accepted, not indexed.)")
