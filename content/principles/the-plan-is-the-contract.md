---
id: the-plan-is-the-contract
title: The Plan Is the Contract
summary: A plan that nobody verifies against is fiction. When an agent executes a plan, the plan is the contract — each batch of work (a tranche) is checked against it, divergences are deliberate amendments, and "done" means the plan's own sections say so.
version: 0.4.1
category: orchestration
audience:
  - novice-builder
  - founder
  - operator
  - developer
  - agent
journey_stage: 3
journey_rank: 0
tags:
  - planning
  - features
  - governance
anti_patterns:
  - A plan is written, approved, and never re-opened while the agent codes.
  - '"Done" is declared from the agent''s memory of the plan, not from a walk of the plan''s sections against the code.'
  - Reality contradicts the plan mid-build and the divergence is silently rolled forward.
  - The "Out of scope" list quietly ships.
  - The plan is edited to match whatever got built, with no record of the change.
agent_instructions:
  - Before executing any plan section, re-read the plan. After completing one, verify the code against the plan's own words before moving on.
  - "Never self-certify: the session that executed the work is not the session that verifies it."
  - If reality contradicts the plan, stop and surface the contradiction. Do not improvise around it.
  - Treat the plan's "Out of scope" list as a guardrail, not a suggestion. Reproduce it verbatim in every tranche's constraints.
related:
  - append-dont-overwrite
  - audit-a-workstream-record
  - bug-as-investigation
  - documentation-as-architecture
  - failure-modes
  - feature-build-loop
  - feature-planning
  - launch-day-checklist
  - match-rigor-to-consequences
  - orchestration
  - run-a-multi-agent-workflow
  - run-an-agent-workstream
  - start-an-agent-workstream
  - state-ownership
  - work-with-agents-through-documentation

---

# The Plan Is the Contract

**Plain language:** A plan you don't check against is just a wish. When an agent builds from a plan, the plan is the contract — the work is only done when someone has walked the plan, section by section, against what actually got built.

## What it is

In agentic development, a feature plan is not a prelude to the work. It _is_ the work's governance: the record that says what is approved, what may change and how you will know it is done. The plan names the goal, the surfaces that may change, the state ownership, the orchestration point, the edge cases, and — just as important — what is out of scope. Once approved, those sections are the definition of done.

The contract has three properties:

1. **It is checkable.** Every section of the plan is a question you can ask of the codebase: does the state live where the plan said? Did the out-of-scope list stay untouched?
2. **It is amendable — deliberately.** When reality contradicts the plan, the correct move is to revise the plan on the record and re-approve it, not to let the code quietly win.
3. **It outlives the session.** The plan, with its execution log, is the durable record of how the feature actually shipped — readable by any future session that has to extend it.

A plan without those properties is a prompt with delusions.

The contract's size follows the consequences ([Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences)). For an authorized change that is easy to undo, where a mistake could not meaningfully harm the behavior people depend on, a short brief is the whole contract: the outcome, the boundary and one check that could show it failed. A clear request can serve as that brief, and the authorization already given carries it unless the project's rules call for a separate approval. Work with more at stake gets the full plan, its written approval and the governed checking described below. Either way, the contract is checked against what was actually built.

**What can the executor decide?** Choose local variable names, arrange private helper code or adjust test fixtures within the agreed design and permissions. Reopen the plan if a choice changes a promise, needs wider permission, creates a material risk or changes an accepted check. Pause that part while the owner decides. Continue unaffected work within scope.

## Why it matters in agentic dev specifically

Agents are brilliant executors and unreliable accountants. Left alone with an approved plan, three failure modes show up in almost every long build:

1. **Plan amnesia.** By the third file, the agent has stopped re-reading the plan. The plan becomes background noise; the agent is now improvising with confidence.
2. **Edge-case theater.** The plan's risks get acknowledged in chat ("yes, I'll handle the empty state") and never land in code. Acknowledgement is not implementation.
3. **Scope creep into the forbidden list.** While building section 3, the agent notices something adjacent that "would be quick." The "Out of scope" list — the part of the plan you thought about hardest — is the first casualty.

None of these are malice. They are what a fast, confident generator does in the absence of an enforcement surface. The contract is that surface.

## The rule in practice

Larger work is built in **tranches**: bounded batches, each small enough to check on its own. For a catalogue search feature, the first tranche might be searching the whole catalogue by name, including what staff see when nothing matches or the search fails; a later tranche might add filters by item type. Essential failure handling belongs inside each tranche, not in a later batch that may never come.

**Verification walks the plan, not the vibes.** After every tranche, in a fresh session, walk the plan's sections against the actual code. Always check the goal and the out-of-scope list, and every section the tranche could have affected. An earlier result for an untouched section can be carried forward when you can say why it still applies. Before the feature is accepted, every section has a current result:

- The goal: can a user actually do the thing, end to end?
- The surfaces: did anything change outside the named files?
- The state: is it owned where the plan said, or did a parallel copy appear?
- The orchestration: does the named coordinator actually coordinate?
- The edge cases: for each named risk, point at the code that handles it — best of all, at a test that exercises the case and passes. If you can't find the code, the case was acknowledged, not handled. The list of test names is something you can read without reading the code.
- The out-of-scope list: diff against it. Anything that crept in gets reverted or escalates to a plan revision.

The gap between what was claimed and what was found is the contract working. Close the gap before the next tranche begins. That applies to what the plan promised and to failed safeguards. An unrelated improvement noticed along the way is a follow-up for a later decision, not a gap in this contract.

For a short brief, the check is simpler: run the agreed check and look at the result yourself. The agent's report is still a claim, not evidence. Add an independent review when your project's rules or the stakes call for it.

"A fresh session" means a verifier that did not produce the work — a new session, a subagent, a separate review tool or a person — given the plan, the governance record (the plan together with its running log of what was built, checked and changed) and the actual artifacts. The executor's report is a claim to test, not evidence. A different model can add variety; it does not by itself make verification independent. The [feature build loop](contextqb://playbooks/feature-build-loop) describes these governed-loop mechanics in full.

## The amendment is honest, the drift is not

Plans are wrong sometimes. Here is a small invented case. A library's catalogue tool must let staff find any item by name. The approved plan loads and displays the whole catalogue at once. With a small practice dataset that seems reasonable. Then a check using a representative test catalogue of 10,000 items reveals a long delay before staff can use the screen at all.

The agent could quietly load only the first 50 items. The screen would be quicker, but every item beyond the first 50 would become impossible to find. The implementation would have changed the promise while appearing to solve a technical problem.

Discovering that the planned approach fails is normal and useful — it is the plan doing its job of forcing the real constraint into the open. The shortcut is not. The right move keeps the goal and reopens the approach. The executor stops and reports the failed check instead of improvising. The planner proposes searching the complete catalogue while displaying results in bounded pages, and records the failed check, the proposed change and what must still hold true: an item outside the first page must remain findable. The responsible operator approves the revised plan before the changed approach is implemented, and the relevant checks are repeated. Anyone who reads the plan later can tell what was planned, what was found and what was decided. The [feature build loop](contextqb://playbooks/feature-build-loop) shows that record in full, for the same catalogue.

The plan is not a rule against learning. It is how the product promise survives a change in implementation. When your agent reports a constraint, ask which section of the plan needs revision and which acceptance conditions must stay unchanged; a reported constraint is not permission to weaken the goal.

In code-heavy work the same thing happens with technical constraints. For example, the plan puts a step in one part of the app and the framework turns out to require it somewhere else. The response is the same.

Pause affected work. Record the proposed change and reason alongside the current rule. After approval put the new rule first and label the previous rule superseded. Resume against the approved version.

## Signals you're getting this wrong

- **"It's basically done" with no walk of the plan's sections.** Claims are not verification.
- **The plan's edge-case section has no corresponding code.** Theater, not handling.
- **The out-of-scope list shipped.** Nobody enforced the guardrail.
- **The plan and the code disagree and nobody can say when they diverged.** The amendment discipline is missing.
- **The same agent session planned, executed, and verified.** Self-certification is no certification.

## Minimum acceptable posture

You can claim this principle if all of the following hold:

1. **Every change has an agreed contract before execution, sized to its consequences.** For an authorized, easy-to-undo change, a short brief names the outcome, the boundary and a check. For work with more at stake, the contract names the goal, boundaries, evidence, the risks that matter and out-of-scope choices. For software features, the seven-section feature brief supplies it.
2. **Completion is verified against the contract.** For a full plan, a session that did not write the code walks the plan's sections. For a short brief, the agreed check is run and the owner inspects the result, with independent review wherever the project's rules or the stakes require it.
3. **Divergences are amendments** — the plan is revised on the record, never silently abandoned or retro-fitted.
4. **The out-of-scope list is enforced** — it appears verbatim in the constraints of every unit of work.

## How it relates to other ContextQB principles

**Documentation as Architecture** — The plan is load-bearing documentation: it is what the executor reads and what the verifier checks. This principle is that one applied to the moment of building.

**State Ownership** — The plan's state section names owners before code exists. Verification is where you find out whether the ownership held.

**Orchestration** — The plan names the orchestrator. The contract is what keeps the orchestrator from leaking into a hook, a component, and three handlers.

**Match Rigor to Consequences** — Decides how large the contract needs to be. A label change and a data migration both have a contract, and only one needs the full plan and governed loop.

**Append, Don't Overwrite** — Plan revisions preserve the trail: the current rule first, the earlier rule labelled superseded, a log entry for the reason. The contract's history is part of the contract.

## See also

- [Playbook: Plan a Feature Before Letting the Agent Code](contextqb://playbooks/feature-planning) — produces the contract
- [Playbook: Run a Feature Build Loop From an Approved Plan](contextqb://playbooks/feature-build-loop) — enforces the contract, tranche by tranche
- [Playbook: Convert a Bug Into an Architectural Investigation](contextqb://playbooks/bug-as-investigation) — when a bug reveals the contract was never written
- [Principle: Documentation as Architecture](contextqb://principles/documentation-as-architecture) — why the written plan is load-bearing at all
- [Principle: Failure Modes](contextqb://principles/failure-modes) — the taxonomy the edge-case walk draws from
- [Principle: Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences) — how large the contract and its checks need to be
