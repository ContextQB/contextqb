---
id: agents-md-vs-readme
title: AGENTS.md vs. README.md
summary: "Give people a way into the project and agents instructions for the working folder. Check which rule actually applied."
version: 0.2.1
audience:
  - novice-builder
  - founder
  - operator
  - developer
journey_stage: 1
journey_rank: 15
framing: "I already have a README — why does ContextQB want a second file called AGENTS.md?"
tags:
  - documentation
  - agents
  - getting-started
related:
  - set-up-agents-md
  - documentation-as-architecture
  - documentation-for-agent-alignment
  - context-quarterback-the-onboarding-map

---

# AGENTS.md vs. README.md

## The one-line answer

The README tells a human what this project is. `AGENTS.md` tells an agent how to work in it. Same folder, different jobs.

## The fundamental difference

People often start with the README to understand the project and return for setup instructions. An agent can use those instructions too.

Use `AGENTS.md` for working rules and boundaries. A tool may load it automatically, select a more specific file or require an explicit pointer.

Keep each command in one maintained location. Point both readers there so a change to the test command only needs one edit.

## Side-by-side

|                  | README.md                              | AGENTS.md                                                                                                              |
| ---------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Reader**       | A human browsing the repo              | An agent about to edit the repo                                                                                        |
| **Read when**    | At discovery or whenever setup changes | When applicable instructions are loaded or requested                                                                   |
| **Voice**        | Inviting, outward-facing               | Direct, second person, operational                                                                                     |
| **Content**      | What and why; install; links           | How to work here: rules, boundaries, prohibitions                                                                      |
| **Failure mode** | Out of date → a human is mildly misled | Out of date → an agent confidently builds wrong                                                                        |
| **Convention**   | Universal, decades old                 | Open standard, stewarded by a foundation; [read by most agentic tools](contextqb://references/setup#agents-md-support) |

## How they work together

Keep both, small, and cross-linked. The README points at `AGENTS.md` for contributors using agents; `AGENTS.md` points at the README for the product pitch and at the deeper docs for the rules. What neither should do is contain the other: a README with a "Rules for AI" appendix nobody maintains is worse than a two-line pointer to a real `AGENTS.md`.

When navigation becomes difficult, a [project map](contextqb://principles/context-quarterback-the-onboarding-map) can point to the owner and decision.

## The deeper reason

[Saved notes](contextqb://references/setup#agent-memory) may outlive a session. Check them against current rules.

In the working directory, ask for the applicable test command and its source. If the agent quotes the root instructions but the package has a different rule, resolve that conflict before using the result. Keep the rule and its pointer current as part of [Documentation as Architecture](contextqb://principles/documentation-as-architecture).

## See also

- [Playbook: Set Up AGENTS.md for Your Project](contextqb://playbooks/set-up-agents-md) — the seven-section template
- [Principle: Documentation for Agent Alignment](contextqb://principles/documentation-for-agent-alignment) — who documentation is really for
- [Principle: The Context Quarterback](contextqb://principles/context-quarterback-the-onboarding-map) — the boot manifest that pairs with AGENTS.md
