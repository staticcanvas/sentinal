# Sentinal DevTracker and Agent Instructions

## Bugkb

- Server: 192.168.20.110
- port:8090

## Keeping local main in sync

- Use GitHub as `origin`. Check `origin/main` before updating local `main` or opening a release pull request from `develop`.

## **REPO INSTRUCTIONS**

### **TASKS:**

Track new work in the task list below as a standalone task or as tasks under an epic. If a task is not in its proper category, move it to the correct section. If a task item is incomplete, relies on a temporary workaround rather than best practices, or represents a simple implementation instead of the ideal advanced method, add an inline comment block starting with `> **After Thought:**` or `> **Note!**` detailing alternatives, potential issues, or future design considerations.

### **SKILL HARNESS:**

Refer to the `fluent-ui-v1` skill for all UI/UX tasks. Refer to the `phellams-aa` skill for PowerShell automation, TUI design, and C# compilation tasks. Refer to the `phellams-htpine` skill for HTMX and Alpine.js dashboard development. Refer to the `context-source/` directory for extended project knowledge and architectural lessons learned.

### **VERSIONING:**

Refer to the `fluent-ui-v1` versioning strategy for SemVer tags and releases. **Git Workflow:** The build version can only be incremented by `major`, `minor`, or `patch` levels; otherwise, the validation process will fail.

### **CHANGELOG:**

Keep an active `CHANGELOG.md` file referring to `fluent-ui-v1` standards.

### **CONTEXT DIRECTORY:**

Use the `context-source/` folder to store AI-related PDRs, context files, and lessons learned. Maintain `extended-knowledge-lessons-learned-building-powershell-asciiam.md` as the active log of project insights, which will be compiled into the v1 knowledge base for future runs.

### **DEV ENVIRONMENT AUTOMATION (`devt`):**

Use the integrated `devt` utility module located at [tools/devt](file:///mnt/g/devspace/projects/web/_repo/staticcanvas/asciiam/tools/devt) to compile tasks, sync checkmarks/notes, generate changelogs, diff branches, and automate commit validation.

## **GIT WORKFLOW:**

## **BRANCHES:**

Create a new branch (e.g., `feat/`, `fix/`, etc.) from `develop` or spin up an agent worktree branch under `agent/`. Use descriptive names like `feat/component/icon-improve-hash`.

### **PULL REQUESTS:**

Create a draft GitHub pull request targeting `develop` for feature work. Include the change, implementation strategy, and validation results.

### **LABELS & ASSIGNMENT:**

Assign pull requests and tasks to the user specified in the git configuration. Add appropriate workflow labels and delete the source branch after merging.

### **BRANCH REMINDERS:**

Run `git pull origin develop` before creating a new branch or worktree directory.

### **OUTSTANDING COMMITS:**

If a feature is complete, commit and push outstanding changes.

### **_DIFFICULTY:_**

🔴 - `very-hard` | 🟠 - `moderate` | 🟡 - `easy` | 🟢 - `very-easy`

### **_SCOPE:_**

- 💡 - `Concepts-skip-from-task-list-unless-asked`
- 🌟 - `feature-appears-only-on-primary-tasks`
- 🦀 - `bug-appears-only-on-primary-bug`
- 🪲 - `bug-fixed-appears-only-on-primary-bugfix`
- 🩹 - `fix-only-appears-on-primary-tasks`

### **_COMPLETE:_**

- ⏳ - `pending/not-started`
- 🌀 - `working-on`
- ✔️ - `partially-complete`
- ❓ - `working-but-with-issues`
- ✅ - `complete`

### **_PRIORITY:_**

- 0️⃣ 1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟 - `priority-of-tasks`

> Tasks should follow this convention:
>
> - `[ ] {{DIFFICULTY}} {{SCOPE}} {{COMPLETE}} {{PRIORITY}} **TASK CATEGORY** - Description`
>   - `[ ] {{DIFFICULTY}} {{SCOPE}} {{COMPLETE}} {{PRIORITY}} **_SUB-TASK CATEGORY_** - Description`
>     `> **_NOTE!_** - Note content`

## **Tasklist**

### Initial migration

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
