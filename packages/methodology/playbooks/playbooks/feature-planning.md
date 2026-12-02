---
id: feature-planning
title: Plan a Feature Before Letting the Agent Code
summary: A planning prompt that first sizes the plan to the consequences — a short brief for a bounded, easy-to-undo change, or a full feature brief with surface map, state plan and risks — before any code is written.
version: 0.4.0
problem: |
  Letting an agent jump straight to code on a non-trivial feature almost guarantees that pieces are added in the wrong places, state ownership is unclear, and edge cases are missed.
when_to_use: |
  Before asking an agent to implement a feature, or whenever you want a plan before any code. Choose the short brief when a change is easy to undo and a mistake could not meaningfully harm the behavior people depend on. Choose the full plan when a mistake could harm access, private data, money, stored records or a service people depend on, could be hard to undo, or needs several parts to work together.
expected_outputs:
  - A stated choice between the short brief and the full plan, with the reason.
  - "For the short brief: the outcome, the boundary and one check that could show the change failed."
  - "For the full plan: a one-page feature brief with the files to be created or changed, a state plan, the risks that matter and what is out of scope."
  - The full plan saved to a file, ready to become the approved scope.
audience:
  - novice-builder
  - founder
  - agent
journey_stage: 3
journey_rank: 10
related:
  - building-for-yourself-vs-others
  - changing-software-without-losing-control
  - check-a-user-journey-with-a-person
  - choosing-your-application-channel
  - directing-your-first-feature
  - feature-build-loop
  - review-feedback-and-plan-the-next-change
  - run-an-agent-workstream
  - scope-vs-punchlist
  - the-mental-model-of-your-app
  - turn-a-feature-brief-into-checks
  - work-with-agents-through-documentation
related_principles:
  - match-rigor-to-consequences
  - modularity
  - orchestration
  - separation-of-concerns
  - state-ownership
  - the-plan-is-the-contract
tags:
  - planning
  - features

---

# Plan a Feature Before Letting the Agent Code

This playbook is a feature-specific planning procedure. When the feature is part of a longer effort tracked with the [agent workstream](contextqb://playbooks/run-an-agent-workstream) method, the approved feature brief serves as the scope inside that workstream. For infrastructure, research, content, or other objectives, adapt that general method instead of forcing the work into a feature brief.

The single highest-leverage habit for AI-assisted development is to plan before generating.

A plan does not mean a design document. It means a brief that an agent — or a human — can execute without inventing the architecture as they go. How much brief you need depends on what happens if the change goes wrong.

## Choose the size of the plan

Start with the consequences, not the number of files ([Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences)).

- **Short brief.** For a change that is easy to undo and where a mistake could not meaningfully harm the behavior people depend on. Three lines are enough: the outcome, the boundary (what may change and what must not) and one check that could show it failed. A clear request can already be the brief. Rewording an empty-list message in a personal prototype is a typical example. Correcting a mislabeled button in a mature product with many customers can be too, because a wrong label is quick to spot and quick to fix.
- **Full plan.** When a mistake could harm who can see or do what, private data, money, stored records or a service people depend on. Also when it would be hard to undo or needs several parts to work together. Use the seven sections in the prompt below.

One line in an access rule can need the full plan, and a ten-file spelling fix may not. When you can't yet tell what could go wrong, a small read of the code or a reversible trial on a copy often answers the question quickly. A serious unknown about a consequential change holds that change until the plan resolves it.

Your project's own rules decide where they speak. If its `AGENTS.md` requires a plan or an approval for certain changes, follow it. If you have already authorized a small, reversible change, you can skip this prompt and ask for the change directly with its outcome, boundary and check. Use the prompt when you want a plan before any code.

The prompt below asks the agent to make this choice first and tell you why, so the short path is visible even if you only copy the prompt.

## Before you start

Two earlier decisions feed this plan: who the feature is for ([Building for Yourself vs. Building for Others](contextqb://guides/building-for-yourself-vs-others)) and where the user meets it ([Choosing Your Application Channel](contextqb://guides/choosing-your-application-channel)). Mention both in the feature description; they shape the Goal and the Out of scope list.

If your tool has a planning or read-only mode ([which tools call it what](contextqb://references/setup#planning-modes)), switch to it — and still ask for the brief or the seven sections below. The mode keeps the agent planning before it edits; the sections give the plan its content. A planning mode does not by itself stop every action in every tool, and your permission settings still apply, so the prompt says "do not write code" as well.

## The planning prompt

First make the Goal observable. “Save a note and read the same values after reopening” tells you what to check; “add a save function” does not. Have the agent put concrete acceptance examples beside the Goal and relevant failure cases in Edge cases and risks. [Directing Your First Feature](contextqb://guides/directing-your-first-feature) explains the learner's decisions, and [Turn a Feature Brief Into Checks](contextqb://playbooks/turn-a-feature-brief-into-checks) maps those examples to evidence without adding another planning framework.

Paste this into your agent **before** asking for any code:

> I want to add the following feature: **\[describe the feature in one or two sentences].**
>
> This turn is for planning only, so do not write code yet. Follow this project's rules (for example its `AGENTS.md`) and existing approvals. Where they require a plan or an approval, they decide.
>
> First choose which plan this needs and tell me why in one or two sentences:
>
> - **Short brief** — if the change is easy to undo and a mistake could not meaningfully harm the behavior people depend on. Give me the **outcome** in one sentence, the **boundary** (what may change and what must not) and **one check** that could show the change failed. That is the whole plan. Say whether this project's rules require an approval before the change is made.
> - **Full plan** — if a mistake could harm who can see or do what, private or other people's data, money, stored records or a service people depend on. Also if it would be hard to undo or several parts must work together. A full plan needs my written approval before implementation.
>
> If you can't yet tell what could go wrong, name the small read or reversible trial that would tell us. If a serious unknown remains about a consequential change, choose the full plan and say what must be learned before that change.
>
> For a full plan, use these sections:
>
> 1. **Goal** — one sentence describing what the user will be able to do.
> 2. **Surfaces touched** — which packages, files, or modules will change. Briefly say what each is responsible for in this feature.
> 3. **New modules** — if you need to create any, name them and state their single responsibility.
> 4. **State plan** — what state is involved, where it lives, who owns it, and whether it is server / durable-client / shared-transient / local.
> 5. **Orchestration** — name the file or function that will coordinate the workflow.
> 6. **Edge cases and risks** — the failures that matter for this feature, most likely first. For each, say what check would show it. Do not pad the list to reach a number.
> 7. **Out of scope** — what you are explicitly choosing not to do.
>
> Be concrete. Every file path you name must already exist in this repository, or be marked NEW. Do not write code.
>
> Save a full plan to `docs/scopes/<feature-slug>.md` (or the path I give you) and tell me the path. A short brief can stay in this chat unless I ask for a file. Do not change any other file.

## What to do with the output

- **Read it before approving.** This is the only step that costs you minutes and saves you hours.
- **Check the choice of plan.** If the agent chose a short brief, ask yourself what would happen if the change were wrong and how you would undo it. If the answer involves someone else's data, sign-in, payments, saved records or something hard to reverse, ask for the full plan. If it chose the full plan for a small, reversible change, you can ask for the short brief instead.
- **For a short brief, check that** the outcome is what you asked for, the boundary names what must not change, and the check would actually catch the failure you care about.
- **For a full plan, make three checks you can do without reading code:**
  1. The **Goal** matches what you asked for, in your words.
  2. **Out of scope** contains everything you said not to build.
  3. At least one **edge case** is one you recognise from real use.
- **Push back on vague answers.** If "state plan" says "use component state," ask which component, which value, and what happens when the user navigates away.
- **Let the agent check the paths.** Ask it to confirm that every path it named exists or is marked NEW, and that new modules are consistent with [`modularity`](contextqb://principles/modularity).
- **Approve the way your project requires.** For a full plan, reply with "Implement plan as written" before code generation begins. The saved plan file becomes the contract and, if the feature is part of a workstream, its approved scope. A short brief for a change you have already authorized needs no second approval unless your project's rules call for one. Ask the agent to make the change, and the brief is its contract.

## Next step — build at the size you planned

The plan is the contract. Shipping against the contract is a separate discipline, sized the same way.

**After a short brief:** keep a source checkpoint, have the agent make the change, run the agreed check and look at the result yourself. The agent's report is a claim, and your own look at the check is what accepts it. Ask for an independent review (the build loop links a ready-made review prompt) when your project's rules require one or the change turned out to matter more than it first appeared. If the work grows past the boundary, stop and write the full plan.

**After a full plan:** hand the approved brief to [`feature-build-loop`](contextqb://playbooks/feature-build-loop). That playbook turns each of the seven sections into a status-tracked, verifiable item and runs a planner-executor loop that prevents the failure modes the brief was supposed to defend against (plan amnesia, edge-case theater, silent scope creep).

If you skip the loop and let an agent execute a whole full plan in one session, expect to discover during verification that:

- Edge cases were acknowledged in chat but never landed in code.
- State ended up owned somewhere other than the plan said.
- Items from the "Out of scope" list quietly shipped anyway.

The plan does not enforce itself. The loop is what enforces it.

## Why this matters

When an agent invents the architecture as it codes, two things happen:

1. It picks the easiest place to put each line, not the right place.
2. It does not consider edge cases until it stumbles into them, at which point it patches.

A few minutes of planning, sized to what is at stake, turns the agent from a generator into an executor — and for larger work, the build loop keeps it that way through the actual implementation.
