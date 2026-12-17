#!/usr/bin/env bash
# Run from the verified production Compose project. Never source the env file.
set -euo pipefail
umask 077
bin=$(cd "$(dirname "$0")" && pwd)
state=$PWD/.releases
mkdir -p "$state"
exec 9>"$state/lock"
flock -n 9 || { echo 'Deployment already active'; exit 1; }
exec > >(tee -a "$state/history.log") 2>&1
echo "$(date -u +%FT%TZ) starting release check"
base=(docker compose -p digital-saathi --env-file .env.production.local -f compose.production.yaml)
host=$(sed -n 's/^SITE_HOST=//p' .env.production.local)
[[ $host =~ ^[A-Za-z0-9][A-Za-z0-9.-]*$ ]]
"${base[@]}" config -q
df -h .
free -m
[[ $(df -Pk . | awk 'END {print $4}') -gt 4194304 ]]
[[ $(awk '/MemAvailable:/{print $2}' /proc/meminfo) -gt 98304 ]]
# Snapshots contain only locally tagged image IDs, never interpolated secrets.
snapshot() {
  local service container id tag
  for service in web api; do
    container=$("${base[@]}" ps -aq "$service") || return 1
    [[ -n $container ]] || return 1
    id=$(docker inspect -f '{{.Image}}' "$container") || return 1
    [[ $id =~ ^sha256:[a-f0-9]{64}$ ]] || return 1
    tag="saathi-restore-$service:${id#sha256:}"
    docker tag "$id" "$tag" || return 1
    printf '%s\n' "$tag"
  done
}
verify() {
  local svc id
  for svc in db api web; do
    id=$("${base[@]}" ps -q "$svc") || return 1
    [[ -n $id && $(docker inspect -f '{{.State.Status}}' "$id") == running ]] || return 1
  done
  "${base[@]}" exec -T db pg_isready -U saathi -d saathi || return 1
  "$bin/health-check.sh" "https://$host"
}
activate() {
  local web api
  read -r web < "$1" || return 1
  api=$(sed -n 2p "$1") || return 1
  [[ $web =~ ^(saathi-restore-web:|ghcr.io/vishv-2005/digital-saathi-web@sha256:)[0-9a-f]{64}$ ]] || return 1
  [[ $api =~ ^(saathi-restore-api:|ghcr.io/vishv-2005/digital-saathi-api@sha256:)[0-9a-f]{64}$ ]] || return 1
  printf 'services:\n  web:\n    image: "%s"\n  api:\n    image: "%s"\n' "$web" "$api" >"$run/override.yaml" || return 1
  local stack=("${base[@]}" -f "$run/override.yaml")
  "${stack[@]}" config -q || return 1
  "${stack[@]}" up -d --no-build --no-deps --pull never --wait --wait-timeout 180 api web || return 1
  # Require the exact requested images, even when Compose reports success.
  local svc expected container
  for svc in web api; do
    expected=$(docker image inspect -f '{{.Id}}' "${!svc}") || return 1
    container=$("${base[@]}" ps -q "$svc") || return 1
    [[ -n $expected && $(docker inspect -f '{{.Image}}' "$container") == "$expected" ]] || return 1
  done
  for attempt in {1..12}; do
    if verify; then return 0; fi
    sleep 5
  done
  return 1
}
if [[ ${1:-} == check ]]; then
  [[ ! -f $state/pending ]]
  verify </dev/null
  exit 0
fi
mkdir -p "$state/backups"
run=$(mktemp -d "$state/backups/$(date -u +%Y%m%dT%H%M%S)-XXXX")
cp compose.production.yaml .env.production.local deploy/Caddyfile "$run/"
for file in replySpeech.mjs scripts/narration/render.py; do
  if [[ -f $file ]]; then cp "$file" "$run/"; fi
done

if [[ -f $state/pending ]]; then
  echo 'Recovering interrupted deployment'
  activate "$state/pending" </dev/null
  mv "$state/pending" "$run/recovered"
  echo 'Recovered. Re-run the requested release separately.'
  exit 1
fi
if [[ ${1:-} != rollback ]]; then verify </dev/null; fi
snapshot >"$run/before"
cat "$run/before"
case "${1:-}" in
  deploy)
    [[ $# == 5 && $2 =~ ^[a-f0-9]{40}$ && $3 =~ ^sha256:[a-f0-9]{64}$ && $4 =~ ^sha256:[a-f0-9]{64}$ && $5 =~ ^[A-Za-z0-9_-]+(\[bot\])?$ ]] || exit 64
    echo "Deploying $2"
    auth=$(mktemp -d)
    trap 'rm -f "$auth/config.json"; rmdir "$auth"' EXIT
    read -r -t 30 token
    printf '%s' "$token" | docker --config "$auth" login ghcr.io -u "$5" --password-stdin
    unset token
    printf 'ghcr.io/vishv-2005/digital-saathi-web@%s\nghcr.io/vishv-2005/digital-saathi-api@%s\n' "$3" "$4" >"$run/target"
    while read -r image; do
      docker --config "$auth" pull "$image" </dev/null
      [[ $(docker inspect -f '{{index .Config.Labels "org.opencontainers.image.revision"}}' "$image") == "$2" ]]
    done <"$run/target"
    rm -f "$auth/config.json"
    rmdir "$auth"
    trap - EXIT
    ;;
  rollback)
    [[ $# == 1 && -s $state/previous ]] || { echo 'No previous release'; exit 1; }
    cp "$state/previous" "$run/target"
    ;;
  *) exit 64 ;;
esac
cat "$run/target"
restore() {
  trap - EXIT HUP INT TERM
  echo 'Release failed. Restoring original pair.'
  if activate "$state/pending" </dev/null; then
    mv "$state/pending" "$run/restored"
    echo 'Rollback verified'
  else
    echo 'ROLLBACK FAILED. Pending snapshot retained. Operator action required.'
  fi
  exit 1
}
cp "$run/before" "$run/pending"
mv "$run/pending" "$state/pending"
trap restore EXIT
trap 'exit 1' HUP INT TERM
activate "$run/target" </dev/null
if [[ $1 == deploy ]]; then
  echo READY
  read -r -t 90 confirmation
  [[ $confirmation == VERIFIED ]]
fi
mv "$state/pending" "$state/previous"
trap - EXIT HUP INT TERM
echo "$(date -u +%FT%TZ) verified $1"
