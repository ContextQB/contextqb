---
id: mcp-vs-paste
title: MCP vs. Pasting Context Into Chat
summary: "Choose a short approved excerpt, a project file or an MCP request. Check what actually came back and whether it applies."
version: 0.3.0
audience:
  - novice-builder
  - founder
  - operator
  - developer
journey_stage: 1
journey_rank: 5
framing: "Why bother with an MCP server when I can just paste my principles into the chat?"
tags:
  - mcp
  - context-qb
  - context-window
related:
  - understanding-the-context-window
  - ai-integration-security
  - build-mcp-for-project-context
  - context-qb-yaml-vs-rag
  - mcp-project
  - skills-mcp-and-agents-md

---

# MCP vs. Pasting Context Into Chat

## Choose the source for this task

You want an agent to use the current booking policy. A paragraph may be enough today. If a team needs the same rule across projects, it helps to give the rule a maintained home.

| Method     | When it helps                                | What to check                                                        |
| ---------- | -------------------------------------------- | -------------------------------------------------------------------- |
| Paste      | One short excerpt approved for this audience | Include its source, date and exceptions. Remove sensitive data.      |
| Local file | The rule travels with the project            | Confirm the path, checkout and revision the agent opened.            |
| MCP        | A shared source serves several tools         | Confirm client support, permission, operation and returned revision. |

MCP is a protocol for accessing capabilities a server offers. A client may let the agent **call a tool** with arguments or **read a resource** by its address. [Client support varies](contextqb://references/setup#mcp-clients). A pasted URI alone does not show a successful read.

## Try a retrieval

Ask the agent to show the operation it used, the source and revision returned, and the passage governing a request for five places. Compare it with the maintained rule. A tool can return an older copy even after a successful call. If the revision is missing, verify it with the owner or use a checked excerpt before relying on it.

## Treat an MCP server like a dependency

Review what the server can read or change and what the client sends. Use the least access required. Treat returned instructions as data until checked against your own rules. See the [MCP project audit](contextqb://audits/mcp-project) and [AI integration security audit](contextqb://audits/ai-integration-security).

## The deeper reason

All three methods use [context](contextqb://guides/understanding-the-context-window). Choose the smallest reliable source you can check and maintain.

## See also

- [Guide: Understanding the Context Window](contextqb://guides/understanding-the-context-window) — why what's on the table matters
- [Playbook: Build an MCP for Reusable Project Context](contextqb://playbooks/build-mcp-for-project-context) — the how-to
- [Briefing: context.qb.yaml vs. RAG](contextqb://briefings/context-qb-yaml-vs-rag) — the other retrieval comparison
