---
id: machine-verifiable-substrate
title: Machine-Verifiable Substrate
summary: "Choose checks for specific mistakes, demonstrate where they run and test the user’s rule separately."
version: 0.4.0
category: structure
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 1
journey_rank: 55
tags:
  - verifiability
  - types
  - schemas
  - agent-friendly
  - build-time
anti_patterns:
  - Accepting agent output without a mechanical check — reviewing generated code line by line instead of letting the compiler reject it.
  - Assuming a language choice automatically enforces the checks you need.
  - Trusting string-typed data across boundaries instead of validating with a schema.
  - Disabling strict modes, suppressing lints, or skipping CI to "move fast."
  - Treating tests as the only verifier when compile-time checks are available.
agent_instructions:
  - Prefer languages and configurations with compile-time type checking over dynamic alternatives.
  - Identify untrusted inputs and important boundaries. Demonstrate how invalid data is rejected before it can do harm.
  - Enable strict modes in compilers and linters; do not disable them to silence errors.
  - Show output for agreed applicable checks. Report failures, skipped checks and what remains unknown.
  - If the project has CI gates (typecheck, lint, test), treat a failing gate as a failing change.
related:
  - agent-substrate
  - checks-tests-and-review
  - choose-a-language-stack
  - extensibility
  - failure-modes
  - maintainability
  - naming-conventions
  - new-project-foundation
  - programming-language-selection
  - refactor-with-duplicates
  - retrofit-drift-detection
  - review-an-agent-workstream
  - security-drift-is-the-real-threat
  - set-up-drift-detection
  - setting-up-git-and-github
  - testing-agent-built-software
  - turn-a-feature-brief-into-checks
  - untrusted-by-default

---

# Machine-Verifiable Substrate

AI agents are generators. They produce code, configurations, and content at scale. The question is not whether they will produce mistakes — they will — but whether those mistakes are caught before they ship.

Compilers, schema validators, linters, formatters and tests each catch particular mistakes. Ask what a failure looks like and whether anyone can ship past it.

**Choose checks for mistakes that matter.** Find where each check runs and whether a failure actually stops the change.

## The verifier hierarchy

Not all verifiers are equal. They differ in when they run and what they catch.

| Level | Verifier                                          | When it runs                           | What it catches                                                           |
| ----- | ------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------- |
| 1     | **Compiler / type checker**                       | Build time, before any execution       | Type mismatches, missing fields, unreachable code, invalid imports        |
| 2     | **Schema validator**                              | Runtime, at I/O boundaries             | Malformed payloads, missing required fields, wrong types in external data |
| 3     | **Linter / formatter**                            | Build time or pre-commit               | Style violations, common bugs, unused variables, complexity thresholds    |
| 4     | **Automated tests** (unit, integration, contract) | Before commit and in CI                | Wrong behaviour in specific cases, broken integrations and API contracts  |
| 5     | **Review**                                        | After the change, before you accept it | Logic errors, design mistakes, "it works but does the wrong thing"        |

These levels describe roles. The order, cost and speed depend on the project. A quick review of a booking limit can catch a mistake that a long test suite misses.

Which tool fills each role depends on your language; the dated [verifiers reference](contextqb://references/tools#verifiers-by-language) lists the current options.

**Tests are often written by the agent too.** That makes them cheap, and it also means a test can encode the agent's misunderstanding: code and test agree with each other and are both wrong. Read the test names as an initial plain-language specification, then ask the agent to show and explain the actual assertions — the comparisons that decide whether a check passes. A reassuring name can conceal a wrong expectation. When you find a bug, ask for a test that reproduces it before the fix, so you see it fail for the relevant reason and then pass. [Testing Agent-Built Software](contextqb://guides/testing-agent-built-software) gives a worked example; [Checks, Tests and Review](contextqb://briefings/checks-tests-and-review) helps you interpret the result.

**Review, for you, is not reading every line.** Level 5 is two things: an independent review (a second agent session, or another person, checking the change against the plan) and your own check of the behaviour: use the feature the way a user would and see whether it does what you asked. The [review prompt](contextqb://prompts/review-an-agent-workstream) is a ready-made instruction for the independent half.

**Before calling the work done**, show results for the agreed applicable checks on the relevant revision. Name anything failed or unrun, explain the consequence and hold affected decisions when required evidence is missing.

## Why this matters for AI-assisted development

An agent can fix a failing check and rerun it within the agreed limits. Retries consume time and may cost money. If the same check keeps failing, inspect the environment and the expectation before spending more. A local warning only stops delivery if the workflow enforces it.

## Worked examples

### TypeScript over JavaScript

```js
// JavaScript — no verifier
function getUser(id) {
  return fetch(`/api/users/${id}`).then((r) => r.json());
}

const user = await getUser(123);
console.log(user.nmae); // unchecked property may read as undefined
```

```ts
// TypeScript — compile-time verifier
interface User {
  id: number;
  name: string;
}

async function getUser(id: number): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  return (await response.json()) as User;
}

const user = await getUser(123);
console.log(user.nmae); // TS2551: Property 'nmae' does not exist. Did you mean 'name'?
```

A type check can flag the typo when it knows the shape of the user. Confirm it runs in the build or CI and that its failure blocks the change.

### Schema validation at boundaries

Even in TypeScript, `response.json()` returns `any` — strict mode does not change that. The type assertion `as User` is a lie — it tells the compiler to trust you, not to verify.

```ts
// Unverified boundary — runtime surprises
const data = (await response.json()) as User; // hope the API is right

// Verified boundary — schema rejects invalid payloads
import { z } from "zod";

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
});

const data = UserSchema.parse(await response.json()); // throws if invalid
```

The schema validator is a Level 2 verifier. It runs at runtime, but it runs at the boundary — before invalid data propagates through your system.

### Strict compiler and linter settings

Default settings let a lot through. The compiler's strict settings — shown below for TypeScript — reject implicit `any`, unused variables and parameters, and other loose code. A linter adds rules the compiler doesn't have, such as risky patterns and overly complex functions; those rules live in the linter's own configuration file.

```json
// tsconfig.json — strict mode
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

Every flag you enable is a verifier you add. The agent's output must satisfy all of them.

## The cost of permissive substrates

An unchecked property can return an unexpected value. A configuration file without a schema can silently accept a misspelled key. Try one safe mistake on a copy, inspect the result and find where it would be stopped. If nothing checks the booking limit, a valid integer like five can still reach storage.

## When permissive substrates are acceptable

Not every context justifies a strict substrate:

- **Exploratory programming notebooks and analysis** — tools such as Jupyter, where you run small blocks of code ("cells") one at a time to explore data and see results immediately. (These are code notebooks, not a note-taking app.) The goal is iteration speed, not production durability.
- **One-off scripts** — if it runs once and is discarded, verification overhead may exceed value.

A one-off script that changes real records still deserves protection. Python hints help a checker only when you run it.

## How to ask an agent to enforce this

> Identify likely mistakes and relevant boundaries. For each, name the check, where it runs and what happens on failure. Run the agreed checks within scope and show output for the current revision. Report failures, skips and risks that need a behavior test or review. Do not weaken checks to obtain a pass.
