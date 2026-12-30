---
id: repo-readiness
title: Repo Readiness Audit
summary: A quick audit for a newly-prepared repo — does it have the boundaries, naming, and orchestration story it needs before the first feature ships?
version: 0.3.1
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 1
journey_rank: 0
objective: |
  Verify that a fresh or recently-cleaned repository has the structural prerequisites for sustainable AI-assisted development.
scope: |
  The whole repository: package boundaries, naming, documentation, orchestration, agent instructions.
required_sections:
  - Executive summary
  - Verification check
  - Package boundary check
  - Naming check
  - Documentation check
  - Orchestration check
  - Agent instructions check
  - Blocking findings
  - Non-blocking suggestions
evaluation_criteria:
  - The project's verifiers (typecheck, lint, format, tests — whichever exist) have named commands and were run, with exit status reported.
  - Missing protection or orientation is judged by what it could cause, given whether the repo is a local experiment or a continuing or shared project.
  - An existing `context.qb.yaml` validates against the published schema. Where the project uses a drift check, it passes.
  - Each real structural decision a future reader might question is recorded.
  - Each package (in a multi-package repo) or top-level area (in a single app) has a clear, single responsibility that is written down.
  - No dumping-ground files exist at the time of audit.
  - There is an `AGENTS.md` file at the repo root (see the `set-up-agents-md` playbook) that states security boundaries and, where a map exists, points to `context.qb.yaml`.
  - The agent tool's permission settings and a recoverable checkpoint exist.
  - The orchestration layer is documented.
deliverables:
  - A single Markdown document with the required sections.
related:
  - agent-substrate
  - how-to-use-contextqb
  - modularity
  - naming-conventions
  - match-rigor-to-consequences
  - new-project-foundation
  - separation-of-concerns
  - repo-cleanup
tags:
  - readiness
  - audit

---

# Repo Readiness Audit

This is the audit that runs _before_ the first real feature ships in a continuing or shared repo. It is the gate between "we scaffolded a repo" and "we are ready to build." It judges each gap by what it could cause ([Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences)). A local experiment needs a checkpoint and real permission boundaries to begin. It does not need a map, decision record or drift check until it continues.

**Who does what.** You ask your agent to run the audit with the instruction below. The agent runs the commands and checks and writes the report. You read the blocking findings and decide which to fix before feature work — the agent does not decide that the repo is ready.

It checks the footprint the [foundation playbook](contextqb://playbooks/new-project-foundation) sets up. Mechanical checks come first so the agent's judgment goes to the two questions only a reading can answer: are the boundaries right, and is it clear where workflows live?

## Use this as an agent instruction

> You are auditing whether this repository is ready for sustained AI-assisted development. Read the top-level structure, `AGENTS.md`, `context.qb.yaml` if it exists, package or folder READMEs, and any architecture documentation. First state whether this is a local experiment or a continuing or shared project, and why. Judge every gap by the mistake it could cause for that kind of project.
>
> Inspect each command and target before running anything. Run only authorized, suitable checks with safe data. If permission, target or effects are uncertain, mark that check UNKNOWN and name the evidence needed. Start with sections 2, 4 and 5.
>
> Produce a Markdown document with these sections:
>
> 1. **Executive summary.** 3–5 bullets.
> 2. **Verification check.** Name the available type, lint, formatting and test commands. Include schema validation for an existing map and any established drift check. Report the target and exit status of each permitted run. Distinguish missing checks from unrun checks and explain their impact.
> 3. **Package boundary check.** For a multi-package repo, state each package's single responsibility (from its README) and flag any package with no README, an ambiguous responsibility, or overlapping responsibility with another package. For a single app, do the same for its top-level folders, using wherever the project documents them.
> 4. **Naming check.** Scan for `utils.ts`, `helpers.ts`, `misc.ts`, `manager.ts`, `common.ts`, `lib.ts` at unscoped paths, and their equivalents in the project's languages (for example `utils.py` or `helpers.go`). Flag each occurrence.
> 5. **Documentation check.** Confirm that a README at the repo root and `AGENTS.md` exist with meaningful content. For a continuing or shared project, also check for `context.qb.yaml`, a naming conventions document or section, package or folder boundary documentation, and a decision record for each real structural decision a future reader might question. For each missing item, say what mistake its absence could cause.
> 6. **Orchestration check.** Confirm there is a documented answer to "where do workflows live?" for at least one example user flow.
> 7. **Agent instructions check.** Confirm `AGENTS.md` covers naming, boundaries, security boundaries (what the agent must never do without approval) and out-of-scope behaviour, and tells the agent to read `context.qb.yaml` where one exists. Confirm the agent tool's permission settings enforce those security boundaries and that a recoverable checkpoint of the project exists. If settings are unavailable, mark permissions UNKNOWN and request a redacted view of the effective controls or an authorized harmless demonstration. Identify the checkpoint and the work it excludes.
> 8. **Blocking findings.** Gaps that could cause a meaningful mistake in the next feature work, such as missing permission settings, no recoverable checkpoint, or missing orientation that would mislead a continuing project.
> 9. **Non-blocking suggestions.** Improvements that can wait, including infrastructure this project does not need yet.
>
> Be specific. Reference file paths and the exact commands you ran. Do not write code. Do not change files.
