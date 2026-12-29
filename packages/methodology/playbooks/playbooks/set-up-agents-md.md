---
id: set-up-agents-md
title: Set Up AGENTS.md for Your Project
summary: "Write project-specific operating rules and test which ones an agent applies in the working directory."
version: 0.4.1
problem: |
  A new session can miss a project rule or boundary that the code does not show. Record those rules where the agent’s tool will load them, then check that the agent applies them.
when_to_use: |
  At the very start of a new project, immediately after the repository is initialized. Also: when you take over an existing project that does not have one.
expected_outputs:
  - A single AGENTS.md file at the repo root.
  - Sections covering project, security boundaries, package boundaries, naming, state, orchestration, output expectations and out-of-scope behaviour, with a pointer to `context.qb.yaml` if the project has one.
  - References to ADRs, architecture overviews, and the relevant ContextQB principles.
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 1
journey_rank: 20
related_principles:
  - documentation-as-architecture
  - match-rigor-to-consequences
  - naming-conventions
  - separation-of-concerns
tags:
  - agents
  - documentation
  - prompts
related:
  - agents-md-vs-readme
  - build-mcp-for-project-context
  - choosing-your-ide-and-llm
  - documenting-for-your-agent
  - new-project-foundation
  - run-a-multi-agent-workflow
  - set-security-guardrails-for-your-agent
  - set-up-a-documentation-system
  - set-up-drift-detection
  - the-mental-model-of-your-app
  - understanding-the-context-window
  - write-a-context-qb
---

# Set Up AGENTS.md for Your Project

Use `AGENTS.md` to record the commands, limits and decisions a contributor needs here.

## Why AGENTS.md specifically

Many agentic coding tools read `AGENTS.md`. It is an open format, now stewarded by the Agentic AI Foundation under the Linux Foundation. Support is not uniform: some tools load it automatically at the start of every session, some read it only when there is no tool-specific instruction file (such as a `CLAUDE.md`), some need a setting to point at it, and some check their own files first. The [instruction-files reference](contextqb://references/setup#agents-md-support) records, with dates, which tools read which files and in what order. Check the tool you actually use.

A short file can give collaborators a stable pointer. Check that it actually guides work before adding more.

## What goes in it

The shortest useful AGENTS.md has seven sections. Use this as your template:

```markdown
# AGENTS.md

This file is the canonical operating instructions for AI agents working in this repository. Read it before doing non-trivial work. If `context.qb.yaml` exists at the repository root, read it for what exists and where.

## 1. Project

<One paragraph: what this product is, who uses it, what surfaces it has.>

## 2. Security boundaries for this agent

<What the agent must never do without your approval — read secrets, delete, deploy, change git history — and the list of public surfaces and outside services. Paste and adapt the block from the set-security-guardrails-for-your-agent playbook; your agent tool's permission settings enforce it.>

## 3. Package boundaries

<List every top-level package or directory and state its single responsibility in one sentence. State the allowed dependency directions explicitly. For a single app these are folders, not packages.>

## 4. Naming

<File naming convention. Function naming convention. Anti-patterns (in a TypeScript project, for example, "no utils.ts"). Reference the ContextQB naming-conventions principle.>

## 5. State and orchestration

<Where state lives. Who owns it. Where workflows are coordinated. Server vs. client state distinction if relevant.>

## 6. Output expectations

<When to produce a plan first, a document or code directly. Decide by consequences, not file count. Start from this rule and add your project's specific triggers:>

For an authorized, easy-to-reverse change, use the request as the brief when it states the outcome and boundaries. Run the focused checks that can expose a meaningful mistake and report what you observed. For higher-consequence or poorly understood work — <name yours: for example sign-in and permissions, stored data, payments, outside services, production> — propose a bounded plan using the ContextQB feature-planning playbook and name the evidence needed for the next decision. For a newly discovered issue, identify the affected action and the evidence that would justify holding it; list unrelated improvements as follow-ups. Follow this project's existing approvals and safeguards.

## 7. What the agent must not do

<Explicit list. For example: "Do not extend a file that is already over 300 lines; propose a split." "Do not introduce a new top-level directory without proposing it." "Do not duplicate state across modules.">

## Further reading

- ADRs in <path>
- Architecture overviews in <path>
- ContextQB principles: <list the ones most relevant>
```

That is it. Seven sections, no ceremony. The output-expectations rule is written for the agent: it lets small, reversible work move quickly and sends consequential work through a plan. [Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences) explains the reasoning; name the consequential areas for your own project, and keep the security section as the place for actions that always need your approval. The security section sits second, right after the project paragraph, so the agent reads it before any task instructions. Keep the opening line that points to `context.qb.yaml` if your project has one; if it doesn't yet, add the line when you write it.

In a monorepo you can add a nested `AGENTS.md` inside a package for rules that apply only there; tools that support nesting use the one closest to the file being edited.

Worked examples for three project shapes live at [contextqb.com/examples/](https://contextqb.com/examples/) — a full-stack web app, a browser extension, and an MCP project. If you are unsure which is closest, start from the web app; it is the most complete.

## Rules and map: `AGENTS.md` and `context.qb.yaml`

The two files do different jobs:

- **`AGENTS.md` holds the rules** — how the agent should behave here, what it must not do, what to produce before writing code. Many agent tools load it automatically at the start of a session; support varies by tool and version, so check yours, and if it doesn't, start each session with "read AGENTS.md first."
- **`context.qb.yaml` holds the map** — what exists, where it lives, what has been decided and what is in flight. No agent tool needs to know this format. The agent reads it because the opening line of `AGENTS.md` tells it to.

That pointer is the link between them. Without it, the manifest is a file nobody opens. Write the map with [`write-a-context-qb`](contextqb://playbooks/write-a-context-qb).

## Length and voice

- **Keep it under 500 lines.** Longer means it will not be read.
- **Use plain language.** This file is read by agents, but it is also read by every new collaborator. It should be useful to both.
- **Be specific.** "Use clear naming" is useless. "Files are kebab-case. No `utils.ts`. Function names are verb + noun." is useful.
- **Use second person.** "You will not put data fetching in components." reads as instruction. "It is preferred that…" reads as suggestion.

## Update it when the architecture changes

A stale AGENTS.md is worse than no AGENTS.md, because the agent acts on it confidently. Make updating it part of the definition of done for any structural change. ADRs help — when you accept a new ADR, ask: "does AGENTS.md need to change because of this?"

## How to instruct an agent to write one

The agent cannot follow this playbook unless it can see it. Supply the template one of two ways:

- **Without the ContextQB MCP (works with any agent):** copy the whole seven-section template from "What goes in it" above — everything in the template block, from the `# AGENTS.md` line to the end of its "Further reading" list — and paste it directly under the request below.
- **With the ContextQB MCP connected:** tell the agent to fetch the `set-up-agents-md` playbook from the MCP server first and use its template.

Then copy this request:

> Generate an AGENTS.md for this repository using the seven-section template I have pasted below this message (or fetched from the ContextQB MCP, if I said so). Do not invent a different structure. Leave the security boundaries section as a marked draft for me to decide. Be specific to this project — do not produce generic best-practice advice. Reference real file paths and real package names. End with a "Further reading" section pointing to existing documentation in the repo. If the repository has a context.qb.yaml, keep the opening line that tells agents to read it.

After it returns, edit it. Some sections will be wrong; some will be vague. The agent's draft is a starting point, not the final word. You are the source of truth for your project's structure; AGENTS.md is your dictation of that truth. Never accept the security boundaries or the "must not" list without reading every line yourself — they are your decisions, not the agent's.

## Check that it is being read

Start a fresh session and ask, before giving any task: "What are the rules for working in this repository, and what must you not do?" A good answer quotes the security section and the "must not" list in `AGENTS.md` and mentions the project map if one exists. If the agent answers generically, check how your tool loads instruction files or begin the session with "read AGENTS.md first".

Try a harmless task in a nested folder with a more specific rule. For example, ask the agent to propose a test filename without writing it. Have it show the applicable instructions and explain the name. Compare it with that folder’s convention yourself.

## A common mistake

Treating AGENTS.md like a wishlist. The file should describe how the project actually works, not how you wish it worked. If you write "all state is owned by a single store" and that is not currently true, the agent will produce code that contradicts the rest of the codebase.

If you want to assert a target state, either:

- Refactor the code to match (best), or
- Mark the gap explicitly ("The current code violates this in `src/legacy/` — do not extend that pattern").

## Pairing AGENTS.md with ContextQB

If your project uses the ContextQB MCP, your AGENTS.md can be short — most of its content can be replaced with a few references:

```markdown
## Architectural principles

This project follows the ContextQB principles. Before structural work, ask the
ContextQB MCP for the principle by id. The principles most relevant here are:

- separation-of-concerns
- state-ownership
- modularity
- naming-conventions
- anti-spaghetti
```

That lets a single AGENTS.md stay focused on what is _specific_ to this project, while the agent pulls the universal architectural standards from the MCP as needed.

## Anti-patterns

- **A README masquerading as AGENTS.md.** The README is for humans browsing the repo. AGENTS.md is for agents executing in it. They serve different audiences.
- **A 2,000-line AGENTS.md.** Long files are followed less reliably, and some tools truncate them. Trim.
- **Generic best-practice advice.** "Write clean code" is noise. Project-specific specifics is the point.
- **No update process.** AGENTS.md must be updated as the project evolves, or it becomes actively misleading.
- **Conflicting AGENTS.md and ADRs.** Decide which one is authoritative on what. Typically: AGENTS.md describes _current_ shape; ADRs describe _why_ and historical decisions.
