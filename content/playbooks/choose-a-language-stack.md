---
id: choose-a-language-stack
title: Choose a Language Stack for Agent-Assisted Development
summary: "Compare candidate stacks on a disposable task, including what they catch, where they run and what they cost to maintain."
version: 0.3.0
problem: |
  A language label can hide missing checks, poor deployment fit or expensive maintenance.
when_to_use: |
  At project start, before any feature code. Also when adding a new surface (a worker, a script runner, a new service) to an existing repository.
expected_outputs:
  - A one-page stack decision listing each surface and its language with reasoning.
  - A verifier inventory per surface (compile-time, runtime schema, lint, format).
  - A list of explicitly considered alternatives and why they were rejected.
audience:
  - novice-builder
  - founder
  - agent
journey_stage: 1
journey_rank: 0
related_principles:
  - machine-verifiable-substrate
  - programming-language-selection
tags:
  - foundation
  - language
  - setup
related:
  - agent-substrate
  - new-project-foundation
---

# Choose a Language Stack for Agent-Assisted Development

Choose a setup you can deploy, check and maintain. A compiler can catch a text value where a number belongs and still accept a booking for five when the limit is four.

This playbook walks through the decision before any feature code is written.

**Who does what.** The agent proposes a comparison. You choose a stack and decide which trials to authorize. Ask for the results before relying on a check.

**Compare the same small task.** Ask what each candidate catches, what slips through, who will maintain it and whether it runs on your target.

## The planning prompt

Paste this into your agent at project start:

> I am starting a new project. Before writing any code, I need to decide which programming languages to use for each surface.
>
> Do not write code yet. Produce a stack decision document with these sections:
>
> 1. **Surfaces** — list every distinct surface this project will have (e.g., web frontend, API server, background jobs, CLI, scripts, mobile app). For each, describe its purpose in one sentence.
> 2. **Language selection** — for each surface, propose a language. Answer the five substrate questions explicitly:
>    - Does the compiler reject before you ship?
>    - Can the agent trace types end-to-end?
>    - Is the language server first-class?
>    - Is there a single canonical formatter?
>    - Do you, the agent, write and fix this language reliably? Say how confident you are and why.
> 3. **Verifier inventory** — for each surface, list the verifiers that will gate the agent's output:
>    - Compile-time (compiler, type checker)
>    - Runtime schema (validation library for I/O boundaries)
>    - Lint (linter and configuration)
>    - Format (formatter)
> 4. **Alternatives considered** — for each surface, name at least one alternative language you did not choose, and explain why.
> 5. **Exceptions** — identify any missing protection, its consequence and what controls that risk instead.
>
> Include deployment fit and ongoing maintenance in the comparison. Propose a disposable trial for each candidate with a wrong type, malformed input and a valid number outside the booking limit. Predict what catches each and where failure blocks delivery. No code yet.

## What to do with the output

### 1. Read before approving

Ask for a plain-language account of tradeoffs, including the cost of keeping the checks working on the target platform.

### 2. Verify the verifier inventory

For each surface, confirm:

- The type checker is real and will be enforced in CI.
- Untrusted inputs have a named validation step and a check that malformed input is rejected.
- The linter configuration is strict, not default.
- The formatter is canonical and will be enforced.

If any of these are vague ("we'll add linting later"), make them concrete now. The current tools for each role, by language, are listed in the dated [verifiers reference](contextqb://references/tools#verifiers-by-language).

### 3. Check the alternatives

If the agent did not consider obvious alternatives (TypeScript vs JavaScript, typed Python vs untyped), ask why. The goal is not to use every language — it is to make the choice deliberately.

### 4. Save the document

Save the output as `docs/architecture/stack.md`. This becomes the contract. Future changes to the stack require updating the document and justifying the deviation.

### 5. Approve in writing

Reply with "Stack approved — implement as written" before any feature work begins.

### 6. Check that the verifiers really run

A verifier that exists only in a document checks nothing. In the same pass that sets up the project, ask the agent to:

> In an approved disposable copy with fictional data, run a clean baseline. Try passing text to a numeric function, then sending a malformed request at the boundary. Show which command rejects each, what stops delivery and any gap. Finally request five places when only one through four are allowed. Does a behavior check catch that? Remove the trial mistakes and repeat the checks.

Compare actual output with the proposal. Resolve important gaps before relying on the setup.

## Why this matters for AI-assisted teams

A language can support checks that your build skips. One small trial exposes that gap and helps you decide what to automate. Inspect the actual release configuration before assuming a local failure blocks delivery.

## Example output

Here is a condensed, illustrative example for a fictional SaaS project. The tool names are one current set of choices for a TypeScript project, shown so the example is concrete — not recommendations. Your agent should pick from the current options for your languages.

```markdown
# Stack Decision — Acme SaaS

## Surfaces

1. **Web frontend** — React app for end users.
2. **API server** — REST API serving the frontend.
3. **Background jobs** — async task processing (email, billing).
4. **CLI** — internal tooling for ops.

## Language selection

| Surface         | Language   | Compiler? | E2E types? | LSP?           | Formatter?     |
| --------------- | ---------- | --------- | ---------- | -------------- | -------------- |
| Web frontend    | TypeScript | Yes       | Yes        | Yes (tsserver) | Yes (Prettier) |
| API server      | TypeScript | Yes       | Yes        | Yes (tsserver) | Yes (Prettier) |
| Background jobs | TypeScript | Yes       | Yes        | Yes (tsserver) | Yes (Prettier) |
| CLI             | TypeScript | Yes       | Yes        | Yes (tsserver) | Yes (Prettier) |

## Verifier inventory

| Surface         | Type checker | Schema | Linter | Formatter |
| --------------- | ------------ | ------ | ------ | --------- |
| Web frontend    | tsc strict   | Zod    | ESLint | Prettier  |
| API server      | tsc strict   | Zod    | ESLint | Prettier  |
| Background jobs | tsc strict   | Zod    | ESLint | Prettier  |
| CLI             | tsc strict   | Zod    | ESLint | Prettier  |

## Alternatives considered

- **Checked JavaScript** — viable with type information. This team already maintains strict TypeScript on its deployment platform, so a second setup would add upkeep.
- **Go** — considered for API server. Chose TypeScript for stack consistency.
- **Python** — considered for background jobs. Chose TypeScript for stack consistency.

## Trial results (illustrative)

The required type check stopped a text argument. The input validator rejected a missing count. Five passed both checks until we added a test for the booking limit.

## Exceptions

None. All surfaces use strict TypeScript.
```

## Related resources

- [`machine-verifiable-substrate`](contextqb://principles/machine-verifiable-substrate) — the parent principle on verification.
- [`programming-language-selection`](contextqb://principles/programming-language-selection) — detailed guidance on language choice.
- [`new-project-foundation`](contextqb://playbooks/new-project-foundation) — the broader playbook for preparing a new repo.
