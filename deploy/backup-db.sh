#!/usr/bin/env bash
# Run on the Docker host. Supply the exact database container and private destination.
set -euo pipefail
umask 077
container=${1:?Provide the PostgreSQL container name or ID}
directory=${2:?Provide a private backup directory}
mkdir -p -- "$directory"
archive=$(mktemp "$directory/shaathi-$(date -u +%Y%m%dT%H%M%SZ)-XXXXXXXX.partial")
trap 'rm -f -- "$archive"' EXIT
docker exec "$container" sh -ec 'exec pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --format=custom' > "$archive"
docker exec -i "$container" pg_restore --list < "$archive" >/dev/null
mv -- "$archive" "${archive%.partial}.dump"
printf '%s\n' "${archive%.partial}.dump"
