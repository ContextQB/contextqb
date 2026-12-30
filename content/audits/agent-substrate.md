---
id: agent-substrate
title: Agent Substrate Audit
summary: "Grade the coverage of automated checks. Show which checks ran and what still needs a behavior test."
version: 0.3.0
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 2
journey_rank: 0
objective: |
  Assess which mistakes the configured tools can detect and where enforcement is demonstrated.
scope: |
  All surfaces in the repository: frontend, backend, jobs, scripts, infrastructure-as-code. Focus on language selection, type coverage, schema validation at boundaries, linter strictness, and CI enforcement.
required_sections:
  - Executive summary
  - Surface inventory
  - Verifier coverage matrix
  - Gap analysis
  - Blocking findings
  - Non-blocking suggestions
evaluation_criteria:
  - Identify applicable checks and equivalent safeguards for each surface.
  - Distinguish configured checks from evidence of enforcement.
  - Report gaps at input boundaries and risks that require separate behavior tests.

deliverables:
  - A single Markdown document with all required sections.
  - A verifier coverage matrix showing each surface and its verifier status.
  - A prioritised list of gaps to close.
related:
  - choose-a-language-stack
  - machine-verifiable-substrate
  - programming-language-selection
  - repo-readiness
tags:
  - audit
  - verifiability
  - language

---

# Agent Substrate Audit

This audit evaluates whether an existing repository provides the mechanical verification needed for sustainable AI-assisted development. It is the retrospective counterpart to the [`choose-a-language-stack`](contextqb://playbooks/choose-a-language-stack) playbook — run it on codebases that already exist to identify gaps.

"Existing" includes a new project once its first feature is in. The usual order is: set up the repository (the _Prepare a New Repo for AI-Assisted Development_ playbook), check it with [`repo-readiness`](contextqb://audits/repo-readiness), build the first feature, then run this audit.

**Who does what.** The agent runs the audit and writes the report. You read the score and the blocking findings, and decide which gaps to fix first.

## Use this as an agent instruction

> Audit the repository's checks. Grade coverage separately from behavior. An A tells you which checks are enforced. Report evidence of promised behavior separately. For example, a booking for five is a valid integer but breaks a limit of four. Report whether a test actually rejects five and accepts four.
>
> Read the repository structure, the type-checker, linter and formatter configuration files for each language in the repository (find them; they differ by language and tool version), the CI workflows, and sample source files. Inspect recent CI results or run permitted checks. If you only see configuration, mark enforcement Unknown. Then produce a Markdown document with these sections:
>
> ### 1. Executive summary
>
> 3–5 bullets summarising the overall state: which surfaces are well-verified, which are gaps, and the single most important improvement.
>
> Grade coverage only. A means all applicable checks cover the assessed surfaces and recent runs demonstrate enforcement. B means limited gaps on one or two surfaces. C means core checks run with gaps elsewhere. D means important surfaces lack checks or enforcement. F means no mechanical checks. Where missing results could affect the grade, report unconfirmed instead. List revision, actual runs, omissions and behavior evidence separately.
>
> ### 2. Surface inventory
>
> List every surface in the repository:
>
> | Surface              | Path(s)     | Language   | Purpose               |
> | -------------------- | ----------- | ---------- | --------------------- |
> | (e.g., Web frontend) | `apps/web/` | TypeScript | User-facing React app |
>
> ### 3. Verifier coverage matrix
>
> For each surface, assess the verifier stack:
>
> | Surface      | Type checker | Strict mode? | Schema at boundaries? | Linter | Formatter | CI enforced? |
> | ------------ | ------------ | ------------ | --------------------- | ------ | --------- | ------------ |
> | Web frontend | tsc          | Yes          | Yes (Zod)             | ESLint | Prettier  | Yes          |
>
> (The row above is an illustrative TypeScript example; use the tools this repository actually has.)
>
> Use these values:
>
> - **Yes** — cite a recent result, revision and evidence that failure stops the change. Configuration alone leaves enforcement unconfirmed.
> - **Unknown** — evidence is missing. Say what would settle it and withhold a definitive grade where it matters.
> - **N/A** — explain why this check does not apply.
> - **Partial** — verifier exists but is not strict or not enforced in CI.
> - **No** — verifier is absent.
>
> ### 4. Gap analysis
>
> For each gap (each No, Partial or Unknown), explain:
>
> 1. What the gap is.
> 2. What errors could slip through because of it.
> 3. The recommended fix.
>
> Prioritise by impact: gaps in production code before gaps in scripts; gaps in CI enforcement before gaps in local tooling.
>
> ### 5. Blocking findings
>
> Identify failures or missing evidence that should hold the affected work. Show the consequence and the check that would clear it. Consider missing boundary checks, absent type checks and unenforced CI in light of actual risks and equivalent safeguards.
>
> ### 6. Non-blocking suggestions
>
> Improvements that are valuable but not urgent:
>
> - Increasing strictness of existing linter rules.
> - Adding schema validation to internal boundaries (not just external I/O).
> - Migrating permissive-language scripts to typed alternatives.
>
> Be specific. Reference file paths and configuration keys. Do not write code unless proposing a fix.

## Scoring guide

The grading scale appears in the prompt above. An A can coexist with a broken booking rule. Check the behavior evidence before making a release decision.

## What to do with the output

1. **Triage blocking findings.** Address the gaps with the greatest consequences first.

2. **Create tickets for gaps.** Each gap in the matrix is a concrete task. Prioritise by impact.

3. **Re-audit after fixes.** Run this audit again after addressing blocking findings to confirm the score improved.

## Related resources

- [`machine-verifiable-substrate`](contextqb://principles/machine-verifiable-substrate) — the principle this audit operationalises.
- [`programming-language-selection`](contextqb://principles/programming-language-selection) — guidance on choosing languages.
- [`repo-readiness`](contextqb://audits/repo-readiness) — the broader audit for new repositories.
- The current type checkers, linters and formatters for each language are in the dated [verifiers reference](contextqb://references/tools#verifiers-by-language).
