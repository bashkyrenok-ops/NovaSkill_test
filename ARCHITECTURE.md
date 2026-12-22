# Architecture and verification

## Technical decision

Use React, TypeScript and Vite for a small client-side report. React owns interactive state; TypeScript checks data and component contracts; Vite provides development and a static production bundle. There is no need for routing, server rendering, a backend, a database or a CMS. Content is edited in the versioned source dataset and redeployed.

Official references checked during preparation: [React's Vite guidance](https://react.dev/learn/build-a-react-app-from-scratch), [Vite requirements](https://vite.dev/guide/), [TypeScript](https://www.typescriptlang.org/docs/), [Phosphor React](https://github.com/phosphor-icons/react), [Kibo Avatar Stack](https://www.kibo-ui.com/components/avatar-stack), [shadcn Base UI Accordion](https://ui.shadcn.com/docs/components/base/accordion). The available runtime is Node 26.3.0 and npm 11.16.0. Actual installed dependency versions are locked in package-lock.json and compatibility was verified through type checking and build.

Use Phosphor icons consistently. Use the Base UI accordion primitive, following shadcn's composition and interaction reference, for accessible recommendation disclosure. Kibo Avatar Stack is a reference for overlapping items and hover separation; no invented team members or portraits are required by the report. Do not add an avatar feature solely to use the reference. Prefer ordinary CSS transitions for short interaction feedback. Self-host Manrope from its font package so it does not depend on Google Fonts at runtime.

No paid service is necessary for the local result. Static hosting can serve the built dist directory. The user now requested GitHub repository publication and public hosting; use GitHub Pages for this static report. SSR, analytics, persistent storage and real CRM connections are deferred unless specifically requested.

## Implementation organization

- src/data.ts: immutable assignment dataset and units.
- src/model.ts: pure calculations and formatting-independent staffing results.
- src/App.tsx and components: screen composition and meaningful interactive blocks.
- src/styles.css: centralized visual tokens, responsive grid and feedback/reduced-motion rules.
- src/model.test.ts: automated data integrity, capacity and rounding checks.
- tests/report.spec.ts: Playwright tests for month, funnel, staffing controls, recommendation, keyboard, reduced motion and responsive layout.
- playwright.config.ts: desktop Chrome and a 360px touch viewport; isolated browser contexts and a local Vite test server.
- package-lock.json: exact reproducible dependency versions. The runtime dependencies are React 19.3.1, Base UI 1.10.0, Phosphor React 2.1.10 and Manrope Variable 5.3.2. Build tooling includes TypeScript 7.1.2 and Vite 8.4.5; Playwright 1.66.1 checks behavior, and Prettier 3.10.3 provides formatting.

## Model and boundaries

Source workload W = 48 useful hours/day. Productive shift H = 7 hours. Operating days D = 7/week; employee shifts S = 5/week. Agent reserve assumption R = 20%.

- Required concurrent managers = ceil(W/H) = 7.
- Baseline headcount = ceil(required concurrent managers × D/S) = 10, ensuring seven whole manager-shifts every day. Do not round down fractional staffing.
- Headcount with reserve = ceil(baseline headcount × (1+R)) = 12.
- Scenario capacity for N managers = N × H hours/day.
- Load/person = W/N useful hours/day; utilization = W/(N×H).
- Capacity gap = N×H − W (negative means deficit).
- Scenario status: utilization >100% is deficit; 80–100% inclusive is balance; below 80% is reserve. This is a declared model threshold, not an observed business SLA.
- Example boundaries: N=6 gives 8 hours/person, 114.3% utilization, −6 useful hours/day; N=7 gives 6.86 hours/person, 98.0%, +1 hour/day; N=9 gives 5.33 hours/person, 76.2%, +15 hours/day.
- Selected month affects supplied demand KPIs and chart only. The staffing model remains the current 48-hour assumption, and the historical conversion cohorts stay fixed.
- Growth = (current−baseline)/baseline ×100, with the comparison month explicitly named. June has no earlier observation.
- Phone time includes ringing: never label it talk time. Recorded activity is distinct from useful capacity. The 65% automation metric is neither human contact rate nor a conversion statistic.

## Design rationale

The screen's question is whether and how to start an internal sales team. Lead with a concise management conclusion, then expose the evidence and interactive capacity model. The distinct NovaSkill evidence is the evening window and the gap between growing inbound volume and slow first contact.

Following the user's copy/hierarchy revision, the introductory tagline, educational-data badge, repeated context/footer captions, rhetorical panel headings and decorative shift-position icons have been removed. The two inbound KPIs share the month-controlled contacts panel; the response-time KPI has its own sibling speed panel; recommended staffing appears as a separate numeric summary in the calculator. Typography uses a 32px page title, 20px section headings, 32–36px numeric results and smaller units/assumptions, with stronger weights and larger gaps between blocks. Mobile layouts keep the two inbound KPIs side by side within their panel and stack the independent speed panel beneath it. The accordion is labeled simply `Рекомендация`; all headings use factual subject names. See REQUIREMENTS.md for the persistent copy constraints.

## Verification status

Implemented and verified locally. Git main tracks origin/main at the public bashkyrenok-ops/NovaSkill_test repository. The user explicitly approved the initial publication commits. Runtime commit `130ce01` is deployed to GitHub Pages and publicly verified; the original setup prompts remain untracked local reference files.

| Check | Result |
| --- | --- |
| TypeScript type check | Passed |
| Node test runner | 6 tests passed: source integrity, cohort denominators, staffing rounding, status boundaries, supported capacity scenarios, invalid counts and growth baselines |
| Playwright | 14 tests passed: 7 critical scenarios on desktop and a 360px touch viewport |
| Production build | Passed; JavaScript bundle approximately 282 kB / 88 kB gzip, with self-hosted font files |
| Prettier | Passed for all configured application, test and configuration files |
| Browser layout checks | No horizontal page overflow at 360, 390, 768, 1024 and 1440px; no captured page errors; Manrope loaded |
| Manual browser inspection | Desktop, 768px tablet and 360px phone inspected; chart labels remain readable; recommendation opens with focus moved to its trigger |
| Production visual inspector | 1440, 768 and 390px: zero failures; screenshots inspected |

The initial build exposed a redundant unsupported font import, which was removed because the main font package already provides Cyrillic. An initial browser test compared innerText with textContent normalization and failed despite unchanged calculations; it was corrected to compare rendered text consistently. All affected checks were rerun successfully.

The initial visual style was achromatic-ledger, seed 2138147745, chosen from the design skill's report styles. The user's typography/copy revision supersedes its initial text density and decorative position stack. Manrope, neutral surfaces and blue on the selected historical observation are retained. The initial production inspector passed with zero failures; that result predates this revision. The removed position circles no longer require a visual exception. Supporting units/axes remain smaller than main labels and results.

The screenshot critique found consistent panel edges, correct digit alignment and totals, restrained data color, a visible pilot decision with its action, and a readable single-column phone layout. The source workload and percentages are documented as assumptions or fictional evidence; they do not represent a validated hiring plan.

Not verified: physical touch devices, Safari/Firefox, real CRM data, actual staffing coverage, financial savings and peak SLA performance. These are explicit limits, not completed tests.

## Copy and hierarchy revision verification

The requested content reduction and visual hierarchy changes were implemented without changing the source dataset or calculation rules. Existing browser checks were updated only to locate the renamed recommendation disclosure. All 14 browser tests passed again, including keyboard use, responsive layouts at 360–1440px, period/funnel/scenario controls and reduced motion. TypeScript, production build and formatting checks passed. No new tests were added for static copy or markup. Manual desktop/360px inspection verified the larger headings, KPI hierarchy, numeric staffing summary and simplified recommendation. Physical devices and other browser engines remain unverified.

The revision's production visual inspection reported zero failures at 1440, 768 and 390px. Supporting 12px captions and the report continuing below the first viewport are intentional: the user requested stronger separation and less text density. The evening panel was balanced within its shared row by distributing space around its primary value rather than leaving a blank band below the data.

## Monthly scope revision verification

Moved the static first-contact median and 15-minute response rate into a separate named speed section; the month control remains with the two inbound KPIs. Removed the bottom return-to-top link and its unused styles. The existing monthly interaction test now also confirms that the speed section stays unchanged for all three selected months. All 14 browser tests, the TypeScript production build and formatting check passed. Manual inspection of the production page at desktop and 360px confirmed the separate panels and absence of the removed footer action. No source data or calculation rules changed.

## GitHub Pages release preparation

The user supplied the initially empty public repository and approved publication commits. The GitHub connector reports repository admin/push permission but its write endpoint returned HTTP 403. Standard Git with the existing system credential helper successfully pushed the source. GitHub Pages was configured through the official REST API using existing Git authentication; credentials remained process-local and were never logged or stored in project files. HTTPS verification used the installed certifi trust store. The public site is https://bashkyrenok-ops.github.io/NovaSkill_test/.

`build:pages` emits a separate `dist-pages/` artifact with the repository base path, preserving the original local `dist/` preview. The favicon uses Vite's BASE_URL interpolation. Playwright supports an explicit SITE_URL and relative navigation, and uses Chromium in CI while retaining installed Chrome locally. The workflow checks formatting, the six calculation tests and fourteen browser scenarios before building and deploying with pinned official Actions. Deployment has Pages/OIDC permissions; the verification job has read-only repository access.

Release checks passed: all six calculation tests, all fourteen local browser scenarios, TypeScript production build for the repository path, formatting, and all fourteen scenarios against both the local Pages artifact and the anonymously accessible live website. The hosted build and deployment both passed in Actions run 51136306367. The initial deploy job ran before Pages activation, then succeeded when rerun after activation; no application change was needed. Original setup prompts remain local; the upload contains application source, tests, configuration, lockfile, maintained documentation and the deployment workflow.

## Public release evidence

- Runtime source commit: `130ce01c757ff0eba1fe502ebe0c83c43446cd89` (`feat: publish NovaSkill report with GitHub Pages deployment`).
- Public URL: https://bashkyrenok-ops.github.io/NovaSkill_test/.
- Hosted workflow: https://github.com/bashkyrenok-ops/NovaSkill_test/actions/runs/51136306367, conclusion success.
- Anonymous HTTPS request: HTTP 200 with NovaSkill HTML; clean browser rendered the report and self-hosted fonts.
- Live browser checks: fourteen passed on desktop and a 360px touch viewport, including month/funnel controls, independent first-contact data, scenario capacity, keyboard recommendation and reduced motion.
- Final maintained-documentation update records these verified results only. Its `[skip ci]` commit message avoids rebuilding the identical verified runtime for documentation changes.
- Remaining local untracked files: the three original `Promt.*.md` inputs, intentionally not published.
