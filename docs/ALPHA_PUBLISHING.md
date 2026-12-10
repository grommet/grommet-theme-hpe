# v9 alpha publishing

The `publish-alpha.yml` GitHub Actions workflow builds the exact commit pushed
to `v9.0.0-alpha`, including PR merges and any permitted direct pushes. A push
containing multiple commits creates one candidate for the pushed head. It
generates a CI-only `9.0.0-alpha.<workflow-run-number>` version without
committing it, runs tests and lint, builds and packs the theme, and tests a
clean consumer install. The artifact includes the tarball, source commit, run
ID, and SHA-256 digest and is retained for 90 days.

Publishing is disabled until a repository administrator sets the Actions
variable `THEME_ALPHA_PUBLISH_ENABLED` to `true`. Before enabling:

1. Merge the workflow and supporting files into the protected alpha branch.
   Review a candidate run and artifact while publishing is disabled.
2. An npm package administrator must configure a trusted publisher in the
   `grommet-theme-hpe` package settings: GitHub organization `grommet`,
   repository `grommet-theme-hpe`, workflow filename `publish-alpha.yml`, and
   permissions for both direct publishing and dist-tag management. Complete
   the first trusted publish within two days of creating the configuration.
   See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).
3. If GitHub environments with branch restrictions are available, configure
   an environment restricted to `v9.0.0-alpha`, add it to the publish job,
   and use the exact same environment name in npm's trusted-publisher
   configuration. Environment availability could not be verified during
   implementation. Without an environment, someone able to run a modified
   same-named workflow on another branch may use the same npm authority; npm
   does not limit that authority to the `alpha` tag. Coordinate the choice
   with the repository and npm administrators.
4. Approve the first public alpha publication, enable the variable, and rerun
   the candidate workflow or push another reviewed change. Verify the npm
   version, tarball checksum, consumer install, and `alpha` tag. Confirm that
   `latest` still points to the stable release.

The publish job uses OIDC, a GitHub-hosted runner, and npm 11.21.0 for trusted
dist-tag management. It publishes the validated tarball under a temporary
`ci-<run-id>` tag, verifies the registry bytes and a clean consumer install,
then advances `alpha` only if its source commit is not older than the current
alpha. It allows up to five minutes for npm to show the published version and
another five minutes for the updated alpha tag to become visible. The version
is publicly accessible as soon as it is published, even if
later verification fails. npm versions cannot be overwritten.

Runs are serialized for tag updates, but GitHub queues at most 100 pending
jobs. Check canceled or failed runs and rerun them as needed. Run numbers can
have gaps and can be assigned out of commit order; use the recorded commit and
digest rather than version ordering to identify the newest source. Rerun a
failed publish job to reuse its original candidate artifact. An existing
version is accepted only if its commit, run ID and tarball match; otherwise
investigate rather than forcing a tag update. A temporary tag may remain
after a failure and is removed by a successful retry.

To stop publishing, disable the Actions variable. An npm maintainer may remove
the `alpha` and any remaining temporary tags after checking their associated
runs. Do not change package-wide token access without coordinating with
maintainers: stable publishing currently uses CircleCI and must remain
unaffected.
