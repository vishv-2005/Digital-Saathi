# Digital Shaathi releases on OCI

The production repository has automatic releases enabled. Pull requests run validation and a disposable container test. A push or merge to `main` publishes the tested images and triggers the protected SSH release when `OCI_CD_ENABLED=true`. New installations need the environment, key and server scripts below before enabling releases.

## Architecture and audit

```mermaid
flowchart TD
  A[PR to main or main push or Run CI] --> B[Node 22 locks and audits / tests / Vite build / Compose config]
  B --> C[Secret scan / build web and API / disposable Compose smoke test / Trivy]
  C -->|PR| D[Checks only]
  C -->|main push or manual main CI| E[GHCR tagged with commit SHA]
  E -->|enabled and environment approved| F[SSH with pinned host key and two image digests]
  F --> G[Lock / verify current site / snapshot / pull and validate pair]
  G --> H[Recreate API and web on existing Compose network]
  H --> I[Containers / database / TLS / JS / API / runner check]
  I -->|pass| J[Record previous pair]
  I -->|fail| K[Restore both images and verify again]
```

The December 2026 audit found a public repository with no release workflows, no production environment and an unprotected main branch. React 18 uses Vite 7 and React Router. Both npm lockfiles use format 3. CI tests Node 22.24.0. Docker builds with Node 24, matching the existing runtime. Vite embeds `VITE_API_BASE_URL=/api`. The frontend has no npm test script. CI runs Node test files directly, the backend npm test script and Python audio unit tests. ffprobe is required. The SMS optional reference test skips when its external Python reference is absent.

The live deployment was built manually on a separate Mumbai Ubuntu 24.04 x86-64 E2.1.Micro VM with 1 GB RAM, 2 GB swap and Docker Compose 2.40.3. It differs from the suggested A1 in the provisioning guide. The project directory is `/home/ubuntu/digital-saathi`. The host is `digital-saathi-vnic`. SSH user is `ubuntu`. No Nginx or extra hosting service is involved.

| Container | Function | Exposure |
|---|---|---|
| digital-saathi-web-1 | Caddy, React SPA, videos and narration, TLS and /api proxy | TCP 80 and 443 |
| digital-saathi-api-1 | Express, local retrieval, demo replies, Python ONNX and FFmpeg | Internal 5000 |
| digital-saathi-db-1 | PostgreSQL 16 with pgvector | Internal 5432 |

The separate development file `docker-compose.yml` publishes a development database on 5433. Never run it on production. Keep `compose.production.yaml`, `.env.production.local`, Caddy config, database, certificate volumes, migrations and models on the VM. The live Compose file also limits Node heap and PostgreSQL buffers and bind mounts the IP-specific Caddyfile, replySpeech.mjs, replies and render.py. These take precedence over corresponding image files. Review changes to those paths separately and update the server copies only after backup and testing. The disposable smoke test omits the large private voice models. It does not validate live synthesis.

The backend runs migrations and ingestion on boot. An image rollback cannot reverse database writes. Allow only backward-compatible migrations. Review schema and seed changes before merging and test database restore separately. Back up PostgreSQL and securely retain an off-host copy before the first release and schema changes. The health URL reports configuration, so release checks also run pg_isready. Treat chat history, env files and release backups as sensitive.

## Files and gates

| File | Role |
|---|---|
| .github/workflows/ci.yml | PR checks, manual CI, main publication and gated deployment call |
| .github/actions/images/action.yml | Shared scan, build, smoke test and image policy |
| .github/workflows/deploy-production.yml | Protected SSH deployment, external confirmation and manual rollback |
| .github/dependabot.yml | One monthly maintenance group for npm, Actions and Docker. Major version proposals are excluded. Security alerts remain separate. |
| deploy/Dockerfile | Existing multi-stage build with health checks, API runs as node |
| .dockerignore and .gitignore | Keep local state and key files out |
| deploy/check-assets.py and deploy/smoke.sh | Validate dist and a disposable Compose stack |
| deploy/entrypoint.sh | Restricted SSH command and hostname check |
| deploy/deploy.sh and deploy/rollback.sh | Server-side lock, backups, switch and verified recovery |
| deploy/health-check.sh | Verify real HTML, JS and JSON without skipping TLS checks |
| deploy/test-release.sh | Isolated rollback tests with fake Docker |
| src/utils/narrationIndex.json and public/narration/{en,hi,gu} | Restore 8 missing message warning recordings per language from UIUX |
| README.md and this guide | Release overview and operations |

npm ci rejects inconsistent locks. npm audit blocks high and critical vulnerabilities. Trivy checks source for secrets without printing raw matches and reports fixable high and critical image findings. Fixable critical findings fail the build. Investigate high findings before promotion. There are no automatic upgrades. Node and Caddy bases are pinned by digest. OS packages and transitive Python dependencies can change on rebuild. The published pair is identified by SHA tags and deployed by digest. The registry is GHCR under `vishv-2005/digital-saathi-web` and `vishv-2005/digital-saathi-api`. Retain prior digests. Do not depend on tags for rollback.

## GitHub setup after review

1. In [repository rules](https://github.com/vishv-2005/Digital-Saathi/settings/rules), target main, require PRs, at least one independent review, passing **validate** and **images** checks from GitHub Actions, current branches, resolved threads, and block force pushes and deletion. Review workflow, Docker and database edits especially carefully. Direct pushes bypass review if rules are absent.
2. In [Actions settings](https://github.com/vishv-2005/Digital-Saathi/settings/actions), allow the pinned official actions. Keep default permissions read-only. The publishing job requests packages write, and the release job requests packages read. For existing GHCR packages, open the package → Package settings → Manage Actions access and grant this repository write access. Check package visibility and included content before the first main build. Use the ephemeral GITHUB_TOKEN. No PAT or OCI API key is needed.
3. In Settings → Code security, enable dependency graph, Dependabot alerts, secret scanning and push protection where offered. In personal Settings → Notifications → Actions, subscribe to workflow results. Each release reports status in Actions and GitHub Deployments. No third-party notifications are configured.
4. Open [Environments](https://github.com/vishv-2005/Digital-Saathi/settings/environments), create **production**, allow only the **main branch** under deployment branches and tags. Add required reviewers for a manual gate if desired. For automatic updates rely on enforced PR reviews and omit the extra deployment reviewer. Keep activation off for now.

## One-time installation by a trusted administrator

Use a trusted checkout of the reviewed main commit. Open OCI Console → Compute → Instances → digital-saathi-server → Networking → Primary VNIC. Use its public IPv4 for HOST. Confirm it matches SITE_HOST for external HTTPS tests. Once a domain is configured, use the verified DNS name for both and pin that name too. Ensure inbound TCP 80/443 is public, SSH 22 is reachable from the intended runner and administrators, and outbound HTTPS reaches GHCR. Keep 5000 and 5432 private. Hosted runner IPs can change. Prefer controlled egress if SSH is restricted. Do not relax SSH host verification.

Run these on the administrator workstation with Bash. ADMIN is your existing VM login key. Never add ADMIN to GitHub. Obtain the VM ED25519 fingerprint independently through the OCI serial console with `sudo ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub`. Compare against the pinned entry below before proceeding. If the entry is missing, verify the server fingerprint through the console before trusting a new host key.

```bash
git switch main
git pull --ff-only origin main
read -rp 'Digital Saathi host: ' HOST
read -rp 'Absolute path of existing admin SSH key: ' ADMIN
umask 077
KEY="$HOME/.ssh/saathi-actions"
ssh-keygen -F "$HOST" -f "$HOME/.ssh/known_hosts" | awk '$2=="ssh-ed25519"' > "$KEY.hosts"
ssh-keygen -lf "$KEY.hosts"
# Stop if the fingerprints differ.
opts=(-o StrictHostKeyChecking=yes -o UserKnownHostsFile="$KEY.hosts" -o IdentitiesOnly=yes -i "$ADMIN")
ssh "${opts[@]}" "ubuntu@$HOST" 'hostname; cd ~/digital-saathi && sudo docker compose --env-file .env.production.local -f compose.production.yaml ps'
deploy/health-check.sh "https://$HOST"
```

Confirm the hostname, three containers, project path, backups and URL. The current Ubuntu account already has passwordless sudo. Install scripts outside the writable application directory. The key below is dedicated to automation. Stop if it already exists. Review scripts before reinstalling them. Future changes to server scripts require a separate reviewed installation.

```bash
ssh "${opts[@]}" "ubuntu@$HOST" 'set -e; cd ~/digital-saathi; umask 077; sudo docker exec digital-saathi-db-1 pg_dump -U saathi -Fc saathi > "$HOME/saathi-$(date +%s).dump"'
ssh-keygen -t ed25519 -N '' -C saathi-actions -f "$KEY"
tar -C deploy -cf - entrypoint.sh deploy.sh rollback.sh health-check.sh |
  ssh "${opts[@]}" "ubuntu@$HOST" 'set -e; d=$(mktemp -d); tar -xf - -C "$d"; sudo install -d -m 755 /opt/digital-saathi; sudo install -b -m 755 "$d"/*.sh /opt/digital-saathi/'
printf 'restrict,command="/opt/digital-saathi/entrypoint.sh" %s\n' "$(cat "$KEY.pub")" |
  ssh "${opts[@]}" "ubuntu@$HOST" 'umask 077; cat >> ~/.ssh/authorized_keys'
```

In **production → Environment secrets** set the following three secrets. The commands below use GitHub CLI so private material need not be pasted into chat or printed.

| Secret | Where to find it |
|---|---|
| OCI_HOST | Verified public address above |
| OCI_SSH_PRIVATE_KEY | New workstation file ~/.ssh/saathi-actions |
| OCI_SSH_KNOWN_HOSTS | Verified ~/.ssh/saathi-actions.hosts |

```bash
gh secret set OCI_HOST --env production <<< "$HOST"
gh secret set OCI_SSH_PRIVATE_KEY --env production < "$KEY"
gh secret set OCI_SSH_KNOWN_HOSTS --env production < "$KEY.hosts"
gh secret list --env production
# Verify the restricted key and current containers without switching images.
ssh -T -o IdentitiesOnly=yes -o StrictHostKeyChecking=yes -o UserKnownHostsFile="$KEY.hosts" -i "$KEY" "ubuntu@$HOST" check
```

Keep SITE_HOST, DB_PASSWORD, ADMIN_API_KEY and REVIEWER_API_KEY in the existing protected VM env file. Never print rendered Compose config. No persistent registry login is required. The VM uses a temporary credentials directory during pulls. Limit production environment access because deploying arbitrary container code is powerful even with a forced SSH command.

## Activation and future releases

Only after required reviews, a green main publish, verified backups, SSH restrictions and production approval, enable the repository variable under [Settings → Secrets and variables → Actions → Variables](https://github.com/vishv-2005/Digital-Saathi/settings/variables/actions). The following commands **start a real release**.

```bash
gh variable set OCI_CD_ENABLED --body true
gh workflow run ci.yml --ref main
gh run list --workflow ci.yml --limit 3
```

Follow the run in Actions and approve the environment if configured. Check the homepage, message checker, direct routes, recorded lessons and chatbot speech. Thereafter merge reviewed feature PRs into main. Main CI runs automatically. For a manual redeploy, choose Actions → CI → Run workflow → main. Production checks the current main SHA, serializes deployments and rejects stale builds. A manual CI run rebuilds images and can produce different digests.

## Recovery and monitoring

A single Micro cannot safely run two full stacks. Pre-pulling keeps the running app available during download. Expect a brief interruption during recreation. The database and named volumes stay in place. The host requires over 4 GiB free disk and 96 MiB available memory before starting. Existing restart policies are unless-stopped. Docker health checks alone do not restart unhealthy processes.

Before switching, the script tags both live image IDs, backs up the protected files and writes a pending marker. The VM checks containers, Postgres readiness and HTTPS. The runner independently checks the public page and API. Failure after switching triggers restoration and rechecks. Pull failures leave the original running. An abrupt power loss or SIGKILL can defer recovery until the next invocation. The previous pair is local. Never prune rollback tags or volumes.

For manual rollback, use Actions → Production → Run workflow → main → enter **ROLLBACK**. This uses the previous local pair and requires CD enabled. In an emergency, disable automated releases and run the following from the administrator workstation.

```bash
gh variable set OCI_CD_ENABLED --body false
ssh "${opts[@]}" "ubuntu@$HOST" 'cd ~/digital-saathi && sudo /opt/digital-saathi/rollback.sh'
deploy/health-check.sh "https://$HOST"
```

If recovery reports an interrupted release, verify the restored site before deciding whether to run another release. A successful manual rollback swaps the previous pair. If the script itself is unavailable, inspect the protected snapshots under `.releases/backups`. On the VM use the following with a reviewed matching pair from the selected snapshot. Stop if the tags are missing or configuration differs.

```bash
cd ~/digital-saathi
sudo tail -60 .releases/history.log
sudo ls -lt .releases/backups
sudo cat .releases/previous
# Use .releases/pending instead if recovering an interrupted switch.
sudo bash -ec '
  mapfile -t pair < .releases/previous
  docker image inspect "${pair[@]}" >/dev/null
  file=$(mktemp)
  printf "services:\n  web:\n    image: %s\n  api:\n    image: %s\n" "${pair[@]}" > "$file"
  docker compose --env-file .env.production.local -f compose.production.yaml -f "$file" up -d --no-deps --no-build --pull never --wait api web
'
```

For routine checks, run on the VM from the project directory.

```bash
sudo docker compose --env-file .env.production.local -f compose.production.yaml ps
sudo docker stats --no-stream
df -h .
free -m
sudo docker exec digital-saathi-db-1 pg_isready -U saathi -d saathi
```

For SSH errors check the host pin, forced command, secret scope and network. For denied pulls check package access and token permissions. For a failed rollback inspect the protected history log, free space, original tags, bind mounts and database readiness. Treat container logs as sensitive. Restore backed-up configuration only after comparing it with current files. Do not run down -v or prune on production. Review snapshot retention and disk usage regularly. This implements release-time checks, not continuous external uptime monitoring.

References include [GitHub environments](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments), [GHCR authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) and [Compose startup options](https://docs.docker.com/reference/cli/docker/compose/up/).
