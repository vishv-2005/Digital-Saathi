# Digital Shaathi · Continuous integration and delivery

The `feature/ci-cd` branch defines how a pull request is validated and how a revision on `main` can reach the production VM. The deliverables are separate web and API container images.

## Pipeline architecture

| Stage | What runs and what it produces |
| --- | --- |
| Validate | The [CI workflow](https://github.com/vishv-2005/Digital-Saathi/blob/1b1157934eb3f31aceeb32cadeef0acd4c4062d4/.github/workflows/ci.yml) installs locked dependencies, audits packages, installs FFmpeg, and runs frontend, API, video and release tests. It builds the frontend, checks assets and validates the Compose configurations. |
| Exercise images | The [image action](https://github.com/vishv-2005/Digital-Saathi/tree/1b1157934eb3f31aceeb32cadeef0acd4c4062d4/.github/actions/images) builds the web and API images and tests them together. The web container serves built assets through Caddy; API calls are proxied to Express. PostgreSQL with pgvector provides persistent data. |
| Publish | On the main-branch release path, the workflow pushes the tested images to GitHub Container Registry and records their digests. The pair of digests identifies the exact web and API images built for a revision. |
| Deploy | When production deployment is enabled, the [deployment workflow](https://github.com/vishv-2005/Digital-Saathi/blob/1b1157934eb3f31aceeb32cadeef0acd4c4062d4/.github/workflows/deploy-production.yml) passes the digests to the release process. Health checks and restoration logic live under [deploy](https://github.com/vishv-2005/Digital-Saathi/tree/1b1157934eb3f31aceeb32cadeef0acd4c4062d4/deploy). |

## Working with a failed run

Start with the first failed step in `validate`. A curriculum test belongs to the frontend suite; a missing media file can also fail the build asset check. If validation passes and the image job fails, inspect the build context and the Compose smoke-test output. A successful pull-request run exercises the proposed images without releasing them.

On a Linux development machine with Node, FFmpeg and dependencies installed, run `node --test 'src/**/*.test.js'`, `npm --prefix backend test` and `bash deploy/test-release.sh`. Run `npm run build` before `python3 deploy/check-assets.py`. The [deployment guide](https://github.com/vishv-2005/Digital-Saathi/blob/1b1157934eb3f31aceeb32cadeef0acd4c4062d4/docs/CI-CD-DEPLOYMENT.md) covers the release environment and required configuration.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/43dcab094eb4b35dca5edc7004f0c03fbbce649b/README.md)
