---
id: documentation-for-agent-alignment
title: Documentation for Agent Alignment
summary: "Write directions an agent can follow and decisions the responsible person can explain. Test both against the current version."
version: 0.2.4
category: documentation
audience:
  - novice-builder
  - founder
  - operator
  - agent
journey_stage: 1
journey_rank: 10
tags:
  - documentation
  - agents
  - alignment
  - operator
anti_patterns:
  - "Writing docs for 'the team I'll hire one day' instead of for the agent you are talking to right now."
  - "Treating 'the code is the documentation' as a virtue. The code shows what; only documentation shows why."
  - Aspirational documentation — describing a future state the project is not actually in. Agents read it as truth and build to the wrong target.
  - Documentation that nobody (including the operator) ever links the agent to. If a doc is never in the context window, it does not exist for the agent.
  - Writing documentation as a separate sprint after the feature is "done." Docs that lag the code by even a week are docs that already lie.
  - Instructions that hide the decision or leave the owner unable to explain its consequences.
  - Wiki-style documentation that grows by accretion in a place the agent is never told to look.
agent_instructions:
  - When asked to do non-trivial work, name the documents you read first and quote the sentences that constrained your approach. If you cannot name them, ask for them before generating code.
  - When you observe that the operator's documentation does not reflect a constraint they just stated in chat, propose adding the constraint to the appropriate doc so the next session inherits it.
  - When a piece of documentation contradicts the current code, surface the drift. Do not silently make the code match the docs or vice versa.
  - When you make an architectural choice, propose writing it into a doc (an ADR, AGENTS.md, an overview) rather than carrying it in conversational memory.
  - Before declaring work complete, confirm which documentation was updated to reflect the change. If none, ask whether docs need updating.
related:
  - agents-md-vs-readme
  - context-quarterback-the-onboarding-map
  - documentation-as-architecture
  - documentation-file-naming
  - documenting-for-your-agent
  - naming-conventions
  - set-up-a-documentation-system
  - state-ownership
  - work-with-agents-through-documentation

---

# Documentation for Agent Alignment

Traditional software engineering treats documentation as a courtesy to the next human who will work on the code. The next human has continuous memory. They read a file once, and the content sticks. Documentation, in that world, is mostly a one-time export.

An agent can recover files and [saved notes](contextqb://references/setup#agent-memory). It can also retrieve yesterday’s decision instead of today’s. The person approving a change needs to recognize the difference.

That changes who documentation is for, and when it pays off.

## The rule

**Choose the reader by the job.** Navigation instructions should get an agent to the right source quickly. When a document sets a permission, records a decision or changes a promise, the person accountable for that choice has equal standing.

Try two checks. Can the operator explain who approved the decision, why and where it stops? Can a fresh agent find the current version and apply it to a borderline example? A document can pass one check and fail the other.

## The five questions to ask of any document

Before writing a doc, or when wondering whether an existing one is worth keeping, ask:

1. **Will my agent read this in the next session?** If no, why does it exist? Either make it the kind of document the agent reads, or, if it no longer describes the project, move it to your archive under your project's archive policy (the _Append, Don't Overwrite_ principle describes it) so it stops being read as current without losing the history. Your tool's own memory notes are a different matter: if your tool keeps them, read what it saved now and then, promote the true facts into a project document, and correct or delete the wrong notes in the tool.
2. **Which decision would be hard to recover?** Look for approved exceptions and promises the code alone cannot explain.
3. **Is this aspirational or actual?** A doc describing a future state the project is not yet in is worse than no doc. The agent reads it as truth and builds toward a target you did not choose.
4. **Is this short enough to live directly in a prompt, or is it referenced from the project map?** The project map is a short file, such as `context.qb.yaml`, that a new session reads first to learn what the project contains and which documents to open. Either is fine; uncertainty between the two is not.
5. **Will I actually link my agent to this, or will I assume it is "in the project somewhere?"** Documentation that is never in the context window does not exist for the agent.

If any answer is uncomfortable, the document is mis-shaped.

## The two-audiences trap

A long onboarding story can bury an instruction. A terse instruction can hide the reason for an exception. Put the current decision first and link to the explanation. Apply this to the records in [Documentation as Architecture](contextqb://principles/documentation-as-architecture).

## The "I'll document later" tax

If two sessions independently propose removing the same compatibility rule, find out why. A short explanation next to the decision may prevent another mistaken change. Try the same request in a new session and see whether the rule survives.

## What this principle does not say

- It does not say to document everything. Keep documents that help someone make, check or explain a decision.
- It does not say to write more. A short rule and a link to the current decision may be enough.
- It does not say agents are the only readers. Test authority records with both the responsible person and a fresh session.

## The growth path

Operator-only today is fine. The **operator** is the person directing the work: you decide what the agent does and whether to accept the result. If you are the only person on the project, the agent is your only collaborator. Documentation focuses on keeping that collaboration on-architecture.

As the team grows, ask a new contributor to find the decision and explain its limits. Repair any gaps exposed by that check.

The teams that arrive at the team-stage with no documentation discipline find themselves writing both the agent-alignment docs and the human-onboarding docs at the same time, under deadline, from memory. That is the avoidable cost.

## How to ask an agent to enforce this

> First, list the files you actually loaded at the start of this session, and say how each one got there (loaded by your tool, pointed to by another file, or read because I asked). Then, for every documentation file in this repository, evaluate it against the five questions: (1) will my agent read this in the next session? (2) which approved decision or exception here would be hard to recover from the code? (3) is this aspirational or actual? (4) is this short enough to live in a prompt, or is it referenced from the project map (context.qb.yaml or this project's equivalent)? (5) will I actually link my agent to this? For each file, give a brief verdict and the next action — keep, shorten, split, archive (under this project's archive policy), or rewrite for a clearer audience. Do not rewrite anything yet; produce the verdict list first. For any document granting authority, ask the operator to explain its decision and have a new session locate and apply the current rule.

To see the result from the agent's side, run the fresh-session test in [Documenting for Your Agent](contextqb://guides/documenting-for-your-agent).
