---
id: match-rigor-to-consequences
title: Match Rigor to Consequences
summary: Spend planning, checking and review where mistakes would be costly. Before the next action, ask what happens if it is wrong, who is affected, how you would undo it and what you still don't know — then choose the smallest check that can show the action is safe and useful.
version: 0.2.0
category: alignment
audience:
  - novice-builder
  - founder
  - operator
  - developer
  - agent
journey_stage: 0
journey_rank: 10
tags:
  - planning
  - getting-started
  - governance
anti_patterns:
  - Every change gets the same full plan, risk list and review, whether it relabels a button or migrates customer records.
  - A plan is padded with invented risks to reach a fixed number.
  - A passing check is rerun when nothing it depends on has changed.
  - An unrelated improvement found along the way is treated as a blocker for the agreed work.
  - A change that touches access, private data or stored records gets the light path because it is only one file.
agent_instructions:
  - For an authorized, easy-to-reverse change, use the request as the brief when it states the outcome and boundaries. Run the focused check that can expose a meaningful mistake and report what you observed.
  - For higher-consequence or poorly understood work, propose a bounded plan and name the evidence needed for the next decision.
  - When a new issue appears, name the agreed action it affects and the evidence that would let that action proceed. Continue the parts that are safe and already authorized, and list unrelated improvements as follow-ups.
  - Follow this project's existing rules, approvals and safeguards. This principle never relaxes them.
related:
  - bug-as-investigation
  - directing-your-first-feature
  - documentation-as-architecture
  - feature-build-loop
  - feature-planning
  - how-to-use-contextqb
  - launch-day-checklist
  - new-project-foundation
  - repo-readiness
  - run-an-agent-workstream
  - set-up-a-documentation-system
  - set-up-agents-md
  - set-up-drift-detection
  - testing-agent-built-software
  - the-plan-is-the-contract
  - turn-a-feature-brief-into-checks

---

# Match Rigor to Consequences

**Plain language:** Before you or your agent take the next step, ask what happens if it is wrong. A small change you can easily undo needs a quick check you actually run. A change that could lose someone's data, expose private information or be hard to undo needs a fuller plan and stronger evidence. Spend your care where mistakes would cost the most.

## What it is

**Rigor** is everything you put around a piece of work to be confident in it: the plan, the checks, the review and the notes you keep. Each one costs time and attention. This principle says to choose how much you use by the consequences of the next action — not by habit, not by how big the project feels and not by how many files change.

Before you act, ask four questions:

1. **What happens if this is wrong?**
2. **Who is affected, and how?** Think about the behavior people depend on, whether that is only you, a few people who trust you or many customers.
3. **How would you undo it?** Reverting code is easy. Restoring deleted records, unsending an email or taking back exposed data may be impossible.
4. **What do you still not know?** Gaps in what you know make it harder to say what could go wrong. A small read of the code or a trial on a copy often settles the question quickly.

Then choose the smallest check that can show whether the next action is safe and useful, and agree what result will let you proceed.

## Evidence clears the next action, not everything

A check answers a specific question for a specific step. Seeing a change work on a practice copy justifies another practice step. Letting customers rely on the result may require different evidence: real conditions, recovery you have tried and a second pair of eyes.

Two invented cases show the difference.

**A reversible change.** In a personal reading-list prototype, you want the empty list to say "Nothing saved yet" instead of showing a blank screen. Enough evidence: look at an empty list and a populated one in the local app with sample data, and keep the source checkpoint so you can undo the edit. A one-line note of what you checked is plenty. The work needs more care only if it changes something else — keyboard behavior or accessibility calls for a focused check of those, and changing how saved notes are stored calls for recovery evidence, even with one user.

**A consequential change.** A mature service is converting its customers' records to a new format. A rehearsal on sample data is enough to plan the change. It is not enough to run it on live records. Before that, the team needs a representative trial of the conversion and of recovery, checks of what happens if the run is interrupted and retried, proof that each customer still sees only their own records, an independent review and the production approval the team requires. A failed record check holds the cutover. Reverting the code alone cannot restore converted or lost records.

Both cases follow the same principle. They need very different amounts of evidence.

## What raises the stakes

Look at what could meaningfully go wrong, not at how big the change looks. The stakes rise when a mistake could:

- change **who can see or do what** (sign-in, permissions, sharing)
- expose **private information or other people's data**
- move **money**, send messages to people or make an outside service act on your behalf
- change **how data is stored**, or delete or corrupt it
- be **hard to undo**, as in production, sent messages or deleted records
- break **behavior people depend on** in a way they would not quickly notice or recover from

File count is a weak signal. One changed line in an access rule can deserve more scrutiny than a ten-file spelling correction. Audience is only part of the answer. A personal tool can still permanently delete irreplaceable records, and correcting a mislabeled button in a mature product with many customers can be low-risk because a wrong label is quick to spot and quick to fix.

When you can't yet tell what could go wrong, start with the cheapest step that can tell you, such as reading the code involved or trying the change on a copy. A serious unknown about a consequential action holds that action until you have the evidence.

## When something new turns up

Building reveals problems. When one appears, ask **which agreed action it prevents** and **what evidence would let that action go ahead**. Keep working on the parts that are safe and already authorized. Reuse earlier checks that still apply instead of repeating them.

A safeguard for access, private data, recovery or production must be satisfied before the action it protects. If you doubt you could recover, start with a copy, a smaller audience or another step you can reverse while you get the missing evidence. An unrelated improvement, such as tidier code or a nicer layout elsewhere, goes on a short list for later and leaves today's work free to finish.

## Process has to earn its place

A check, plan or record is worth its time when it can change a decision, prevent a meaningful mistake or help someone pick up the work later. Sometimes the process grows past that point. The agent wants to rerun a passing check with nothing changed, asks for one more risk after every failure that matters is covered, writes a handoff for a conversation that is continuing, or holds a finished feature for an optional cleanup or an unrelated idea. Sometimes it falls short instead, and a change to sign-in, payments or stored records goes out on a quick look because it was "only one file."

In either direction, ask one question: **"What could meaningfully go wrong here, and would this step catch it?"** If a step would catch a meaningful mistake, do it. If it wouldn't, use the result you already have and continue. Keep a short follow-up note where someone will actually use it, and add process when the work starts to need it.

## What stays in place

- **Every change gets a check you actually run.** The light path still has an outcome, a boundary and a check.
- **Your project's rules come first.** Approvals, permission settings, security boundaries and anything your `AGENTS.md` requires still apply. Consequences decide how much more to do on top of them.
- **Independent review stays where it matters.** When the stakes or your project's rules call for someone who didn't do the work to check it, that review happens before the action it protects.

## How it relates to other ContextQB principles

**The Plan Is the Contract** — Every change has an agreed contract. This principle decides its size: a short brief for a bounded, reversible change, the full feature plan when the consequences call for it.

## See also

- [Guide: How to Use ContextQB](contextqb://guides/how-to-use-contextqb) — read enough to get moving and add machinery when you need it
- [Guide: Directing Your First Feature](contextqb://guides/directing-your-first-feature) — a first feature where the fuller plan earns its place
- [Playbook: Plan a Feature Before Letting the Agent Code](contextqb://playbooks/feature-planning) — choose between a short brief and the full plan
- [Playbook: Run a Feature Build Loop From an Approved Plan](contextqb://playbooks/feature-build-loop) — the governed path for consequential, multi-part work
- [Playbook: Set Up AGENTS.md for Your Project](contextqb://playbooks/set-up-agents-md) — where you write this rule down for your agent
- [Principle: The Plan Is the Contract](contextqb://principles/the-plan-is-the-contract) — the contract every change carries, at the right size
