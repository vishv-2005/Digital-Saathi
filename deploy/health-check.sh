#!/usr/bin/env bash
set -euo pipefail
# No redirects or insecure TLS. Reject SPA fallbacks masquerading as API/assets.
python3 - "${1:?base URL required}" <<'PY'
import json, re, sys, urllib.request
base = sys.argv[1].rstrip('/')
def get(path, mime):
    url = base + path
    with urllib.request.urlopen(url, timeout=8) as r:
        if r.status != 200 or r.url != url or mime not in r.headers.get_content_type():
            raise SystemExit(f"Unexpected response for {path}")
        return r.read(8192)

html = get('/', 'text/html')
match = re.search(rb'src="(/assets/[a-zA-Z0-9_.-]+\.js)"', html)
if not re.search(rb"Digital Sh?aathi", html) or not match or not get(match[1].decode(), 'javascript'):
    raise SystemExit('Missing frontend or JavaScript')
api = json.loads(get('/api/health', 'application/json'))
if not (api.get('ok') is True and api.get('service') == 'digital-saathi-backend'
        and api.get('database') == 'postgres' and api.get('embeddingProvider') == 'local'):
    raise SystemExit("Unexpected API status")
print("Web, JavaScript and API responding")
PY
