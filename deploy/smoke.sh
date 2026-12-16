#!/usr/bin/env bash
# Fresh GitHub runner only. Never address the production Compose project.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
export SITE_HOST=:80 DB_PASSWORD ADMIN_API_KEY REVIEWER_API_KEY
DB_PASSWORD=$(openssl rand -hex 24)
ADMIN_API_KEY=$(openssl rand -hex 24)
REVIEWER_API_KEY=$(openssl rand -hex 24)
cat >"$tmp/ci.yaml" <<YAML
services:
  web:
    image: ci-web
    ports: !override ["127.0.0.1:18080:80"]
  api:
    image: ci-api
    volumes: !override []
YAML
stack=(docker compose -p "smoke-$$" -f compose.production.yaml -f "$tmp/ci.yaml")
trap '"${stack[@]}" down --volumes' EXIT
"${stack[@]}" config -q
"${stack[@]}" pull db
"${stack[@]}" up -d --no-build --pull never --wait --wait-timeout 180
deploy/health-check.sh http://127.0.0.1:18080
"${stack[@]}" exec -T api /opt/voice/bin/python -c 'import numpy, onnxruntime'
"${stack[@]}" exec -T api ffmpeg -version >/dev/null
