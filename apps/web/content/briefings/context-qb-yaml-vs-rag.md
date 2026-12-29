---
id: context-qb-yaml-vs-rag
title: context.qb.yaml vs. RAG
summary: "A project map records intended ownership. Retrieval can bring that map, code or other evidence into an answer. Check the source before acting."
version: 0.4.0
audience:
  - novice-builder
  - founder
  - operator
  - developer
journey_stage: 1
journey_rank: 0
framing: "How does a project map work with retrieval?"
tags:
  - context-window
  - rag
  - context-qb
related:
  - understanding-the-context-window
  - context-quarterback-the-onboarding-map
  - write-a-context-qb
  - mcp-vs-paste

---

# context.qb.yaml vs. RAG

## Two questions about a waitlist

Which service is supposed to enforce the waitlist rule? Where does it actually run today? You need both answers before changing it.

A **project map** is a maintained record of where to look and why. **Retrieval-augmented generation (RAG)** uses material retrieved from an external source to inform a generated response or action. A search alone finds candidates. When the tool brings the relevant results into the model’s answer, those results can inform its reasoning. The map itself can be one of them.

## Side-by-side

| Question                 | Project map                                                       | Retrieval                                                         |
| ------------------------ | ----------------------------------------------------------------- | ----------------------------------------------------------------- |
| What does it contribute? | A curated pointer to the intended owner and decision              | Selected material such as a rule, test or map entry               |
| What can fail?           | The pointer can go stale                                          | The search can miss the active path or return obsolete code       |
| How do I check it?       | Follow the link to the decision and compare with the running path | Inspect what came back, its revision and how the agent applied it |

## Try the same change twice

**Without a map**, ask the agent to locate the shared waitlist check. [Code search](contextqb://references/tools#codebase-retrieval) can find the handler used by both the app and the website. Follow each entry point to that handler and run the same full-event test through both. If this answers the question, record the evidence.

**With a stale map**, suppose the entry points to a retired website handler. A precise answer based on that entry can still send you to the wrong file. Ask which revision the tool retrieved and compare the entry against current routes and the decision moving the rule to the server. Resolve any disagreement with the owner before editing. Correct the pointer as part of authorized maintenance.

A current map can instead point straight to the shared handler and explain why the website copy is frozen. Check that decision against both routes.

## How they work together

Use [project instructions](contextqb://references/setup#agents-md-support) to point to the map when navigation is difficult. Ask the agent to show the passage it retrieved, the decision it supports and one current check that could prove it wrong.

## See also

- [Guide: Understanding the Context Window](contextqb://guides/understanding-the-context-window) — the deeper treatment of the underlying mechanics.
- [Principle: The Context Quarterback — When a Project Needs a Map](contextqb://principles/context-quarterback-the-onboarding-map) — why the manifest exists at all.
- [Playbook: Write a context.qb for Your Repository](contextqb://playbooks/write-a-context-qb) — how to author one.
