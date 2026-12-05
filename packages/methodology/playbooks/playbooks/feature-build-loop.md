---
id: feature-build-loop
title: Run a Feature Build Loop From an Approved Plan
summary: A planner-executor loop that turns the seven-section feature brief from the feature-planning playbook into shipped code, with each section verified against the actual implementation before the next tranche begins.
version: 0.7.0
problem: |
  An approved feature plan does not ship itself. Letting an agent execute the plan top-to-bottom in one session reproduces every failure mode the plan was supposed to prevent — the agent picks the easiest place to put each line, edge cases get acknowledged but not handled, and "done" means "the agent said so."
when_to_use: |
  After the feature-planning playbook has produced an approved feature brief, and before any code is written. The brief is the input contract. If you do not have an approved brief yet, run feature-planning first.
expected_outputs:
  - A working feature whose behaviour matches the approved brief, end to end.
  - A tranche history log showing what was built, what drifted, what was rolled forward, and what was learned.
  - A status-tracked version of the original brief, with each of its seven sections marked VERIFIED against the actual implementation.
  - A feature contracts entry listing the public surface the feature now exposes (types, state shape, orchestrator entry point) for future agent sessions to respect.
audience:
  - novice-builder
  - founder
  - operator
  - developer
  - agent
journey_stage: 3
journey_rank: 50
related:
  - agent-instructions
  - architectural-hardening-loop
  - directing-your-first-feature
  - feature-planning
  - launch-day-checklist
  - refactor-planning
  - review-an-agent-workstream
  - run-a-multi-agent-workflow
  - run-an-agent-workstream
  - test-an-integration-failure
  - turn-a-feature-brief-into-checks
  - work-with-agents-through-documentation
related_principles:
  - anti-spaghetti
  - documentation-as-architecture
  - failure-modes
  - match-rigor-to-consequences
  - orchestration
  - refactor-with-duplicates
  - separation-of-concerns
  - state-ownership
  - the-plan-is-the-contract
tags:
  - features
  - build
  - governance
  - planning

---

# Run a Feature Build Loop From an Approved Plan

The feature brief and its tranche log govern this loop's implementation details. A **tranche** is one bounded batch of the plan's work: built, then checked against the plan before the next batch begins. The **tranche log** is a running record at the bottom of the brief of what each batch built, what the check found and what changed. When the work extends beyond code or beyond this loop, the [agent workstream](contextqb://playbooks/run-an-agent-workstream) method shows one way to keep the wider objective, relationships, decisions, and continuity in a shared record.

This playbook is the executor for the artifact produced by [`feature-planning`](contextqb://playbooks/feature-planning). The plan defines the contract; this loop ships against the contract without letting the agent invent architecture along the way.

Choose the path below before preparing a full brief. The governed loop starts from an approved seven-section feature brief and an explicit "Implement plan as written" approval. [Plan a Feature Before Letting the Agent Code](contextqb://playbooks/feature-planning) supplies the format for either path.

## Why one-shot execution fails the plan

You wrote the plan to prevent three failure modes. A single-session execution reproduces all three:

- **Plan amnesia.** The agent reads the plan, starts coding, and by file three has stopped re-checking it. The plan becomes background noise.
- **Edge-case theater.** "Edge cases and risks" gets acknowledged in chat ("yes, I'll handle empty state") and never lands in code. The agent self-reports completion against the plan without anyone walking the actual implementation.
- **Scope creep into out-of-scope.** While implementing one section, the agent notices something adjacent that "would be quick" and ships it anyway. The "Out of scope" list is the first casualty.

The build loop is designed to defend against all three.

## When to use the loop, and when not

Size the process to the consequences of the change, as in [Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences). Use the loop when any of these is true:

- a mistake could harm who can see or do what, private data, money, stored records or a service people depend on;
- a mistake would be hard to undo;
- the plan needs more than one tranche, introduces a new state owner or needs several parts to work together;
- a serious unknown remains about a consequential change after a small read or reversible trial.

Otherwise, take the small-change path: short brief or plan → build → run the agreed check → your own use of the feature. Existing authorization for the change carries it, unless your project's rules call for a separate approval. That keeps the contract and a real check without the tranche machinery. Add one independent review ([Review an Agent Workstream Result](contextqb://prompts/review-an-agent-workstream)) when your project's rules require it or the change turns out to matter more than it first appeared. Then accept the change only after that review passes. If the small change grows past its boundary, stop and plan it fully. "When the loop is done", near the end of this page, explains what accepting means with and without pull requests.

## The shape of the loop

Carry the acceptance examples from the approved brief into verification. For a save-and-reopen requirement, a screenshot of a saved record is insufficient: the check must exercise reopening and read the expected values. Use [Turn a Feature Brief Into Checks](contextqb://playbooks/turn-a-feature-brief-into-checks) to attach that mapping to this same feature record, including simulated dependencies, unrun checks and limits. It supplies the evidence design; this loop continues to own implementation and review.

```
   approved plan ──▶ tranche planning ──▶ execution ──▶ verification ──┐
                          ▲                                            │
                          │                                            │
                          └──────── roll-forward of failures ──────────┘
                                            │
                                            ▼
                              feature contract extraction
                                            │
                                            ▼
                                  (occasional) plan revision
```

The plan is the map. The tranche is the unit of work. Verification walks the plan's seven sections against the code. Plan revision is the escape valve when reality contradicts the plan.

## The governed loop: roles, independence, evidence and authority

This section is the one shared description of how a governed loop works. The [architectural hardening loop](contextqb://playbooks/architectural-hardening-loop) uses the same mechanics and links here; only its input (an audit instead of a plan) and its extracted artifact (invariants instead of feature contracts) differ.

**Roles.** The loop needs three separated roles:

- **Planner.** Reasons about the plan. Defines tranches. Never executes code changes.
- **Executor.** Implements one tranche. Preserves existing behavior outside the tranche scope. Reports completion in a structured format. Never self-certifies.
- **Verifier.** Checks the completed tranche against the plan and the actual code, in a context that did not produce it. In this playbook the planner, started fresh, does the verifying; the executor never does.

What matters is separation of _role and context_, not separate app windows. In a tool with subagents or parallel lanes ([which tools describe them](contextqb://references/tools#agentic-ides)), the planner can run in your main session, hand each tranche to an executor subagent or lane, and have a fresh session or subagent verify. If you run planning, execution and verification in the same context, the loop collapses into single-shot execution.

**Independence.** A verifier counts as independent only when it did not produce the work and is given the plan (or audit), the governance record (the status-tracked brief and its tranche log, described below) and the actual artifacts. The executor's completion report is a claim for the verifier to test, not evidence. A different model can add variety to verification; it does not by itself make it independent. [Review an Agent Workstream Result](contextqb://prompts/review-an-agent-workstream) is a ready-made independent-review prompt.

**`SHIPPED` versus `VERIFIED`.** `SHIPPED` means the executor claims the item is done. `VERIFIED` means a verifier checked the actual code and evidence and agrees. Only the planner (as verifier) moves items to `VERIFIED`. The gap between the two counts is the loop working.

**Evidence.** Prefer evidence that can be re-run over prose: a test that exercises the item, the command that ran it and its exit status, a diff limited to the named surfaces. A passing test for each edge case or invariant is stronger than a `file:line` reference alone.

**Roll-forward first — for the agreed commitments.** Anything the plan (or audit) committed to that is incomplete, inaccurate or regressed, and any failed safeguard, becomes the first task of the next tranche, and holds any action that relies on it. An unrelated improvement or new idea found along the way is not rolled forward: list it as a follow-up for the operator to decide, or add it to the workstream's discoveries if one exists. Nor is behavior that works as agreed but gets in the way of the need the plan was written for: that goes to the operator as a proposed revision (see "Plan revisions", below).

**Reuse evidence that still applies.** A result from an earlier pass still counts when the claim, the code and behavior it covers, the configuration and the conditions it ran under have not changed. Repeat what the tranche changed, and what needs fresh or independent evidence.

**Recorded authority.** The approved plan (or audit) and its tranche log are the authority. When reality contradicts them, or use shows that what they require gets in the way of the need they were written for, the planner revises the affected section on the record and the operator re-approves before the affected work continues. A tranche never silently widens its own scope.

In this loop the planner also walks each of the seven plan sections and extracts feature contracts. See [`agent-instructions`](contextqb://playbooks/agent-instructions) for how to write document-producing prompts that hold an executor to a structured output.

## The seven-section plan as the governance document

This is the load-bearing tie-in. The feature brief is not a one-time artifact — it becomes the loop's living governance document. Each section gets a status field and is walked at every verification pass.

| Plan section          | Verification question (Phase A)                                               | Status taxonomy                                      |
| --------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------- |
| 1. Goal               | Does the feature, end to end, do what the goal sentence says?                 | `UNTOUCHED` / `IN PROGRESS` / `SHIPPED` / `VERIFIED` |
| 2. Surfaces touched   | Did changes stay inside the named surfaces? Any unauthorized surface touched? | per surface, same statuses                           |
| 3. New modules        | Were the named modules created? Does each have a single responsibility?       | per module, same statuses                            |
| 4. State plan         | Is state owned where the plan said? No copies, no drift?                      | per state-owner pair                                 |
| 5. Orchestration      | Is the named file/function actually coordinating, or did orchestration leak?  | single status                                        |
| 6. Edge cases / risks | Was each named edge case actually handled in code, or only acknowledged?      | per edge case, same statuses                         |
| 7. Out of scope       | Did the executor stay out? Any creep gets reverted in the next tranche.       | `CLEAN` / `CREEP DETECTED — ROLL FORWARD`            |

The planner does not invent verification criteria — they are already in the plan. This is what makes the loop honest. A claim of "feature complete" can be checked against seven concrete probes; the planner cannot wave it through and the executor cannot self-certify around it.

Add a **tranche history log** at the bottom of the plan. Per tranche, record:

- What was attempted.
- What was actually completed (with line-of-code evidence).
- What was incomplete or inaccurate.
- Remediation rolled forward into the next tranche.
- Follow-ups outside the brief, left for a later decision.
- Plan revisions made (see below).
- Feature contracts extracted.

This is [`documentation-as-architecture`](contextqb://principles/documentation-as-architecture) applied to feature-build governance: the log is the operational memory of how the feature actually shipped, not how it was claimed to ship.

## What a tranche looks like

A feature is bounded — the plan defines the universe — so feature-build tranches are usually smaller and fewer than hardening tranches. Most features ship in one to three tranches. A common decomposition:

- **Tranche 1 — Foundations.** New modules + state plan. Establish ownership before anything depends on it. Outputs: the named modules exist with single responsibilities; state lives where the plan said.
- **Tranche 2 — Orchestration and the happy path.** Wire the orchestrator. The Goal sentence is demonstrable end-to-end. Outputs: the named coordinator coordinates; one user can complete the feature flow with no errors.
- **Tranche 3 — Edge cases.** Every named risk handled and verified, in the order the plan listed them (most likely failure first). Outputs: each item in section 6 has a corresponding handler in code.

A tranche definition contains, at minimum:

- Tranche name / number.
- Plan sections it advances (which of the seven).
- Audit items / brief items it converts to `SHIPPED`.
- Remediation items carried forward from the last verification pass.
- Architectural rationale tied to the plan.
- Expected files / components / services impacted (cross-checked against "Surfaces touched").
- Implementation constraints (must include "Out of scope" verbatim as a guardrail).
- Verification requirements — phrased as questions against the seven sections.
- Risks (often a subset of the plan's section 6).

Cross-reference: [`refactor-planning`](contextqb://playbooks/refactor-planning) describes the same decomposition discipline applied to a refactor; a feature-build tranche is the same shape with a feature plan as input instead of a refactor brief.

## Verification — walking the seven sections

Verification is the step that turns the plan from a one-time artifact into a contract. The planner, in a fresh session, walks the plan before any new tranche is planned. Every pass includes the Goal and Out-of-scope walks and every section the tranche could have affected. For a section the tranche did not touch, the planner may carry forward its earlier result, saying so and why it still applies. Before the feature is accepted, every one of the seven sections has a current result:

1. **Goal walk.** Open the feature. Use it as the person it is for would, with representative data. Does that person achieve the Goal sentence and the need behind it? An agent that can drive a browser can walk the flow and report what it saw, but your own use of the feature is the standard. If yes, mark Goal `SHIPPED` (only `VERIFIED` after every other section is also clean). If something the brief agreed gets in the way, see "Plan revisions" below.
2. **Surfaces walk.** Diff the tranche against the surfaces named in the plan. Any file changed outside the named surfaces is unauthorized — surface it as a finding, decide whether to revert or to revise the plan.
3. **New modules walk.** For each named module: does it exist? Does its content match its stated single responsibility? Or has it grown a second concern already?
4. **State walk.** For each piece of state: where does it live in the code? Does that match the plan? If the plan said "owned by the server" and you find a parallel client copy, that is drift.
5. **Orchestration walk.** Open the named coordinator. Is it actually orchestrating? Or did the executor put orchestration into a component / hook / handler instead?
6. **Edge cases walk.** For each named risk the tranche addressed or could have affected: find the code that handles it and the check that exercises it, and run the check. A passing automated test (command and exit status recorded) is the strongest evidence where a regression would matter and a repeatable test can catch it. For a low-consequence case, a recorded manual check can be enough. The list of test names is something the operator can read. If you cannot find the code, the case is not handled — only acknowledged. Roll it forward.
7. **Out-of-scope walk.** Diff the tranche against the "Out of scope" list. Any item that crept in: revert, or escalate to a plan revision (see below).

Write the result of each walk into the plan's status fields. Update the tranche history log. The first time you do this honestly, the rate of `VERIFIED` items will be lower than the rate of `SHIPPED` items. That gap is the loop working — it is the difference between what was claimed and what was actually built.

For the failure-mode taxonomy that informs walks 4–6 in particular, see [`failure-modes`](contextqb://principles/failure-modes).

## Plan revisions — when reality contradicts the plan

The hardening loop has no plan to revise; it records a disputed rule in its audit entry for the owner instead. The feature plan can be wrong. You will discover this during execution, usually at walk 1, 4 or 5, when the executor reports that the goal can't be met as planned, or that a piece of state or the coordinator can't live where the plan put it.

Use can also show the plan is wrong while every check, and even the Goal sentence, passes. Compare what happened with the need the brief was written for. In the library example below, suppose the brief had agreed exact-title search. "Find an item by name" passes, but staff with a half-remembered title must scroll for minutes before they find it. A person who can finish, but only with avoidable effort, is still evidence; one clear observation is enough to raise it, and the owner decides whether it matters. If instead the code fails a sound requirement, that is a defect: roll the repair forward as usual.

When this happens:

1. **Stop the affected work.** Do not silently roll forward, and do not patch around agreed behavior. Silent roll-forward turns the plan into a fiction — and a fiction is worse than no plan, because future agents will read it as truth.
2. **Return to feature-planning.** Revise the affected sections of the brief. Strike through revised lines (`~~old~~ new`) for substantive changes. If one line has been revised several times, move its history to a short revision history table near the top of the brief, one Date / Event row per change. Mark the change in the tranche history log with the rationale. When the trigger came from use, record what the person attempted, what happened, the passing result against the old requirement (keep it; it is still true) and the decision that belongs to the owner. Carry forward the checks whose claims still apply.
3. **Re-approve.** "Implement revised plan as written" — the contract is amendable, but only deliberately. A change to the Goal, the promise or the architecture goes through this same approval and log. Work the revision does not affect continues under the existing approval.
4. **Resume the loop** with the revised brief as the new input.

### A small revision record

This invented example shows what the record looks like. A library wants staff to find any item in its catalogue by name. The brief's goal says exactly that. Its state plan loaded and displayed the entire catalogue before the screen became usable. The approved scope records a response-time target for the search screen.

During tranche 1's goal walk, a check with a representative test catalogue of 10,000 items found the screen far too slow for the agreed task. The tempting fix would be to load only the first 50 items, which would quietly make most of the catalogue unsearchable. Instead the executor reported a plan-reality contradiction, and the planner stopped and proposed a revision to the affected sections:

```markdown
## 1. Goal — UNCHANGED

Staff can find an item anywhere in the catalogue by name.

## 4. State plan — PROPOSED REVISION (awaiting approval)

~~The screen loads the whole catalogue and searches it on screen.~~
The catalogue store remains the source of truth for every item. A search asks
the store for matching items and returns them in bounded pages.
Owner of the current search text and the displayed page of results: the search
screen. It never holds a copy of the whole catalogue.

## Tranche history log

### Tranche 1 — verification ([date])

- Goal walk: FAIL. With the 10,000-item test catalogue, the screen misses the
  response-time target recorded in the approved scope.
- Rejected shortcut: load only the first 50 items and search those; items
  beyond them would become unfindable.
- Proposed revision: search the complete catalogue; display bounded pages.
- Unchanged requirements: every matching item remains reachable; loading and
  failed-search states are explained honestly.
- Authority: [record the operator's actual approval here before this runs]
- Next checks: find an item beyond the first page; follow later pages of
  results; test no matches and a failed search; repeat the agreed timing check.
- Review state: proposed; no implementation or verification claimed here.
```

The values in this record are illustrative. The bracketed lines are placeholders: a real record carries the actual date and the operator's actual approval, and nothing here claims that approval was given. Once it is, the executor makes that bounded change, and a fresh review examines the result against the preserved goal. The record then states what actually ran and what remains open.

Someone who has never read code can tell from this record what was planned, what was found, what is proposed and what is still waiting for a decision. The state plan keeps two things apart: where catalogue data lives (the source of truth) and which part is responsible for the search text and the page currently shown (the owner), as [State Ownership](contextqb://principles/state-ownership) distinguishes. The old line stays visible, so a later session won't restore load-everything from an outdated note. In your own build loop, make a proposed adjustment distinguishable from an approved one, and delivery distinguishable from verified behavior.

Without this step, the loop devolves into rationalization: every divergence becomes a discovery, every shortcut becomes a feature. Plan revision is what keeps the brief honest as the source of truth.

## Feature contracts — the extracted artifact

Hardening extracts _invariants_ — universal architectural rules. Feature-build extracts _feature contracts_ — the public surface this specific feature now exposes that future agent sessions must not silently break.

The examples below come from a different invented project: an online shop's checkout feature, introduced here only to show what feature contracts look like. The file and function names are illustrative.

- The orchestrator at `apps/web/src/app/checkout/orchestrate.ts` is the single entry point to the checkout flow. Other surfaces invoke it; they do not duplicate its logic.
- Cart state is owned by the server cookie; the client only reads. Never write cart state from the client.
- Webhook signatures are verified in `verifyWebhookSignature`. Adding a new webhook handler must call this verifier first.
- The `OrderStatus` type is the union of these five literals; adding a sixth requires updating the renderer in three named files.

After each tranche, the planner writes any new contracts into the feature's own README, an `AGENTS.md` cross-reference, or `docs/architecture/invariants.md` (or your project's equivalent) if the contract has system-wide reach. Cross-reference [`anti-spaghetti`](contextqb://principles/anti-spaghetti) for what these contracts defend against.

## Prompt 1 — Kickoff (one-time)

Use this once, after the feature plan has been written and approved per [`feature-planning`](contextqb://playbooks/feature-planning). The kickoff prompt converts the brief into a governance document and plans Tranche 1. **It does not execute any code changes.**

Run this in your **planner** session. Planning-mode names differ by tool ([reference](contextqb://references/setup#planning-modes)); a planning mode does not by itself stop every action, so the prompt also says not to execute changes.

> If your tool has a planning or read-only mode, use it for this turn.
>
> We are establishing a feature build loop for an approved feature plan.
>
> Approved feature brief: **\[path]**
> Supporting context (context.qb.yaml, AGENTS.md, related ADRs): **\[paths, if any]**
>
> Treat the feature brief as the contract. The codebase is the source of truth for what currently exists; the brief is the source of truth for what we are building. Verify every claim against actual implementation reality before planning any tranche.
>
> ### Task 1 — Prepare the brief as a governance document
>
> Update the brief format so each of the seven sections is status-tracked. Use the taxonomy: `UNTOUCHED`, `IN PROGRESS`, `SHIPPED`, `VERIFIED`, plus `CLEAN`/`CREEP DETECTED — ROLL FORWARD` for section 7.
>
> Add a **tranche history / execution log** section at the bottom. This will function as the durable record for the build process. It must support: tranche summaries, verification findings per plan section, plan revisions with rationale, feature contracts extracted, deferred edge cases, scope creep events, cross-cutting concerns.
>
> ### Task 2 — Plan Tranche 1
>
> Identify the first architecturally coherent tranche. The tranche must:
>
> - prioritise foundations (new modules + state plan) before orchestration or edges
> - maintain low blast radius
> - preserve deployability of the rest of the codebase
> - avoid mixing unrelated concerns
> - advance one or more of the seven plan sections, named explicitly
> - reproduce the brief's "Out of scope" list verbatim as an implementation constraint
>
> Produce, for Tranche 1:
>
> - Tranche objectives.
> - Plan sections this tranche advances (which of the seven).
> - Brief items this tranche converts to `SHIPPED`.
> - Architectural rationale referencing the plan.
> - Expected files / components / services impacted, cross-checked against "Surfaces touched."
> - Implementation constraints (including the verbatim "Out of scope" list).
> - Verification requirements, phrased as questions against the seven sections.
> - Risks (drawn from the plan's section 6 plus any new ones surfaced by codebase review).
> - Feature contracts the tranche is expected to establish.
>
> Also surface:
>
> - any plan section that appears inaccurate or inconsistent with the actual codebase
> - hidden dependencies between plan sections
> - sequencing concerns affecting later tranches
>
> **Do not execute any implementation in this turn.** This pass is for governance preparation, tranche planning, and dependency analysis only.

After this turn returns, hand the Tranche 1 spec to a **separate executor session** for implementation.

## Prompt 2 — Loop continuation (recurring)

Use this for every cycle after Tranche 1 has been executed. Run it in a **fresh planner session** — not the session that planned the previous tranche, and never the session that executed it.

> If your tool has a planning or read-only mode, use it for this turn.
>
> We are continuing the feature build loop for an approved feature plan.
>
> Approved feature brief (governance version): **\[path]**
> Last completed tranche: **\[tranche name / number]**
>
> Your first responsibility is a full verification pass on the last tranche, against the actual codebase — not against the executor's completion notes.
>
> ### Phase A — Walk the seven sections
>
> Always do the Goal and Out-of-scope walks, and walk every other section the last tranche could have affected. For a section it could not have affected, you may carry forward the earlier result: say which result and why it still applies (same claim, code, configuration and conditions). Report findings:
>
> 1. **Goal walk.** Use the feature as the person it is for would, with representative data. Does that person achieve the Goal sentence and the need behind it (the situation the brief was written to address; ask me if the brief doesn't record it)? Report anything that gets in their way, including avoidable effort when they can still finish.
> 2. **Surfaces walk.** Diff the tranche. Any file changed outside the named surfaces is unauthorized — surface it.
> 3. **New modules walk.** Each named module: exists? Single responsibility? Or has it grown a second concern?
> 4. **State walk.** Each piece of state: where does it live? Does it match the plan? Any parallel copy is drift.
> 5. **Orchestration walk.** Is the named coordinator actually orchestrating? Has orchestration leaked into a component, hook, or handler?
> 6. **Edge cases walk.** Each named risk the tranche addressed or could have affected: where in the code is it handled, and which check exercises it? Run the checks and record the command and exit status. If you cannot find the code, the case is acknowledged but not handled — roll forward.
> 7. **Out-of-scope walk.** Any creep into the "Out of scope" list: revert, or flag for plan revision.
>
> Sort every issue you find:
>
> - **A missed commitment from the brief, a regression or a failed safeguard** — the code fails something the brief requires: explain the gap, assess severity, propose remediation and make it **the first task** in the next tranche. Name any action it holds — for example, accepting the feature or using real data.
> - **Behavior the brief agreed, working as specified, that gets in the way of the person's need** — even if every check and the Goal sentence pass: this is my decision, not a repair. Do not patch around it or roll it forward. Take it to Phase B'.
> - **Anything outside the brief** (an unrelated improvement, a new idea, a tidy-up): list it under "Follow-ups for the operator" with one line on why it might matter. Do not add it to the next tranche unless I approve.
>
> ### Phase B — Update the governance record
>
> Update each of the seven sections' statuses based on the walk. Add an entry to the tranche history log describing: what was verified, what was actually complete, what was incomplete or inaccurate, remediation required, follow-ups for the operator, plan revisions made (see Phase B').
>
> ### Phase B' — Plan revisions, if reality contradicted the plan
>
> If any walk surfaced a contradiction between the plan and what the codebase requires (typical for state ownership and orchestration), or evidence that agreed behavior gets in the way of the person's need, do not silently roll forward. Instead:
>
> - identify the specific plan section to revise
> - state the reason in one paragraph (what reality required and why)
> - if the evidence came from use, record what the person attempted and what happened, keep the passing result against the old requirement, and name the decision that belongs to me
> - rewrite the affected section as a proposal
> - list the existing checks whose claims still apply after the revision, and carry them forward
> - log the revision in the tranche history with the rationale
> - flag the brief as requiring my re-approval, and hold the work the revision affects until then
>
> ### Phase C — Plan the next tranche
>
> Identify the next architecturally coherent tranche. It must:
>
> - put remediation items from Phase A first
> - leave out work held for a plan revision
> - advance the next plan section in foundations → orchestration → edges order
> - reproduce the (revised, if applicable) "Out of scope" list verbatim as a constraint
> - preserve deployability
>
> Produce, for the next tranche:
>
> - Tranche name / number.
> - Plan sections advanced.
> - Remediation items carried forward.
> - Architectural rationale.
> - Expected surfaces / components / services impacted.
> - Implementation constraints (including verbatim "Out of scope").
> - Verification requirements as questions against the seven sections.
> - Risks.
> - Feature contracts the tranche should establish or reinforce.
>
> ### Phase D — Feature contract extraction
>
> If the verified tranche established new public surface (types, state shape, orchestrator entry point) that future agent sessions must respect, write the contract into the feature's README or `docs/architecture/invariants.md` (or this project's equivalent) as appropriate. Note the addition in the tranche history log.
>
> **Do not execute the next tranche in this turn unless explicitly instructed.** This turn is for verification, governance updates, plan revisions, contract extraction, and next-tranche planning.

After this turn returns, hand the next tranche to a fresh executor session.

## The executor session — completion-reporting contract

The executor never plans the next tranche and never verifies its own work. Its job is to implement the given tranche and report completion in a format the planner can verify against the seven plan sections. Require this structure in every executor reply:

> ```
> ## Plan sections advanced
> ## Surfaces touched (matched against tranche scope)
> ## Modules created / modified
> ## State changes (where state moved to/from)
> ## Orchestration changes (entry-point file, function names)
> ## Edge cases handled (with file:line references)
> ## Out-of-scope items NOT touched (re-stated for the planner)
> ## Plan-reality contradictions encountered
> ## Tests written and run (command and exit status for each)
> ## Remaining concerns
> ```

The executor must also be told, explicitly:

- The brief is the contract. Do not improvise architecture; if reality requires divergence, or agreed behavior visibly gets in the person's way, surface a "Plan-reality contradiction" rather than improvising a fix.
- Preserve existing behavior outside the tranche scope.
- Do not perform opportunistic rewrites.
- Do not extend the "Out of scope" list silently — every item there is a guardrail, not a suggestion.

## Anti-patterns the loop prevents

- **Plan amnesia.** The seven-section verification walk forces every item back into focus on every cycle.
- **Edge-case theater.** Walk 6 demands a `file:line` reference for each named risk. "I'll handle that" without code is not a handle.
- **Scope creep.** Walk 7 plus the verbatim "Out of scope" guardrail in tranche definitions catches creep before it ships.
- **Silent plan rewriting.** Plan revision is an explicit phase with a re-approval requirement. Drift becomes a deliberate amendment instead of a quiet fait accompli.
- **Self-certified completion.** Planner / executor separation, with verification in a context that did not produce the work, is the same defence the hardening loop uses.

## When the loop is done

The loop has done its job when:

- All seven sections of the plan are `VERIFIED`, each with a current result.
- The Goal sentence is demonstrable end to end, in the use the feature is for, within the limits the brief states — for example, "on a local test copy with sample data". A limit the brief did not agree to is a gap, not a caveat.
- No missed commitment, regression or failed safeguard remains open.
- The "Out of scope" walk reports `CLEAN`.
- All feature contracts are written down in the appropriate location.
- Any review or approval the project or the brief requires is in place.

Follow-ups outside the brief do not keep the loop open. They are recorded for a later decision.

At that point you can accept the feature for the use the evidence supports: let it become the version you use or deploy. If you use pull requests, accepting means merging. If you commit straight to your main line, it means keeping those commits as your current version and deploying or relying on it. Until every walk is clean, the change waits. A walk that finds a blocking gap stops acceptance at that same point, whichever way you work. Evidence from a local test copy supports local use. Letting other people rely on the feature may need the further protection and readiness work that use requires.

The plan, with its tranche history log, becomes the post-hoc record of how the feature was built — useful as a reference for the next person (human or agent) who has to extend it.

## What this is, in one sentence

A governed build loop that turns the seven-section feature brief from feature-planning into shipped code, with each section verified against the actual implementation before the next tranche begins — and with plan revision as the only honest answer when reality contradicts the contract.
