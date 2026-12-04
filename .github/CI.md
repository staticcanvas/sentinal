# Sentinal CI and releases

Sentinal uses the GitHub Actions release flow shared by Hawk and Logcad. Pull requests and branch pushes run lint, strict JavaScript type checks, unit tests, Playwright against the Hugo docs, and package validation. Only release-tag pushes run coverage upload and publishing. Only successful pushes to `main` deploy GitHub Pages.

## Migration from GitLab

The GitLab `main` and the original GitHub `main` both pointed to `3a28206`, which contains the default GitLab README. The GitLab branch and tag inventory and the imported Git history contain no CI configuration or release tags. The table records the GitHub implementation for the starter repository.

| Area | GitLab starting point | GitHub implementation |
| --- | --- | --- |
| Reviews and validation | Default README links for merge requests and CI setup | Actions checks for lint, strict types, unit coverage, browser tests, release builds, and package validation on pull requests and active branch pushes |
| Build and packaging | No tracked build, registry manifest, or pipeline | Vite stages `@staticcanvas/sentinal` under `dist/sentinal`; checks verify npm pack contents, JSR documentation and publish dry run, versioned bundles, and source maps |
| Releases and coverage upload | No tags, pipeline, or release description in the imported history | `v<version>-release` gates Codecov OIDC, npm and JSR publishing, and 16 GitHub release attachments. The release body includes commit notes and the registry README |
| Documentation | No tracked GitLab Pages build | Main-only Actions deployment of Hugo and Pagefind under `/sentinal/`, with downloads generated from GitHub Releases |

Active repository, package, and docs links target GitHub. The legacy Rivet provider block remains for configuration compatibility. The package checker matches old GitLab links so release preparation fails if they return.

## Verify locally

Use the Node version in `.nvmrc`, Hugo Extended 0.169.0, `zip`, `unzip`, and `tar`. Install the pinned browser with `npx playwright install chromium`.

```sh
npm ci
npm run lint
npm run check:types
npm run test:coverage
npm run test:e2e
npm run build
npm run build:archives
npm run validate:release
npm run check:package
npm run check:jsr
npm run release:preview
(cd dist/release-preview && sha256sum -c SHA256SUMS)
```

The browser suite serves the generated docs under `/sentinal/` so navigation, assets, and the Pagefind index use the production URL structure. Browser failures upload a Playwright report, screenshots, and traces. The coverage job submits LCOV to Codecov using GitHub OIDC.

With actionlint 1.7.12, run `actionlint -ignore 'unexpected key "queue" for "concurrency" section'`. GitHub Actions supports `queue: max` for queued releases. [GitHub Actions concurrency](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)

## Prepare a release

Update `package.json` and `jsr.jsonc` to the same version. Run `npm install --package-lock-only` to synchronize both npm lockfile version fields. During Rivet preparation, use `-SkipReadmeMetadata` to preserve the hand-maintained GitHub README header.

Run the local checks before creating the matching `v<version>-release` tag. The validator checks the ZIP and tar.gz entries and compares their bytes with the staged bundles and source maps. The workflow publishes the validated staged package from `dist/sentinal/` and attaches the built bundles, source maps, archives, commit notes, and SHA-256 metadata to the GitHub release. Known registry versions are skipped on reruns.

## Hosted configuration

- In GitHub Pages, choose **GitHub Actions** as the deployment source for `staticcanvas/sentinal`. The workflow publishes Hugo output at `https://staticcanvas.github.io/sentinal/` after a successful main run.
- Configure the `release` environment to allow the intended release tags and retain the repository's deployment protection policy.
- In Codecov, activate `staticcanvas/sentinal`. Release-tag coverage uses OIDC.
- For npm, create the first authorized package publication if the package is absent. Configure the trusted publisher for `staticcanvas/sentinal`, workflow `ci.yml`, environment `release`, with direct publishing enabled. [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
- In JSR, create the package, link `staticcanvas/sentinal`, and set **Readme Source** to **Readme**. [JSR publishing](https://jsr.io/docs/publishing-packages)
