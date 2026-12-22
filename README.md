# NovaSkill — sales team decision report

A Russian interactive report for Task 1 of the supplied AI Product Builder assignment. It helps a commercial director evaluate an internal sales pilot, compare lead cohorts and estimate staffing from fixed fictional data.

## Current status

Task 1 is implemented and verified locally. The report includes all three monthly observations, both funnel cohorts, a staffing calculator, keyboard controls and an expandable management recommendation. It uses self-hosted Manrope, neutral surfaces, blue data accents, Phosphor icons and a Base UI accordion. Month controls are grouped with contact/application counts; first-contact speed is shown separately. The copy is concise and factual; section headings, numeric results and supporting assumptions use distinct visual levels.

The website is published at [NovaSkill](https://bashkyrenok-ops.github.io/NovaSkill_test/) and opens without authentication. Source code is in [bashkyrenok-ops/NovaSkill_test](https://github.com/bashkyrenok-ops/NovaSkill_test). GitHub Pages deployment and all 14 browser tests against the live public URL passed. No Google Sheet submission has been created.

## Run and verify

Node.js 22.18 or newer is required for native TypeScript tests; the verified environment is Node 26.3.0 with npm 11.16.0. Local browser tests use an installed Google Chrome through Playwright's `chrome` channel; CI uses Playwright Chromium. They run two projects: desktop and a 360px touch viewport.

Install the exact dependency versions in package-lock.json:

```sh
npm ci
```

Start development:

```sh
npm run dev
```

Open http://127.0.0.1:5173/. Build and serve the production bundle locally:

```sh
npm run build
npm run preview -- --port 4173 --strictPort
```

Open http://127.0.0.1:4173/. These are local addresses, not public submission links. The default `dist/` build is retained for local root-path preview. No environment variables or external API credentials are required.

Verified checks:

```sh
npm run typecheck
npm test
npm run test:e2e
npm run format:check
```

The browser suite starts Vite on port 5173 if it is not already running. A different application occupying that port must be stopped first. Run `npm run format` to format application code, tests and tool configuration. Test outcomes and manual inspection evidence are recorded in [ARCHITECTURE.md](ARCHITECTURE.md).

## Documentation

Read [AGENTS.md](AGENTS.md) for workflow, [REQUIREMENTS.md](REQUIREMENTS.md) for scope and source figures, and [ARCHITECTURE.md](ARCHITECTURE.md) for stack, calculations and verification status. Original `Promt.*.md` files are preserved locally as supplied source instructions and are not part of the public website source upload.

## Delivery boundaries

Use synthetic assignment data only. No account, external integration or backend is needed. Publication to the user-provided GitHub repository and GitHub Pages is now requested. Google Sheet submission remains outside the current task. Commits require explicit approval of the concrete proposed contents.

## Management conclusion

Pilot an internal team with priority coverage from 18:30 to 22:30, keeping contractor overflow for launches. Current assumptions imply 7 managers per shift, 10 baseline employees at 5/2, or 12 with an explicitly assumed 20% reserve. Lead volume nearly doubled while median first contact is 8 hours 40 minutes; a complete switch should follow measured service quality and cost validation. Payroll, contractor cost and margin are missing, so savings and payback are not established.

## Submission status

Task 1's working local page and source are ready for review. The public GitHub Pages URL and source repository are ready to share. An external Google Sheet and recruiter delivery are not completed. The assignment's elapsed-work-time field has not been measured reliably and must not be fabricated. The AI tool used for this implementation is OpenAI Codex. The project makes no external AI API calls.

## GitHub Pages deployment

The deployment workflow is `.github/workflows/deploy.yml`. It verifies formatting, calculation tests and desktop/mobile browser behavior before building and uploading the Pages artifact. Deployment runs on a push to main or manual workflow dispatch. Actions are pinned to reviewed official commit SHAs. Only the deploy job receives Pages write and OIDC permissions. No personal access token or custom secret is required.

The repository has Settings → Pages → Source set to GitHub Actions. The deployment target is the repository's existing `github-pages` environment. Do not change visibility, add a paid plan or alter account-wide permissions.

Build and preview the exact repository path locally:

```sh
npm run build:pages
npm run preview -- --port 4174 --strictPort --base=/NovaSkill_test/ --outDir=dist-pages
```

Open http://127.0.0.1:4174/NovaSkill_test/. The `dist-pages/` artifact uses `/NovaSkill_test/` for scripts, styles, fonts and favicon; it is generated and excluded from Git.

Run the existing browser suite against that local artifact or a published URL by setting SITE_URL:

```sh
SITE_URL=http://127.0.0.1:4174/NovaSkill_test/ npm run test:e2e
```

SITE_URL skips the development-server fixture and must end with a slash. Tests navigate relative to that path so a project subdirectory is preserved. The live public URL was checked without authentication: HTTP 200, rendered report, and all 14 desktop/mobile scenarios passed. The verified runtime source commit is `130ce01`; [the successful deployment run](https://github.com/bashkyrenok-ops/NovaSkill_test/actions/runs/51136306367) records hosted build and deployment evidence. Subsequent documentation-only commits do not change the published application.
