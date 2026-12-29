---
id: understanding-the-context-window
title: Understanding the Context Window
summary: "Tell the chat history apart from what the model can use on this call. Test whether the agent can find and apply the current rule."
version: 0.4.0
audience:
  - novice-builder
  - founder
  - operator
journey_stage: 0
journey_rank: 40
intro: |
  Diagnose a missed instruction by checking what the agent can retrieve, what it actually used and whether it applied the current decision.
tags:
  - context-window
  - llm
  - methodology
  - core
related:
  - build-mcp-for-project-context
  - choosing-your-ide-and-llm
  - context-qb-yaml-vs-rag
  - context-quarterback-the-onboarding-map
  - documentation-as-architecture
  - how-to-use-contextqb
  - mcp-vs-paste
  - resume-an-agent-workstream
  - run-an-agent-workstream
  - set-up-agents-md
  - the-mental-model-of-your-app
  - understanding-llms
  - work-with-agents-through-documentation
  - write-a-context-qb
  - write-an-adr
next_steps:
  - Ask the agent to find the current rule and apply it to one example.
  - Write or update your AGENTS.md so it primes any new session correctly.
  - Add a map if ownership is difficult to find. Check one pointer in a fresh session.
  - When you finish your next coding session, write a one-paragraph handoff note for next time.

---

# Understanding the Context Window

You see a conversation. The model works from what the tool supplies for one call. The two can differ. A rule visible far up the chat may be absent from the current input. A decision stored outside the chat can come back through a file search.

When a booking agent accepts five places, check the rule it used before blaming the length of the conversation. The relevant file may be missing, outdated or perfectly visible but misunderstood.

## What the context window actually is

Imagine a worktable set out for one model call. Between calls the tool can put different material on the table, replace a long discussion with notes or fetch a passage from another room.

The **context window** is the maximum amount of text that fits on the table. It's measured in **tokens** — roughly three-quarters of a word per token. Different models have different table sizes, and the sizes change with each release: the largest frontier windows are very large, while many smaller and locally run models hold far less. Current limits, with the date they were checked, are in the [model families reference](contextqb://references/models#families) and the [open-weight models reference](contextqb://references/models#open-weight).

For perspective: 100,000 tokens is roughly 75,000 words — about one long novel. Large windows sound enormous. In practice, you'll be surprised how fast it fills: a whole-codebase read, a long session's history, and a few tool results can eat a megatoken window faster than you'd think.

## What lives in the context

The tool selects material for each call. That selection can include:

1. **System instructions** about how to behave.
2. **Your request** and relevant conversation history.
3. **Previous responses** or a summary.
4. **File contents** or selected lines.
5. **Results** from searches, commands or other tools.
6. **MCP responses** such as a requested principle.
7. **Project-level primers** — `AGENTS.md` or a tool-specific instruction file your tool loads at session start ([which tools read which files](contextqb://references/setup#agents-md-support)), plus anything those files tell the agent to read, such as `context.qb.yaml`.
8. **Notes the tool saved for itself** — some tools write their own memory notes and load them at the start of each session ([what agents keep between sessions](contextqb://references/setup#agent-memory)).

Material outside this selection can remain available for retrieval. Check what was retrieved before assuming the model used it.

## The two failure modes

### 1. The window runs out

You hit the token limit and the tool makes room. Usually it _compacts_ — collapsing earlier turns into a short summary. That's better than losing them outright, but it's lossy. A summary of "we decided to use SQLite" might leave out the four important reasons _why_, which the agent then violates because the reasons aren't on the table anymore. Or the rule you set in turn 3 about not modifying the public API survives only as a vague line, and turn 80 quietly breaks it.

A tool that drops the earliest messages instead does worse: those are where you established the goal, the constraints, the architecture.

What survives compaction differs by tool. At least one tool re-reads the project's root instruction file from disk after compacting, while instructions you gave only in conversation do not come back ([details by tool](contextqb://references/setup#agent-memory)). That is the practical rule: **the primer carries the constraints, and the status document carries the detail.** Anything that must survive goes in a file, not only in chat.

### 2. An available fact gets missed

A model can overlook a detail even when the input fits. Its location may matter on some tasks. There is no turn number at which an earlier instruction reliably stops working.

Ask the agent to reopen the booking policy, name the current limit and decide whether five places are allowed. A correct quotation followed by the wrong decision suggests a different problem from an inaccessible file. Check the example against the source yourself.

## What a longer conversation costs

Separate the transcript you see, the input selected for each call, material the tool can retrieve later and the usage the provider bills. A file might be supplied again, summarized or omitted. Reused input may receive a [different price](contextqb://references/pricing#model-api) when cached.

Compare two completed tasks using your tool’s usage report. Include retries and the work to reload context. A new session can cost more if it has to rediscover the same facts.

## Strategies (this is the ContextQB methodology)

Here is where the brand earns its name. Every piece of the methodology you'll see on this site is a strategy for managing what's on the table:

### 1. Boot with a primer

Start with the project’s actual rules. Point to the appropriate records when needed.

- **[`AGENTS.md`](contextqb://playbooks/set-up-agents-md)** — operating instructions for the repo. What the project is, what conventions matter, what the agent should and shouldn't do.
- **[`context.qb.yaml`](contextqb://playbooks/write-a-context-qb)** — the boot manifest. The project's map in a structured, machine-readable form.

[Instruction discovery varies by tool](contextqb://references/setup#agents-md-support). Confirm that the agent can apply a relevant rule in the directory where it will work.

### 2. Write decisions down so the table can re-load them

Every meaningful architectural choice should land in an **[ADR (Architecture Decision Record)](contextqb://playbooks/write-an-adr)**. ADRs are referenced in `context.qb.yaml`. When the agent boots and reads the manifest, it sees the list of decisions and can pull individual ADRs into context as needed.

The principle: **a decision in your head exists for one session. A decision in an ADR exists forever.**

### 3. Use status documents for in-flight work

When you're partway through a feature and need to end the session, write a **status document** — what's been done, what's in progress, what's blocked, what decisions you made along the way. The next session reads it as one of the first things and resumes with full context, without you having to re-explain.

It is one of the highest-leverage habits in agentic building: a few minutes of writing at the end of a session saves re-explaining at the start of the next.

When the work spans several passes, needs a review, or needs your decision, the status document can grow into a workstream record: the same idea, plus the approved scope, review evidence, and outstanding decisions. See [Work With Agents Through Documentation](contextqb://guides/work-with-agents-through-documentation).

### 4. Hand off cleanly between sessions

A **session handoff** is a short note (often part of the status document) that captures the last useful moment in a conversation, written specifically for next time. "We were about to refactor `authMiddleware` to use the new RBAC model. The plan is X. The blocker is Y. Start by reading Z."

A checked handoff lets another session resume even if the conversation is unavailable.

### 5. Use the MCP to pull only what you need

The whole point of the [ContextQB MCP](contextqb://playbooks/build-mcp-for-project-context) is that it gives agents a way to pull in specific principles, playbooks, audits, or prompts _by URI_ — without you having to paste the whole methodology into the chat. The agent calls `get_principle` or `get_playbook` only when it needs the content. The rest stays off the table. (The ContextQB MCP serves the methodology and its references. Your own project's files reach the agent through its ordinary access to your workspace.)

Every MCP server is, conceptually, a way to add precise things to the table only when they're needed.

### 6. Don't load files speculatively

Start with relevant files and required instructions. Expand the search when a dependency or contradiction points elsewhere.

### 7. Summarize before you compress

Before a handoff or compaction, preserve the goal, approved limits, current revision, evidence and open decisions in the project record. Compare any generated summary with that record.

### 8. Restart sessions deliberately

Continue while the agent can find the rule and show progress. If it contradicts the rule, have it reopen the source and apply it to an example. If obsolete guidance persists, start a fresh review from a checked handoff. Confirm pending jobs and permissions before resuming.

## How agentic tools help with the context window

Knowing what your tool does for you automatically is half the battle. The other half is doing the things it _doesn't_ do — which is where the methodology in the previous section earns its keep. Every major agentic tool has its own approach to context management. None of them solve the problem completely. They make different trade-offs between **automatic compression** (less work for you, but lossy) and **manual control** (more work for you, but precise).

Four patterns recur across the landscape. Recognising them is more useful than memorising any one tool's features.

### The four patterns

**1. Context compaction** (also called summarization or compression). The tool periodically takes the older parts of a conversation and rewrites them as a shorter summary. The summary stays in context; the original messages drop out. This buys you more room in the window at the cost of some fidelity — the summary loses detail. Some tools do this automatically and silently; some give you a manual trigger, let you say what to keep, or show you what was compacted.

**2. Codebase search.** An agent can search directly or query an index. When retrieved passages inform what the model generates, this is retrieval-augmented generation (RAG).

**3. Persistent memory** (also called long-term memory or agent memory). The tool stores facts about your project, your preferences, or past sessions in a separate store that survives across conversations, and the next session loads from it. This is the part of "the agent learns over time" that's actually real. It can be substantial — some tools write and maintain their own memory files — but it belongs to the tool: often outside your repository, only partly visible, not shared with your other tools or collaborators, and sometimes wrong. Treat auto-saved memories as drafts that earn promotion into `AGENTS.md`: read what your tool remembered, and move the true facts into a document the whole project shares.

**4. Explicit context controls** (also called @-mentions, slash commands, or pins). Manual tools you use to say "load _this_ file, _these_ functions, _that_ documentation page" into the current context. Every modern agentic tool has some version of this. They are the most precise tool but the most labour-intensive.

### Which tool does what

Exactly how each tool compacts, searches, remembers and loads instruction files changes with each release, so ContextQB keeps those details in dated references rather than in this guide:

- [What agents keep between turns and sessions](contextqb://references/setup#agent-memory) — memory files and compaction, for the tools whose documentation was checked.
- [How agentic tools search a codebase](contextqb://references/tools#codebase-retrieval) — indexes, repository maps and on-demand search.
- [Project instruction files each agent reads](contextqb://references/setup#agents-md-support) — `AGENTS.md` and tool-specific files.

Instead of memorising a feature matrix, ask these questions of the tool you actually use (its documentation answers most of them, and you can ask the agent to find out):

- **Compaction.** Does it compact automatically? Can you trigger it yourself, tell it what to keep, or see the summary it produced? Which files does it re-read afterwards?
- **Search.** Does it build an index of your code, or search the files directly each time? Can you see what it retrieved?
- **Memory.** Does it save its own notes between sessions? Where are they stored, and can you read and edit them?
- **Explicit controls.** How do you add a specific file, folder or documentation page to the current context — and how do you remove one?

If the tool compacts silently, ask which source supports the next decision. Reopen that source if the answer is incomplete.

### What this means for the methodology

Ask what the tool retrieved and check the result against the current decision. If it saved an obsolete note, correct it where it is maintained. Keep durable decisions in a project record that other people and tools can inspect.

## How different models handle the context window

Like with [working styles](contextqb://guides/understanding-llms), models differ in how they handle long context, and window sizes differ by model ([current limits](contextqb://references/models#families)).

Try the same decision in a short input and a long one. Can the agent find the controlling passage, apply it and say what it cannot establish? Record the model and setup with the result.

## Common mistakes

- **Pasting a whole log for one error.** Use a minimal approved redacted excerpt.
- **Starting a new chat and re-explaining from scratch.** You should have a handoff doc or `AGENTS.md` primer. If you don't, write one before you start the new chat.
- **Relying on automatic compaction alone.** Check that the summary preserved the decision and its limits.
- **Assuming the agent remembers yesterday.** Some tools keep notes, but you can't count on which ones, or on their being right. If it matters, it's in a file the agent reads.
- **Reading whole files when grep would have done.** Use the agent's search/grep tools first, narrow to the relevant section, then read only that section if needed.
- **Mixing unrelated tasks.** Separate decisions when the agent starts applying one task’s constraints to another.
- **Treating context size as the same thing as model intelligence.** A bigger window doesn't make the model smarter. It just means it's _allowed_ to look at more — not that looking at more will help.
- **Forgetting that MCP responses are context too.** Calling `list_principles` and then `get_principle` for each one is fine when you need them all; not fine when you needed two. Be specific.

## What "good enough" looks like

You're managing context well when:

- [ ] You can name, in plain language, what's currently on the agent's table.
- [ ] You can distinguish a saved record from evidence the agent actually used it.
- [ ] You know where the current rule lives and can test it on an example.
- [ ] You keep going while the checks support progress and know how to prepare a checked handoff if they stop.

## See also

- [Principle: The Context Quarterback — When a Project Needs a Map](contextqb://principles/context-quarterback-the-onboarding-map) — the principle this guide operationalises.
- [Principle: Documentation as Architecture](contextqb://principles/documentation-as-architecture) — why writing things down is what makes context durable.
- [Playbook: Set Up AGENTS.md for Your Project](contextqb://playbooks/set-up-agents-md) — the single most important file for session priming.
- [Playbook: Write a context.qb for Your Repository](contextqb://playbooks/write-a-context-qb) — the structured boot manifest.
- [Playbook: Write an Architectural Decision Record](contextqb://playbooks/write-an-adr) — how to make decisions durable across sessions.
- [Playbook: Build an MCP for Reusable Project Context](contextqb://playbooks/build-mcp-for-project-context) — how to make your own context server.
- [Guide: Choosing Your IDE and LLM](contextqb://guides/choosing-your-ide-and-llm) — choosing and wiring the tool and the model.
- [Guide: Understanding LLMs](contextqb://guides/understanding-llms) — how to diagnose a stalled task and compare models.
- References (dated facts): [model families and context limits](contextqb://references/models#families), [what agents keep between sessions](contextqb://references/setup#agent-memory), [how agentic tools search a codebase](contextqb://references/tools#codebase-retrieval), [model API prices](contextqb://references/pricing#model-api).
