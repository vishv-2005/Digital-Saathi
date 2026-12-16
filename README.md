# Digital Shaathi · Production readiness

The `maintenance/production-readiness` branch improves initial page loading, recovery from failed guide downloads, and the portability of browser and detector checks.

## Runtime changes

- [App.jsx](src/App.jsx) keeps the homepage available at startup and loads audience guides on demand. While a route bundle downloads, the learner sees a loading state. A failed import offers a localised reload action.
- Page metadata follows navigation and the active language. When reviewing a new route, check its title and description after a direct visit and after a language switch.
- The SMS parity check accepts a trusted reference script through `SMS_REFERENCE_SCRIPT`. Without the optional reference implementation, that comparison skips. The other detector tests exercise the checked-in engine.
- The [video browser check](src/features/elderly/video-learning/scripts/playwright_phase9_qa.cjs) can target a local preview through `TARGET_URL`. `CHROMIUM_PATH` selects a browser executable and `EVIDENCE_DIR` selects where the report and captures are written.

## Verify a change

Run `npm ci`, `npm run build` and `npm run preview`. In browser developer tools, open the homepage, navigate to an audience guide and inspect the new script request. Block that guide chunk on a fresh visit to check the retry screen, then unblock it and reload. Verify a direct guide URL and change language to check the metadata.

Run `node --test 'src/**/*.test.js'` with the media prerequisites described below. For the browser check, provide Playwright and Chromium, start the preview, then run `node src/features/elderly/video-learning/scripts/playwright_phase9_qa.cjs`. The script checks responsive layouts, keyboard navigation, reload behaviour and video requests.

## Run locally

Use Node.js 22.24.0 and npm to match CI. Run commands from the repository root. Docker is optional for local development.

```sh
npm ci
npm --prefix backend ci
cp -n backend/.env.example backend/.env
npm --prefix backend run dev
```

In another terminal, run `npm run dev`. Open [localhost:5173](http://localhost:5173) and check [API health](http://localhost:5000/api/health). If Vite chooses a different port, update `CORS_ORIGIN` in `backend/.env` and restart the API. To use a different API, set `VITE_API_BASE_URL` in a root `.env.local` file, including the `/api` suffix.

The example uses local embeddings and demo responses. No paid API key is required. With an empty `DATABASE_URL`, the backend uses an in-memory store that resets on restart. Admin and reviewer access require separate, private keys. Keep them in the backend environment. Never put them in a `VITE_` variable.

### Optional local PostgreSQL

1. Run `docker compose up -d postgres` and wait for `docker compose ps` to show a healthy database.
2. In `backend/.env`, replace the empty `DATABASE_URL=` with the commented example above it. Keep only one active entry. The development database listens on loopback port 5433.
3. Restart the backend. It checks pgvector, runs migrations and loads knowledge sources. Confirm that the health endpoint reports `postgres`.
4. Use `docker compose stop postgres` to stop the development database while retaining its volume.

## How it works

| Location | Responsibility |
| --- | --- |
| [src/App.jsx](src/App.jsx) | React Router pages and compatibility redirects from `/women` and `/cyber-safety/sms-checker`. |
| [src/features](src/features) | Audience guides, exercises, videos and the client-side message checker. Some Adults resources still live under `women/`. |
| [src/data](src/data) and [src/hooks](src/hooks) | Localised copy, language, accessibility settings and learner progress. |
| [backend/src](backend/src) | Express API, knowledge retrieval, role checks, PostgreSQL data and speech endpoints. |
| [scripts/narration](scripts/narration) | Narration catalogue, voice rendering and short lesson production. |
| [deploy](deploy) | Container build, Caddy routing, smoke tests, backups and release scripts. |

**Data handling.** The message checker analyses pasted text in the browser. Its rating cannot establish whether a sender is genuine. The chatbot is a separate feature. It sends messages to the API, which can store conversations in PostgreSQL. Clearing the browser does not erase server records. Use fictional examples and keep personal information, passwords, PINs and OTPs out of chats and test fixtures.

**Audio.** Published narration and videos ship under `public/`. Live reply synthesis also needs Python, FFmpeg and voice models on the server. See [voice credits](public/narration/CREDITS.txt) and the [server setup](deploy/README.md). After changing narrated text, use the configured speech environment to run `python scripts/narration/render.py speech.local/models`. Review the new recordings and commit them with `src/utils/narrationIndex.json`. Keep models and virtual environments out of Git.

## Test and build

Install Python 3, Bash and FFmpeg with `ffprobe` for the media and release checks. Use a Linux shell for these commands.

```sh
node --test 'src/**/*.test.js'
npm --prefix backend test
python3 -m unittest discover -s src/features/kids/video-learning/scripts/tests
npm run evaluate:sms
bash deploy/test-release.sh
npm run build
python3 deploy/check-assets.py
```

The optional parity test skips unless `SMS_REFERENCE_SCRIPT` points to a trusted copy of the original Python detector (`final_script.py`). The checker evaluation uses regression examples. Report results on those examples separately from real-world accuracy. Use `npm run preview` to inspect the built frontend. For a production-style API, serve `/api` through a reverse proxy or set the development API URL before building.

Before release, test each guide on a phone, change language, use keyboard navigation and Read Aloud, play a captioned video and reload a deep link. Check the chatbot separately from the message checker.

## Production and recovery

The [production stack](compose.production.yaml) runs Caddy, the API and PostgreSQL with pgvector on one Oracle Cloud VM. Caddy serves the Vite build and proxies `/api`. The production host has its own Caddy configuration for the domain, www redirect and IP access.

- Pull requests to `main` run tests, build images and exercise a disposable Compose stack. They do not deploy to production.
- With `OCI_CD_ENABLED=true`, successful pushes and merges to `main` publish images to GitHub Container Registry. A restricted SSH command deploys the matching image digests. Check the **production / release** job in [Actions](https://github.com/vishv-2005/Digital-Saathi/actions).
- Check the public deployment with `bash deploy/health-check.sh https://digitalshaathi.com`. An image rollback cannot undo data changes. See the [release and rollback procedure](docs/CI-CD-DEPLOYMENT.md) and [backup instructions](deploy/README.md#database-backups).

The [original project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/31ff220161155f60f3604c0cb3979422e0d3ef93/README.md) preserves the academic plan, proposed team responsibilities and exhibition notes.
