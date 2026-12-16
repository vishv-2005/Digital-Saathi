# Digital Shaathi on one server

Use one Linux VM with Docker Engine and the Compose plugin. The production stack is separate from the development database in docker-compose.yml. Caddy serves the built site, saved audio and videos and forwards /api to Express. PostgreSQL with pgvector, knowledge retrieval and Python speech generation run on the same VM. Only the web server publishes ports.

## Provisioning

An [Oracle Always Free](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) Ubuntu A1 VM with 2 OCPUs, 12 GB RAM and a 50 GB boot disk fits the documented allowance when no other resources consume it. Confirm eligibility and zero estimated charges before provisioning. Avoid paid upgrades. Capacity varies and idle VMs may be reclaimed. Keep protected backups outside the VM.

Point your domain's A record at the public IP. Allow inbound TCP 80 and 443 through the cloud network and host firewall, and restrict SSH to trusted administrators. Install [Docker Engine and Compose](https://docs.docker.com/engine/install/ubuntu/).

## Release

Transfer the reviewed source tree including public/narration and public/videos. Also transfer the existing speech.local/models directory from the development machine to the same relative location on the VM. It is ignored by Git. It contains english, hindi and gujarati including gujarati/indic_tiny_tts. Keep the versions listed in public/narration/CREDITS.txt. Do not copy the development virtual environment or backend/.env.

From the project root on the VM, replace the example hostname with the real domain. Generate secrets once. Retain them for later releases and database restores.

```sh
(umask 077; set -C; {
  echo SITE_HOST=learn.example.org
  echo DB_PASSWORD="$(openssl rand -hex 32)"
  echo ADMIN_API_KEY="$(openssl rand -hex 32)"
  echo REVIEWER_API_KEY="$(openssl rand -hex 32)"
} > .env.production.local)
docker compose --env-file .env.production.local -f compose.production.yaml config --quiet
docker compose --env-file .env.production.local -f compose.production.yaml up --build -d
docker compose --env-file .env.production.local -f compose.production.yaml ps
curl --fail https://learn.example.org/api/health
```

Allow startup time for the database, knowledge seed and HTTPS certificate. Check for database postgres and embeddingProvider local. Test direct lesson reloads, video playback, the message checker and spoken chatbot answers in each language. On updates repeat the build command with the same secrets. Keep the database volume.

## Limits

The chatbot retrieves sources and assembles answers with the project's built-in templates (demo mode). No external LLM or embedding API is configured. The backend can still fetch public reference feeds. Chat messages can be stored in PostgreSQL. Review retention and access before public use. Live speech runs on CPU with two concurrent renders at most. Load-test before a large rollout.

## Database backups

Run the following from the production project directory on the Docker host with permission to use Docker. Verify the database container belongs to Digital Shaathi first.

```sh
docker compose -p digital-saathi --env-file .env.production.local -f compose.production.yaml ps db
bash deploy/backup-db.sh digital-saathi-db-1 "$HOME/private-backups/digital-shaathi"
```

The script creates a PostgreSQL custom archive with owner-only permissions and checks its table of contents before publishing the file. It prints the archive path. It runs once and leaves existing archives intact. Scheduling, retention and off-host storage require separate setup. Treat archives as sensitive because they can contain conversations. Keep an encrypted copy outside the VM and test recovery periodically.

CI uses the same helper to back up a disposable database, restore into a second database and query the restored tables. For a real recovery rehearsal, use a separate PostgreSQL 16 instance with pgvector and a fresh database. Set `PGHOST`, `PGPORT` and `PGUSER` to that isolated instance first. Confirm the destination before running these commands.

```sh
createdb shaathi_restore_check
pg_restore --exit-on-error --no-owner --no-privileges -d shaathi_restore_check "$ARCHIVE"
psql -X -v ON_ERROR_STOP=1 -d shaathi_restore_check -c 'SELECT count(*) FROM knowledge_sources;'
```

Set `ARCHIVE` to the absolute dump path. Compare restored records with the source and test application reads in isolation before considering a production recovery.
