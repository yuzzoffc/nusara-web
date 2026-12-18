from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = [ROOT / "index.html", *sorted((ROOT / "pages").glob("*.html"))]
URL_RE = re.compile(r'''(?:href|src)=["']([^"'#]+)["']''')
errors = []

for html in HTML_FILES:
    if not html.is_file():
        errors.append(f"Missing page: {html.relative_to(ROOT)}")
        continue
    content = html.read_text(encoding="utf-8")
    for url in URL_RE.findall(content):
        if url.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
            continue
        path = url.split("?", 1)[0]
        if not path:
            continue
        target = (ROOT / path.lstrip("/")) if path.startswith("/") else (html.parent / path)
        if not target.exists():
            errors.append(f"{html.relative_to(ROOT)} -> missing {url}")

required = [
    "assets/css/main.css", "assets/css/pages.css", "assets/js/main.js",
    "assets/favicon.svg", "pages/changelog.html", "pages/help.html",
    "pages/privacy.html", "pages/status.html", "pages/terms.html",
]
for item in required:
    if not (ROOT / item).is_file():
        errors.append(f"Missing required file: {item}")

if errors:
    print("\n".join(f"ERROR: {item}" for item in errors))
    sys.exit(1)
print(f"OK: checked {len(HTML_FILES)} HTML pages and required assets.")
