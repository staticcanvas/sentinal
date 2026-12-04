# Sentinal DevTracker

- [x] Make Sentinal the package, class, and bundle name. Keep the original source import path available.
- [x] Fix observer cleanup, refresh, and one-shot callbacks. Connect the implemented plugins to the public API.
- [x] Adapt Hawk’s full CI, including package checks, browser tests, coverage, releases, and GitHub Pages. Add Rivet configuration.
- [x] Build searchable Hugo documentation with a live playground and exercise it with real browser tests. Add extensive unit coverage and update both READMEs.

Local verification covers strict JSDoc type checking, packaged declarations, core and plugin unit coverage, the five Chromium docs tests, and the npm and JSR staging checks.

### Epic · Complete the GitHub cutover and first release

- [x] 🟡 ✅ 8️⃣ **Migration audit** — Compare GitLab and GitHub refs, inventory the historical release contract, and verify the hosted PR and development checks. Record the CI parity table and classify remaining GitLab references in `.github/CI.md`.
- [x] 🟠 ✅ 8️⃣ **Release artifacts** — Verify the ZIP and tar.gz contain exactly the staged bundle and source map bytes. Add direct CDN links and usage examples to the release body. The local preview produced 16 attachments and verified all 15 SHA-256 entries. Both archive formats rejected stale and missing bundles.
- [ ] 🟠 ✔️ 8️⃣ **GitHub main and Pages** — Obtain the required approval for [PR #2](https://github.com/staticcanvas/sentinal/pull/2) and verify the successful `main` deployment under `/sentinal/`.
  > **Note!** — Pages is configured for GitHub Actions and its deployment environment allows `main`. The PR validation passed and the public site returned 404 before the first deployment. [PR validation](https://github.com/staticcanvas/sentinal/actions/runs/47189959216)
- [ ] 🟠 ⏳ 8️⃣ **Hosted publishing setup** — Configure the `release` environment and confirm tag rules. Activate Codecov and verify its OIDC upload. Bootstrap npm with an authorized first publication, configure the trusted publisher, and confirm the JSR repository link and Readme Source setting.
  > **Note!** — The public npm registry returned 404 for the package, Codecov reported it inactive, and GitHub has no `release` environment. JSR settings still need verification.
- [ ] 🟠 ⏳ 8️⃣ **First hosted release acceptance** — After publication is authorized, verify tag checks and all 16 release attachments, compare both published README files with the tagged source, and verify the live Downloads listing after a `main` deployment.

### Tasks

- [ ] 🟡 ⏳ 4️⃣ **Workspace drafts** — Review the local Jekyll documentation and candidate plugin files for Hugo integration and public API suitability before including them in a release.
