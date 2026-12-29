---
id: documenting-for-your-agent
title: Documenting for Your Agent
summary: "Record decisions people and agents need to carry forward. Use a working feature to test whether a new session finds the right evidence."
version: 0.4.1
audience:
  - novice-builder
  - founder
  - operator
journey_stage: 1
journey_rank: 20
intro: |
  Start with the limits of the task. Add records when they explain an important decision the code cannot reveal.
tags:
  - documentation
  - operator
  - alignment
related:
  - append-dont-overwrite
  - audit-a-workstream-record
  - context-quarterback-the-onboarding-map
  - documentation-as-architecture
  - documentation-file-naming
  - documentation-for-agent-alignment
  - set-up-a-documentation-system
  - set-up-agents-md
  - the-mental-model-of-your-app
  - write-a-context-qb
next_steps:
  - If you already have a project, open it and identify which documents your agent actually reads.
  - Write or update your `AGENTS.md` so the next session starts from your project's rules, not from guesses.
  - Write or update your `context.qb.yaml` so the agent can boot from one file.
  - Pick one decision you've made this week and write a one-page ADR for it.
  - Before creating your next document, run the three filename smell tests from `documentation-file-naming`.
  - Once at least one feature works, run this guide's one-prompt test on it.

---

# Documenting for Your Agent

When an agent opens your booking app, it can find the form and follow the code that stores a reservation. What it may miss is why the organizer chose four places. Is that the room capacity, a limit per family or an old rule waiting to change?

## What to write down

> Record the promise, who made it and when it applies. Point to the place that enforces it.

A useful entry might read “The organizer reserves space for several families. A family can book up to four places even when the room has more seats. Confirm a change with the organizer before raising the limit.”

An agent can draft this from your explanation. Check that it says what you agreed. Some [tool memories](contextqb://references/setup#agent-memory) are inspectable, but a current project record is easier to share and correct across tools.

## The day-one minimum

For a local experiment with invented data, start with short instructions covering the task and security boundaries. As work continues, choose records from this table by asking which decision a careful reader could not recover from the code.

| Document                                | What it answers                                              | Where it lives                 |
| --------------------------------------- | ------------------------------------------------------------ | ------------------------------ |
| `AGENTS.md`                             | "How do agents work in this repo today?"                     | Repo root                      |
| `context.qb.yaml`                       | "What is this repo, what's in it, and where should I start?" | Repo root                      |
| One Architectural Decision Record (ADR) | "Why did we decide \[the first thing you decided]?"          | `docs/architecture/decisions/` |
| One architecture overview               | "What does this part of the system look like today?"         | `docs/architecture/`           |

For example, the code may show two databases without revealing why a partner still relies on the older one. Record that decision, then ask a new contributor to find it.

The [`set-up-a-documentation-system`](contextqb://playbooks/set-up-a-documentation-system) playbook is the step-by-step. If you want the deeper "why" first, the principle behind all of this is [`documentation-as-architecture`](contextqb://principles/documentation-as-architecture).

## Does the record help both readers?

Ask another person to explain who can change the rule. Ask a new agent to locate the current decision and apply it to a family requesting five seats. If either answer is missing, improve the relevant passage.

## When to add detail

If a later session reopens the same settled question, check whether the decision is missing, hard to find or out of date. Repair the smallest part that would have helped. A pointer to an existing agreement can be enough.

## Naming the files matters more than you think

Most operators give the first instance of a new document a generic name — `PUNCHLIST.md`, `SETUP.md`, `NOTES.md`, `HANDOFF.md`. It feels harmless because there is only one of these documents and the name is short. The trap is that the second one always arrives, and now you are stuck either renaming the first (expensive) or stapling a disambiguator onto the second (`HANDOFF-task-8.5.md`, `PUNCHLIST-v2.md`) — which is itself a sign that the name was wrong from the start.

A documentation filename should describe what specifically the document is, not what kind of document it is. `qb-cli-v1-punchlist.md` is a name. `PUNCHLIST.md` is a category. The same rule that governs code filenames governs documentation filenames; the principle is [`documentation-file-naming`](contextqb://principles/documentation-file-naming), and the three smell tests are quick:

1. **The "the" test.** Read the filename aloud with "the" in front. "The PUNCHLIST" sounds wrong because there is no specific punchlist being referenced.
2. **The collision test.** Imagine the second instance arriving in six months. Does the name still work?
3. **The standalone-listing test.** Imagine the filename shown alone, with no folder context. Is it clear what the document is?

Five seconds at creation time. Never has to be paid again.

A small number of UPPERCASE filenames earn singleton status because every tool in the ecosystem recognises them: `README.md`, `LICENSE`, `CHANGELOG.md`, `CONTRIBUTING.md`, `AGENTS.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`. Outside that list, an UPPERCASE singleton is a smell.

## How docs grow with your project

You do not need to set everything up at once. You do need to set each thing up _before the first instance of it_, so the first instance lands inside a system rather than starting one.

A reasonable growth curve looks like this:

- **Day 1.** For a disposable trial, preserve a checkpoint, set permissions and write short instructions. Add a map when navigation becomes difficult, an ADR for a real decision and an overview when relationships need explanation.
- **First feature that takes more than a session.** Add `docs/scopes/` with a `README.md` describing the naming pattern. Then create the scope for the feature.
- **First time you ask for a handoff mid-feature.** When another session will pick up the work, add `docs/handoffs/` with a `README.md` describing the naming pattern and write the handoff. You can also request one when a different model takes over in the same session. An ordinary reply or a pause for feedback needs no handoff.
- **First incident.** Add `docs/post-mortems/` with a `README.md`. Then write the post-mortem.
- **First time you want to test a claim with data.** Add `experiments/` with a `README.md`. Then write the protocol.
- **First scope or handoff that finishes.** Move it to `docs/archive/<category>/` with an archive header. Never delete a governance doc. See [`append-dont-overwrite`](contextqb://principles/append-dont-overwrite).

Each step is small. Each one prevents the next bad-naming cycle. The discipline is not "have every directory ready on day one" — it is "create the directory before the first file goes in it, and put the naming pattern in a README inside it."

## The one test you can run today

This test needs a project with at least one feature that already works, and that you know well enough to judge an explanation of it. Where you are decides what to do now:

- **Only an idea so far.** There is nothing for the agent to read yet. Start with [The Mental Model of Your App](contextqb://guides/the-mental-model-of-your-app) to turn the idea into a working brief, then set up the day-one minimum above.
- **Setup files, but no working feature yet.** Set up or finish the day-one minimum above, and come back to this test once your first feature works. Until then, the agent would have nothing real to explain, and you would have no true answer to check it against.
- **At least one working feature.** Run the test below.

Pick one working feature that you know well, such as "save a draft" or "export the monthly report". It doesn't need to be recent. You know how it really works, which makes it the easiest part of the answer to check. Open a fresh agent session — no conversation history, just a blank prompt. (Your tool may still load `AGENTS.md` and any notes it saved; that is part of what you're testing.) Ask the agent, replacing the bracketed part with your feature:

> Read this repository and tell me how it is structured, what its main conventions are, and what the most important architectural decisions have been. Then explain how [the feature I picked] works: which files implement it, which of those conventions it follows, and which recorded decision, if any, it depends on. For each claim, quote the exact lines you are relying on and name the file they come from.

Then read the answer. Start with the feature: a wrong account of something you built is the quickest gap to spot. Check a few of the other quotes against the files too. A fluent paraphrase can hide a wrong answer; an exact quote you can verify can't. Three things can happen:

1. **The agent quotes your actual documentation and gives a correct answer.** Your documentation system is working. Keep it healthy as the project grows.
2. **The agent invents a plausible-sounding but wrong answer.** Your documentation system has a gap. The specific things the agent got wrong are the documents that need to exist or need to be more findable.
3. **The agent says it cannot find any documentation and walks the source tree.** Your project does not yet have a documentation system. Today is a good day to start.

This is the single highest-signal experiment you can run on an agentic project, and it costs one prompt. The [Workstream Record Audit](contextqb://audits/audit-a-workstream-record) applies the same test to one workstream record: can a fresh session find it, and act on it?

## Where to go from here

If this guide reframed something for you, the next steps depend on where you are:

- **You are starting fresh.** Read [`set-up-a-documentation-system`](contextqb://playbooks/set-up-a-documentation-system) and stand up the day-one minimum. It takes under an hour.
- **You already have a project and the structure feels coherent.** Run the one-prompt test above. If you get a wrong answer, you have your next documentation task.
- **You want to internalise the underlying principles.** Read the three documentation principles in order: [`documentation-as-architecture`](contextqb://principles/documentation-as-architecture), [`documentation-for-agent-alignment`](contextqb://principles/documentation-for-agent-alignment), [`documentation-file-naming`](contextqb://principles/documentation-file-naming). Five minutes each. They become the spine you reason from.

Start with the next decision someone could misunderstand. A short record earns its keep when a reader can use it correctly.

## See also

- [Playbook: Set Up a Documentation System for Your Project](contextqb://playbooks/set-up-a-documentation-system) — the step-by-step.
- [Playbook: Set Up AGENTS.md for Your Project](contextqb://playbooks/set-up-agents-md) — the project’s operating instructions.
- [Playbook: Write a context.qb for Your Repository](contextqb://playbooks/write-a-context-qb) — the boot manifest agents read first.
- [Principle: Documentation for Agent Alignment](contextqb://principles/documentation-for-agent-alignment) — the deeper "why."
- [Principle: Documentation File Naming](contextqb://principles/documentation-file-naming) — how to name the files.
- [Principle: Documentation as Architecture](contextqb://principles/documentation-as-architecture) — the foundational principle.
- [Principle: The Context Quarterback — When a Project Needs a Map](contextqb://principles/context-quarterback-the-onboarding-map) — the boot-manifest principle behind `context.qb.yaml`.
