---
id: context-quarterback-the-onboarding-map
title: The Context Quarterback — When a Project Needs a Map
summary: "Use a small project map when ownership or decisions are hard to find. Test it against the current source and measure whether it helps."
version: 0.3.0
category: documentation
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 1
journey_rank: 20
tags:
  - context
  - onboarding
  - tokens
  - context-qb
anti_patterns:
  - Repeatedly sending contributors to the wrong service because a key decision is hard to find.
  - A README.md that tries to be both the human introduction and the agent's boot manifest. They have different jobs.
  - Letting a growing map live inside AGENTS.md. A very small project can start with a short map section there; once the map outgrows a screen or changes on a different rhythm from the rules, move it into context.qb.yaml so rules and map each stay readable.
  - A map document that lives in many places (some in README, some in CONTRIBUTING, some in /docs) with no single entry point.
  - An auto-generated map that drifts silently from the source of truth. Stale maps are worse than no map — the agent's mental model is actively wrong.
  - Inlining content the map should reference. The map is an index, not an encyclopedia.
  - Putting secrets, PII, or internal-only endpoints in the file. Treat it as a public artifact even when the repo is private.
agent_instructions:
  - Follow the project’s startup rules. If a map exists, use it to find relevant owners and decisions.
  - Check the relevant entry against current source and approved decisions. Report conflicts before acting on a disputed assumption.
  - When you change the shape of the repo (add a workspace package, attach a new hostname, record a new ADR, mark a feature in flight), update `context.qb.yaml` in the same change.
  - Reference deeper docs by their URI when the agent needs them; do not inline their content into `context.qb.yaml`.
  - Never write secrets or credentials into `context.qb.yaml`. The file is public-equivalent.
related:
  - agents-md-vs-readme
  - context-qb-yaml-vs-rag
  - documentation-as-architecture
  - documentation-for-agent-alignment
  - documenting-for-your-agent
  - how-to-use-contextqb
  - naming-conventions
  - run-an-agent-workstream
  - separation-of-concerns
  - set-up-a-documentation-system
  - set-up-drift-detection
  - the-mental-model-of-your-app
  - understanding-the-context-window
  - work-with-agents-through-documentation
  - write-a-context-qb

---

# The Context Quarterback — When a Project Needs a Map

A football quarterback reads the field, calls the play, and directs the offense. They do not run every route themselves; they have a play-sheet that captures what the team practiced and what it expects to see on this drive.

When you build with an AI agent, you are the quarterback. The agent runs the routes — it writes the code, scans the files, drafts the language. The methodology is what you study before the snap. The play-sheet is the file you carry onto the field: `context.qb.yaml`.

`context.qb.yaml` is not the quarterback. It is the quarterback's main tool. It is the backbone of the ContextQB method — a small, structured, hand-curated file that gives you and the agent a stable, shared picture of the project at the start of every play.

## The principle

**For continuing projects where navigation matters, start with a compact `context.qb.yaml` at the root.** A short pointer in existing instructions can suffice for a tiny trial. A useful map answers these questions.

- What this repo is (one paragraph)
- What's in it (the workspace tree with 1-line purposes)
- How it deploys (hostname → backend mapping)
- What decisions have been made (ADR index)
- What's happening right now (in-flight work)
- Where to go for more (entry-point links)

Direct the agent to the map through project instructions or your request. Ask it to follow one entry to the source. If the map and implementation disagree, establish which decision applies before changing that part.

## Why this matters

Two services may both handle bookings. A short map can identify the one open to changes and point to the decision freezing the other. If search alone finds both the owner and the decision reliably, an extra file may cost more to maintain than it saves.

An independent evaluation of `AGENTS.md` files ([arXiv:2601.20404, version 2](https://arxiv.org/html/2601.20404v2)) ran one coding agent (GPT-5.2-Codex) on 124 pull requests across ten repositories, with and without the file. With it, the paper reports:

- **28.64% lower median wall-clock time**
- **16.58% lower median output tokens**

That study measured `AGENTS.md`, one agent and those repositories — not `context.qb.yaml`, and not how people learning to build fare. `AGENTS.md` covers rules and commands; `context.qb` extends the same idea to navigation. The direction is plausible; whether a manifest saves anything in your project, and how much, is an open question. ContextQB's own efficiency experiment is designed but has not been run.

A [different study of repository instructions](https://arxiv.org/abs/2602.11988) found no general improvement in task success and over 20% higher average inference cost in its settings. The studies ask different questions. Neither tests this map format.

Try the same owner lookup with and without the map in fresh sessions with equivalent access. Compare correct answers, misplaced edits, corrections and elapsed time. Include failed attempts and upkeep in any cost comparison. One successful lookup demonstrates a route, not a general saving.

## Three records with different jobs

| File                                     | Job                                                                 | Format   |
| ---------------------------------------- | ------------------------------------------------------------------- | -------- |
| `AGENTS.md`                              | Rules, commands, boundaries — _how the agent should behave_         | Markdown |
| `context.qb.yaml`                        | Map, index, status — _what exists, where to look, what's in flight_ | YAML 1.2 |
| `docs/status/*.md` or workstream records | Per-feature or per-objective work-in-progress state                 | Markdown |

Keep instructions and project facts distinguishable. Split out a map when maintaining them together makes the rules hard to find.

The third row is whatever your project uses for in-flight state: a status document, an owning scope, or, with the [agent workstream](contextqb://playbooks/run-an-agent-workstream) method, a workstream record such as `docs/workstreams/<objective>.md`. Point the boot manifest's `status:` entries at it. That record can link the detailed scope, review, audit, handoff, or specialized feature record rather than copying their contents. A one-pass task does not need a workstream.

## What the file is not

- **Not the quarterback.** You are. The file is what the quarterback uses to keep the team aligned. Confusing the play-sheet with the play-caller is what produces stale maps and confidently wrong agents.
- **Not the documentation itself.** It is the index. Real prose lives in `docs/`, ADRs, READMEs.
- **Not a code map.** Code-relationship questions ("what calls this function?") belong to the code search and repository-map features agent tools provide — see [how agentic tools search a codebase](contextqb://references/tools#codebase-retrieval). `context.qb.yaml` works at the workspace-and-decisions level.
- **Not for humans first.** It is for agents. Humans will read it too — that's fine — but the optimisation is for token-efficient agent consumption, not pretty prose.
- **Keep secrets out.** Anyone or any connected tool that can read the map may see its contents.

## How to write one

See the [`write-a-context-qb`](contextqb://playbooks/write-a-context-qb) playbook for the step-by-step. The short version: have your agent draft the structural sections (`tree`, `routes`, `decisions`, `stack`) from the repository against the [published specification](https://github.com/ContextQB/contextqb/blob/main/format/SPEC.md); write or carefully check the meaning-carrying parts yourself — `project.summary`, each `purpose` and `status`; keep it under ~2,000 tokens; validate it against the [published JSON Schema](https://github.com/ContextQB/contextqb/blob/main/format/schema.json); and update it whenever the shape of the repo changes.

## How to instruct an agent to enforce this

> Follow this project’s startup rules. Use the map to locate the relevant owner and decision, then check the actual files. Show evidence and flag discrepancies. Keep the map current when an authorized change affects an entry.

## Technical reference

For format implementors, tool authors, and developers who need the technical details:

- **Format Explainer** — technical overview of the wire format, sections, versioning, and validation; and **Authoring Guide** — a compressed checklist for writing a `context.qb.yaml`. Both are technical companions kept in the ContextQB repository (`packages/qb/docs/`) and are not yet published on this site.
- **[SPEC.md](https://github.com/ContextQB/contextqb/blob/main/format/SPEC.md)** — the authoritative format specification, published in the public repository.
