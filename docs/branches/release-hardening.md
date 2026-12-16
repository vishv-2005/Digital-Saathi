# Digital Shaathi · Release verification and recovery

The `feature/release-hardening` branch strengthens the existing container release process and groups routine dependency updates. It addresses a specific operational question: did the server start the exact web and API images selected by CI, and can it restore the previous pair?

## How a release works

1. CI publishes image digests. The release script validates its inputs and takes a lock so two release operations cannot change the Compose stack at the same time.
2. Before changing the running services, it records their current image identities. A pending record supplies the restoration target if the release is interrupted.
3. After activation, the script checks container status, inspects the actual image IDs and runs health checks. This catches a running service that started with an unexpected image.
4. On success it records the previous release for rollback. On failure the restoration path reactivates the saved images. Database recovery is a separate operation; an image rollback does not reverse a migration.

Read the [release script](https://github.com/vishv-2005/Digital-Saathi/blob/04e4f8b00e020d5071ff991c528718ed0d008ce5/deploy/deploy.sh) alongside the [rollback entry point](https://github.com/vishv-2005/Digital-Saathi/blob/04e4f8b00e020d5071ff991c528718ed0d008ce5/deploy/rollback.sh) and [operator guide](https://github.com/vishv-2005/Digital-Saathi/blob/04e4f8b00e020d5071ff991c528718ed0d008ce5/docs/CI-CD-DEPLOYMENT.md). To exercise success, failure and restoration locally on Linux, run `bash deploy/test-release.sh`. The test uses an isolated fake Docker CLI.

## Dependency maintenance

[Dependabot configuration](https://github.com/vishv-2005/Digital-Saathi/blob/04e4f8b00e020d5071ff991c528718ed0d008ce5/.github/dependabot.yml) groups routine npm, GitHub Actions and Docker updates on a monthly schedule. It excludes semver-major version updates from those rules. Review the resulting dependency diff and the [CI checks](https://github.com/vishv-2005/Digital-Saathi/blob/04e4f8b00e020d5071ff991c528718ed0d008ce5/.github/workflows/ci.yml) together before promoting a release.

[Live site](https://digitalshaathi.com/) · [Integrated project guide](https://github.com/vishv-2005/Digital-Saathi/blob/main/README.md) · [Earlier project constitution](https://github.com/vishv-2005/Digital-Saathi/blob/db2993ce231ccc061fdd51c6e5a010c24440321a/README.md)
