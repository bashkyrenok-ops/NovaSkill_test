# Project working instructions

## Language and reading order

Communicate with the user in Russian. Write maintained Markdown documentation and filenames in English. Preserve source documents and Russian interface copy in their original language.

Always read this file, [README.md](README.md), [REQUIREMENTS.md](REQUIREMENTS.md), then [ARCHITECTURE.md](ARCHITECTURE.md). Read affected code before changing it. The original `Promt.*.md` files are source instructions, not maintained documentation. The user's direct request and subsequent answers take precedence over source assumptions.

## Documentation map

- README.md: current status and verified operating commands.
- REQUIREMENTS.md: source facts, scope, acceptance criteria, assumptions and unresolved questions.
- ARCHITECTURE.md: technical decisions, formulas, data ownership, implementation organization and verification evidence.
- AGENTS.md: development, testing, documentation and Git workflow.

## Development and documentation

Before each change, identify affected behavior, documents and existing tests. Check requirements against implementation. Reuse existing components, functions and tokens. Keep display, source data and calculations separate. Split code by responsibility without arbitrary line limits or speculative abstractions. Keep shared visual tokens centralized. Add dependencies only for a concrete need that the existing stack cannot reasonably meet; record significant decisions in ARCHITECTURE.md.

Maintain keyboard access, visible focus, understandable control states, mobile layout and reduced-motion behavior. Use fixed source data honestly: do not suggest live CRM integration or verified financial returns. Avoid unnecessary assets and dependencies. Keep secrets out of the repository.

Update affected Markdown documentation in the same task whenever behavior, architecture, dependencies, tests, commands, deployment or operating assumptions change. Preserve meaningful decision rationale. Prefer updating existing files; add a document only for a distinct topic and add it to this map. Do not duplicate rules. Check documentation accuracy, consistency, links, unresolved questions and command status before completing every task.

## Testing policy

Add necessary automated tests alongside functionality in the same task. Configure tools when the first code needing automated checks appears. Prioritize material calculations, critical interactions, validation, data handling, significant errors and permissions if introduced. Do not impose a coverage percentage or test trivial markup and implementation details.

When agreed behavior changes, update related tests and cover new conditions. When behavior is preserved, existing behavior tests must keep passing; do not rewrite expectations merely to fit changed code. Diagnose failures before changing tests. Never disable tests, weaken assertions or remove checks to obtain a pass.

Add a useful regression test for reproducible bugs; when practical, demonstrate failure before the fix and success afterward. If automation is inappropriate, perform and report a suitable manual check. Fix task-related failures autonomously, rerun affected checks and examine dependent scenarios. Report unrelated defects without undertaking broad unrelated changes. If blocked, explain the failure, established cause, attempts and missing input or resource.

Run focused checks during work. Broaden checks for shared components, dependencies, configuration and module interactions. Before completing a task, run applicable checks. Before release, run all configured automated checks and critical end-to-end flows. A build does not replace behavior tests, and automated checks do not replace browser and responsive visual inspection.

Use isolated synthetic test data; never mutate production data. Update test documentation in the same task. Put commands in README.md only after configuring and successfully verifying them. Report tests added or changed, exact check outcomes, and anything unverified with the reason. Test file existence is not evidence of a test pass.

Project priorities are staffing rounding and capacity boundaries, month-dependent KPIs and chart selection, both funnel cohorts, scenario controls and statuses, recommendation disclosure with keyboard access, and responsive rendering at approximately 360px. These are planned until recorded as verified in ARCHITECTURE.md.

## Git workflow

Use a local repository only. Do not create a remote or push without a separate user instruction. Never invent identity values or change global Git settings. Do not rewrite history, discard others' changes or perform destructive operations without explicit authorization.

Every commit requires explicit user confirmation. After initial documentation and Git setup, inspect the changes, describe the proposed first commit in Russian and ask whether to create it. Wait for consent before committing; unanswered questions and changed topics are not consent. This restriction applies to committing, not to the already requested implementation work.

After each substantial, logically complete change (functionality, significant fix, refactor, architecture, configuration, dependencies or substantive documentation), run applicable checks, update documentation, inspect file contents and change scope, report the result in Russian, and ask whether to commit. Do not ask after every file edit or intermediate step. Include related code and documentation together. Clearly identify deferred or unrelated changes; never silently include them. Approval covers only the proposed scope; ask again if it materially changes. If consent is absent, leave changes in the working directory. After an approved commit, report its short hash, message and remaining uncommitted changes.
