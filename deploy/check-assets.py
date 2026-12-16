"""Check local index references and every shipped media file after Vite builds."""
from pathlib import Path
import re

dist = Path("dist")
html = (dist / "index.html").read_text()
assets = re.findall(r'(?:src|href)="(/[^"]+)"', html)
if "Digital Shaathi" not in html or not any(a.endswith(".js") for a in assets):
    raise SystemExit("Missing application entry")
for asset in assets:
    if not (dist / asset[1:]).stat().st_size:
        raise SystemExit(f"Empty asset {asset}")
for folder in ("images", "videos", "narration"):
    files = [p for p in (Path("public") / folder).rglob("*") if p.is_file()]
    if not files:
        raise SystemExit(f"Missing {folder}")
    for path in files:
        size = (dist / path.relative_to("public")).stat().st_size
        if not size or size != path.stat().st_size:
            raise SystemExit(f"Invalid asset {path}")
