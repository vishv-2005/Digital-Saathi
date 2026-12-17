#!/usr/bin/env bash
# Exercise real release logic against an isolated fake Docker CLI.
set -euo pipefail
dir=$(mktemp -d)
trap 'rm -rf "$dir"' EXIT
mkdir "$dir/deploy"
cp "$(dirname "$0")"/{deploy,rollback}.sh "$dir/deploy/"
cd "$dir"
touch compose.production.yaml deploy/Caddyfile
echo SITE_HOST=example.org > .env.production.local
export PATH="$dir:$PATH"
export SHA=$(printf '%040d' 1)
digest=sha256:$(printf '%064d' 2)
cat >docker <<'MOCK'
#!/usr/bin/env bash
set -eu
echo "$*" >>calls
case " $* " in
  *" login "*) cat >/dev/null ;;
  *" pull ghcr"*) [[ ! -e fail-pull ]] ;;
  *" ps -q "*|*" ps -aq "*) echo "${!#}" ;;
  *" image inspect "*)
    if [[ -e updated && -e mismatch ]]; then printf 'sha256:%064d\n' 2; else printf 'sha256:%064d\n' 1; fi ;;
  *" inspect "*".Image"*) printf 'sha256:%064d\n' 1 ;;
  *" inspect "*".State.Status"*) echo running ;;
  *" inspect "*".Config.Labels"*) echo "$SHA" ;;
  *" up "*)
    file=$(echo "$*" | grep -o '[^ ]*/override.yaml')
    if grep -q ghcr "$file"; then
      echo target >>events
      [[ ! -e fail-start ]] || exit 1
      touch updated
    else
      echo restore >>events
      rm -f updated
    fi ;;
esac
MOCK
cat >deploy/health-check.sh <<'MOCK'
#!/usr/bin/env bash
[[ ! -e updated || ! -e unhealthy ]]
MOCK
printf '#!/bin/sh\nexit 0\n' >sleep
chmod +x docker sleep deploy/*.sh
release() {
  printf 'dummy\n%s\n' "$1" | deploy/deploy.sh deploy "$SHA" "$digest" "$digest" tester
}
deploy/deploy.sh check
[[ ! -e .releases/backups ]]
release VERIFIED
test -s .releases/previous
deploy/rollback.sh
[[ $(tail -1 events) == restore ]]
for flag in fail-start unhealthy mismatch external; do
  touch "$flag"
  if release FAILED; then exit 1; fi
  [[ $(tail -2 events) == $'target\nrestore' && ! -e .releases/pending ]]
  rm "$flag"
done
touch fail-pull
count=$(wc -l <events)
if release VERIFIED; then exit 1; fi
[[ $(wc -l <events) == "$count" ]]
cp .releases/previous .releases/pending
if deploy/rollback.sh; then exit 1; fi
[[ ! -e .releases/pending ]]
if grep -Eq ' down |volume rm|system prune|dummy' calls; then exit 1; fi
echo "Release and rollback tests passed"
