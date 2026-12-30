---
id: documentation-as-architecture
title: Documentation as Architecture
summary: "Record intent, ownership and exceptions that a new contributor could miss when reading the code. Add documents as the need arises."
version: 0.4.0
category: documentation
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 1
journey_rank: 0
tags:
  - documentation
  - adrs
  - agents
anti_patterns:
  - "We do not have time to write docs right now."
  - "The code is the documentation."
  - A README that names the project and nothing else.
  - Architectural decisions discussed in Slack, Discord, or chat — and never written down.
  - A single sprawling "docs.md" that grows by accretion and is read by no one.
  - Documentation that describes what the code obviously does, but never why.
  - Updates that ship without touching the docs they invalidated.
agent_instructions:
  - Before doing non-trivial work, read AGENTS.md, the relevant ADRs, and any architecture overviews for the area you are touching.
  - When you make a decision that future readers might question, propose an ADR rather than leaving the decision implicit in code.
  - When you change behaviour described in documentation, update the documentation in the same change.
  - If a section of documentation is contradicted by the current code, flag it. Do not silently make the code match the docs or vice versa — surface the drift.
related:
  - agents-md-vs-readme
  - append-dont-overwrite
  - architectural-hardening-loop
  - audit-a-workstream-record
  - context-quarterback-the-onboarding-map
  - detect-security-drift
  - documentation-file-naming
  - documentation-for-agent-alignment
  - documenting-for-your-agent
  - feature-build-loop
  - maintainability
  - match-rigor-to-consequences
  - naming-conventions
  - operations-baseline
  - product-engineering-alignment
  - retrofit-drift-detection
  - run-an-agent-workstream
  - secrets-have-provenance
  - security-drift-is-the-real-threat
  - security-regression
  - separation-of-concerns
  - set-up-a-documentation-system
  - set-up-agents-md
  - set-up-drift-detection
  - setting-up-git-and-github
  - the-mental-model-of-your-app
  - the-plan-is-the-contract
  - understanding-the-context-window
  - what-an-application-is
  - work-with-agents-through-documentation
  - write-a-context-qb
  - write-an-adr

---

# Documentation as Architecture

An agent can search the repository, run permitted checks and recover [saved notes](contextqb://references/setup#agent-memory). Imagine it finds two booking services. Both work. Only one accepts new features because the team promised to keep the older version stable for a partner. Where would a new contributor find that promise?

Record the decision, its owner and the reason for the exception where the next person or agent will look.

## The rule

**Treat documentation as part of the system, not as a description of it.**

You don't have to write it all by hand. The agent drafts and maintains the documentation surfaces as it works; you approve what becomes canon — the decisions, the boundaries and the rules — and you check that what is written is true.

Choose among these four records according to the [consequences of a mistake](contextqb://principles/match-rigor-to-consequences). A local trial may need only a short description, rules and security boundaries. On a continuing project, add a map when navigation becomes difficult, a decision record for a choice someone might reverse and an overview for relationships that are hard to see. Use existing records where they do the job.

### 1. `AGENTS.md` — the project-level operating instructions

A single file at the repo root that an agent is expected to read first. It tells the agent:

- What the project is.
- The package boundaries and their responsibilities.
- The naming conventions.
- Where state lives, where orchestration lives.
- What the agent must not do.
- Where to look next (ADRs, architecture overviews, principles).

`AGENTS.md` is an open convention, stewarded as a shared standard rather than by one vendor, and most agentic coding tools read it — which ones, and which tool-specific files they read alongside it, is in the dated [instruction files reference](contextqb://references/setup#agents-md-support). Even tools that do not auto-load it benefit when a user says "read AGENTS.md first."

Check whether the agent actually used the instruction. Ask it to identify a local rule, show where it came from and apply it to a proposed change.

See the [`set-up-agents-md`](contextqb://playbooks/set-up-agents-md) playbook.

### 2. `context.qb.yaml` — the boot manifest

A small, structured YAML file at the repo root that maps the project for the agent: what it is, what's in it, how it deploys, what decisions are in play, what's in flight. Where `AGENTS.md` carries the rules, the manifest carries the map — point the agent to it and ask it to open the relevant decision. See [`context-quarterback-the-onboarding-map`](contextqb://principles/context-quarterback-the-onboarding-map) and the [`write-a-context-qb`](contextqb://playbooks/write-a-context-qb) playbook.

### 3. Architectural Decision Records (ADRs) — the why

An ADR is a short, dated record of a structural decision: the context, the choice, and the consequences. ADRs are not for everything. They are for the decisions a future reader (human or agent) might reasonably question — and which would otherwise be invisible.

Why ADRs matter for agents specifically:

- An agent reading code cannot distinguish "we chose this on purpose" from "we did this because the AI suggested it first." ADRs make intent explicit.
- An agent proposing a refactor will undo prior decisions unless those decisions are visible. ADRs prevent the refactor from being a regression.
- An agent encountering an ambiguity can ask "is there an ADR about this?" and either find an answer or know to ask.

See the [`write-an-adr`](contextqb://playbooks/write-an-adr) playbook.

### 4. Architecture overviews — the what

Distinct from ADRs, architecture overviews describe the _current_ shape of the system: package boundaries, data flow, the runtime surface. They answer "what does this look like today?" rather than "why did we decide it this way?"

These are typically short — one page per area — and live alongside ADRs. The ADRs are the historical record; the overviews are the snapshot.

These four are the project's foundation surfaces. Process records for work in motion, such as scopes, handoffs, and, when an objective spans passes or sessions, a workstream record, are built on top of them. A workstream record carries a continuing objective, approved scopes, evidence, decisions, and next action, while pointing back to the relevant ADRs and current architecture. It extends the documentation system for work in motion; it does not replace or add a competing architectural canon. See [Work With Agents Through Documentation](contextqb://guides/work-with-agents-through-documentation) for the operator-facing habit.

## Why this matters more in agentic dev

A future session may recover the names of both services but miss the promise. Ask it which one it would change and why. If it finds the restriction and can show how the current code honors it, the record has served its purpose. If it picks the frozen service, fix the misleading pointer or missing decision and try again.

## Anti-patterns in detail

- **"We do not have time to write docs right now."** True. You also do not have time to keep re-explaining the architecture to the agent. Pick one.
- **"The code is the documentation."** The code shows _what_. Documentation shows _why_. Agents need both.
- **Decisions left in chat.** A later contributor may have no access to the conversation.
- **Docs that paraphrase the code.** "`fetchUserProfile` fetches the user profile." Worse than nothing — it crowds out the docs that would be useful.
- **Docs that go stale.** Documentation only works if it is updated. Treat docs touches as part of every meaningful change.

## How to ask an agent to enforce this

> Audit this repository's documentation surface. First say whether it is a local experiment or a continuing or shared project, and why. Then check:
>
> 1. The project description, rules and security boundaries, in `AGENTS.md` or the project's required location.
> 2. `context.qb.yaml` at the repo root, if sessions or contributors would otherwise guess about what exists.
> 3. An ADR directory with an index, holding the real structural decisions a future reader might question.
> 4. Per-area architecture overviews, once an area is large enough that an agent would misread it.
>
> For each surface that exists, evaluate whether the content is specific to this project or generic. Flag generic content. Flag any place where current code contradicts documentation. For a missing surface, say what mistake its absence could cause. Propose a prioritised list of documentation work, smallest viable items first.

To check the result from the agent's side, run the fresh-session test in [Documenting for Your Agent](contextqb://guides/documenting-for-your-agent).

## Companion principles

This principle establishes that documentation is load-bearing. Two companion principles handle the related questions:

- [`documentation-for-agent-alignment`](contextqb://principles/documentation-for-agent-alignment) answers _who the documentation is for_ — your current agent and current self, not a future team.
- [`documentation-file-naming`](contextqb://principles/documentation-file-naming) answers _what to call the files_ — describing responsibility rather than category, with a small list of conventional exceptions.
