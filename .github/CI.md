# Sentinal CI and releases

Sentinal uses the GitHub Actions release flow shared by Hawk and Logcad. Pull requests and branch pushes run lint, strict JavaScript type checks, unit tests, Playwright against the Hugo docs, and package validation. Only release-tag pushes run coverage upload and publishing. Only successful pushes to `main` deploy GitHub Pages.

## Verify locally

Use the Node version in `.nvmrc`, Hugo Extended 0.169.0, `zip`, and `tar`. Install the pinned browser with `npx playwright install chromium`.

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

## Prepare a release

Update `package.json` and `jsr.jsonc` to the same version. Run `npm install --package-lock-only` to synchronize both npm lockfile version fields. During Rivet preparation, use `-SkipReadmeMetadata` to preserve the hand-maintained GitHub README header.

Run the local checks before creating the matching `v<version>-release` tag. The workflow publishes the validated staged package from `dist/sentinal/` and attaches the built bundles, source maps, archives, commit notes, and SHA-256 metadata to the GitHub release. Known registry versions are skipped on reruns.

## Hosted configuration

- In GitHub Pages, choose **GitHub Actions** as the deployment source for `staticcanvas/sentinal`. The workflow publishes Hugo output at `https://staticcanvas.github.io/sentinal/` after a successful main run.
- In Codecov, activate `staticcanvas/sentinal`. Release-tag coverage uses OIDC.
- For npm, create the first authorized package publication if the package is absent. Configure the trusted publisher for `staticcanvas/sentinal`, workflow `ci.yml`, environment `release`, with direct publishing enabled. [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
- In JSR, create the package, link `staticcanvas/sentinal`, and set **Readme Source** to **Readme**. [JSR publishing](https://jsr.io/docs/publishing-packages)
