---
id: new-project-foundation
title: Prepare a New Repo for AI-Assisted Development
summary: A practical sequence for setting up a fresh repository so agents have the structure, naming, and boundaries they need. A local experiment starts with a checkpoint, permission boundaries and a short description. A continuing or shared repo adds a map, decision records and checks as they earn their place.
version: 0.5.0
problem: |
  Agents generate code based on the structure they observe. An empty or poorly-structured repo produces sprawling, inconsistent output that compounds quickly.
when_to_use: |
  At the very start of a new project, before letting an agent write any feature code. Use the short start for a local experiment with made-up data, and the full sequence once the repo will continue across many sessions or be shared.
expected_outputs:
  - A repo with explicit package boundaries.
  - A documented naming convention.
  - A single `AGENTS.md` at the repo root that future agents read first, with security boundaries and a pointer to `context.qb.yaml`.
  - Agent tool permission settings that block or ask before destructive, deploy and secret-reading actions.
  - A recoverable checkpoint of the starting files.
  - "For a continuing or shared repo: a `context.qb.yaml` map, a decision record for each real structural decision, and a drift check where a stale map could mislead an agent."
  - A defined orchestration layer (where workflows live).
audience:
  - novice-builder
  - founder
  - agent
journey_stage: 1
journey_rank: 10
related:
  - architectural-hardening-loop
  - building-for-yourself-vs-others
  - choose-a-language-stack
  - choosing-your-application-channel
  - directing-your-first-feature
  - how-the-parts-of-your-app-work-together
  - repo-cleanup
  - repo-readiness
  - set-security-guardrails-for-your-agent
  - set-up-a-documentation-system
  - set-up-agents-md
  - set-up-drift-detection
  - setting-up-git-and-github
  - the-mental-model-of-your-app
  - write-a-context-qb
  - write-an-adr
related_principles:
  - machine-verifiable-substrate
  - match-rigor-to-consequences
  - modularity
  - naming-conventions
  - programming-language-selection
  - separation-of-concerns
tags:
  - foundation
  - setup

---

# Prepare a New Repo for AI-Assisted Development

The first hour of a new project sets the trajectory. If you let an agent generate a sprawling `src/` directory full of unrelated files, every future generation will mimic that pattern.

This playbook is the discipline version of "scaffold a starter repo." Size it to what the project is now ([Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences)).

## Start with what this project needs now

**A local experiment** is just you, on your own computer, with made-up data you could lose without regret. It needs four things before the agent starts working:

1. **A recoverable checkpoint.** Put the folder under version control and save a first commit, so you can return to a known state ([Setting Up Git and GitHub](contextqb://guides/setting-up-git-and-github)).
2. **Real permission boundaries.** Set your agent tool's permissions so deleting, deploying and reading secrets need your approval (Step 6). These matter from the first command, whatever the project's size.
3. **A short description.** A paragraph saying what you are trying and who it is for (Step 1), plus a short `AGENTS.md` with the project, its security boundaries and what the agent must not do (Step 5).
4. **One real action.** Build one small thing you can use and check (Step 8).

That is enough to begin learning safely. Naming and coordination rules can be a few lines in `AGENTS.md`.

**A continuing or shared repo** is one you will come back to across many sessions, that other people or several agents will work in, or that will hold data someone would miss. Follow the full sequence below. Each piece earns its place by preventing a specific mistake:

- **A map (`context.qb.yaml`)** helps when a new session would otherwise waste time or guess wrong about what exists.
- **A drift check** helps when a stale map could send an agent to the wrong file or hide a changed boundary. A manual run before a release can be enough at first. Add a hook or CI when several people or agents change the structure.
- **A decision record (ADR)** helps when you make a real decision a future reader might question.

An experiment that turns into a continuing project picks these up then. Nothing in the short start has to be redone.

## Who does what

You decide what the product is and approve every structural choice. Your agent does most of the drafting. In practice:

- **You write** the one-page overview (Step 1) — or talk it through with your agent and edit its draft until it says what you mean.
- **The agent drafts** the structure, naming rules, orchestration notes and `AGENTS.md`, plus `context.qb.yaml` and any decision record the repo needs (Steps 2–7), ideally as one change you can review in one sitting.
- **You review and approve** the boundaries, the "must not" and security lists in `AGENTS.md`, and any recorded decision. Those are the parts an agent must never settle for you.
- **You check behaviour** at the end: the first feature works and the checks you set up pass. For a continuing or shared repo, the readiness audit also has no blocking findings.

Once the overview exists, a prompt like this gets the drafting done:

> Read `docs/product/overview.md`. This repo is **\[a local experiment / a continuing or shared project]**. Propose a folder structure, naming rules, an orchestration note and an `AGENTS.md` following the set-up-agents-md template, including security boundaries. For a continuing or shared project, also propose a `context.qb.yaml` with the `AGENTS.md` first line pointing to it, and an ADR for each real structural decision a future reader might question. Put everything in one change, list your assumptions, and do not write feature code.

## Step 1 — Decide the shape

Before any code, write a single page that answers:

- What is this product?
- Who uses it — just you, or other people too? (The guide [Building for Yourself vs. Building for Others](contextqb://guides/building-for-yourself-vs-others) helps you decide.)
- Where do people use it — a website, a mobile app, a command-line tool, something else? (See the guide [Choosing Your Application Channel](contextqb://guides/choosing-your-application-channel).)
- What are the major surfaces? (UI, API, background jobs, etc.)
- What is each surface responsible for?

Save it as `docs/product/overview.md`. Every future prompt to an agent can reference it. For a local experiment, a paragraph covering the first two questions is enough.

Once you have identified the surfaces, decide which language each will use. For a continuing project, run the [`choose-a-language-stack`](contextqb://playbooks/choose-a-language-stack) playbook to produce a stack decision document before writing any code — the language is the substrate on which the agent builds, and a substrate with strong verifiers produces better results. For an experiment, one sentence in the overview naming the language is enough.

## Step 2 — Choose your package boundaries

If those responsibilities are hard to picture, use [How the Parts of Your App Work Together](contextqb://guides/how-the-parts-of-your-app-work-together) to trace one action first. You need enough structure to support that action; you do not need to read every architectural principle before beginning. Keep naming and coordination notes as short sections in `AGENTS.md` when a separate document would only repeat them.

Even a small project benefits from explicit boundaries. Don't dump everything into `src/`. For a single app, these boundaries are folders, not separate packages; a multi-part project (a website plus a background service, say) may use packages.

Ask the agent to propose the structure from your overview; you approve it. A reasonable starting structure for a multi-part project:

```txt
apps/
  web/                 # The user-facing app
packages/
  domain/              # Business types and pure functions
  data/                # Database access and queries
  api/                 # HTTP / API layer
docs/
```

The exact shape matters less than: _each module has a name that describes its responsibility, and no module is allowed to dump random logic into another._

## Step 3 — Document the naming convention

Have the agent draft `docs/architecture/naming.md` — or, for a single app, a "Naming" section in `AGENTS.md`. You review it. Cover:

- File names (kebab-case, domain-meaningful).
- Function names (verb + noun).
- Folder names (responsibility, not type).
- What you will _not_ allow (`utils.ts`, `manager.ts`, etc. — see [`naming-conventions`](contextqb://principles/naming-conventions)).

## Step 4 — Define the orchestration layer

Decide, before any feature, where workflows live. For a typical web app:

- UI components do not own data fetching or business logic.
- A coordinating layer (page, route handler, service) owns the workflow.
- State has a clear owner.

Have the agent draft `docs/architecture/orchestration.md` (or an `AGENTS.md` section, for a single app) answering: where does the control flow live for the most common user actions? Check that the answer matches how you picture the app working.

## Step 5 — Create the AGENTS.md

Have the agent draft `AGENTS.md` at the repo root — the single most leverage-positive file in an agentic codebase. Many agent tools load it automatically, and the rest read it when asked; which tools do which is in the [instruction-files reference](contextqb://references/setup#agents-md-support). It is also the stable thing every future prompt can point at ("read AGENTS.md first").

Include:

- A first line telling the agent to read `context.qb.yaml`.
- The product overview.
- The naming rules.
- The package or folder boundaries.
- The orchestration layer description.
- Security boundaries (Step 6 fills these in).
- A short list of things the agent must not do (mix concerns, create dumping-ground files, duplicate state, etc.).

Follow the [`set-up-agents-md`](contextqb://playbooks/set-up-agents-md) playbook — it carries the template and the voice rules (specific, second person, under 500 lines). Read the "must not" list yourself before you accept the file: it is your rule book, not the agent's.

## Step 6 — Set guardrails before the agent gets broad permissions

Before the agent runs commands freely in this repo, set the two layers from [`set-security-guardrails-for-your-agent`](contextqb://playbooks/set-security-guardrails-for-your-agent): configure your agent tool's own permission and approval settings so delete, deploy and secret-reading actions are blocked or need your approval, and add the matching "Security boundaries for this agent" section to `AGENTS.md`. On a brand-new project its list of public surfaces and outside services simply starts empty.

## Step 7 — Add the map and decision records for a continuing repo

For a continuing or shared repo, two small files make the structure you just created durable. The agent drafts both. You check the map's summary and status for truth and approve the decision. A local experiment can skip this step until it becomes a continuing project.

1. **`context.qb.yaml` at the repo root** — the agent's boot manifest: what this repo is, what's in it, how it deploys, what decisions exist. Follow [`write-a-context-qb`](contextqb://playbooks/write-a-context-qb) and keep it under ~2,000 tokens. Then choose how to keep it honest with [`set-up-drift-detection`](contextqb://playbooks/set-up-drift-detection), sized to how many people and agents change the structure.
2. **A decision record for a real decision** — `docs/architecture/decisions/0001-<your-first-decision>.md`, once you make a structural choice a future reader might question, such as choosing a framework over a close alternative or deciding where data lives. Follow [`write-an-adr`](contextqb://playbooks/write-an-adr), which explains when a decision qualifies.

## Step 8 — Add a single first feature, end-to-end

Pick the smallest meaningful feature and use [Directing Your First Feature](contextqb://guides/directing-your-first-feature) to agree its promise and checks before implementation. Use the linked planning and build procedures to implement it across the relevant boundaries. This exercises your structure and produces the first example future generations will mimic. When it is done, have the agent run the project's verifiers (typecheck, lint, format check, tests — whichever exist) and the drift check if you set one up, and use the feature yourself. Completing this foundation does not establish readiness for public release.

## Step 9 — Lock in with a review

For a continuing or shared repo, have the agent run the [`repo-readiness`](contextqb://audits/repo-readiness) audit on the result. It judges the files from Steps 1–7 and the results from Step 8 by what each gap could cause. You decide which blocking findings to fix before adding feature #2. For a local experiment, confirm that the checkpoint exists and the permission settings work, and keep building.
