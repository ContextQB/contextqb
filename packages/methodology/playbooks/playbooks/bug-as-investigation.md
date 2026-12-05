---
id: bug-as-investigation
title: Convert a Bug Into an Architectural Investigation
summary: Most bugs are symptoms of a structural problem. This playbook turns a single bug report into a clean diagnosis of what is actually wrong.
version: 0.6.0
problem: |
  Patching the immediate bug fixes the symptom and leaves the structural cause in place. The next bug arrives soon, in a different shape.
when_to_use: |
  When a bug is the second of its kind, or when the obvious fix feels like duct tape.
expected_outputs:
  - A finding that says whether the code breaks a sound requirement or correctly follows a rule that appears to cause the difficulty.
  - For an implementation defect, a diagnosis distinguishing symptom from cause, and the principle being violated.
  - For an implementation defect, a "minimum viable fix" and a "real fix" — clearly separated — with a recommendation on whether the contained fix is sufficient, and what would justify structural work.
  - For a disputed rule, the conflict, the rule's reason and current protections, and the evidence its owner needs to decide.
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 3
journey_rank: 60
related_principles:
  - anti-spaghetti
  - match-rigor-to-consequences
  - orchestration
  - state-ownership
  - the-plan-is-the-contract
related:
  - respond-to-an-outage
  - review-feedback-and-plan-the-next-change
  - run-an-agent-workstream
  - testing-agent-built-software
tags:
  - debugging
  - investigation

---

# Convert a Bug Into an Architectural Investigation

A bug is data. The shape of the bug tells you something about the shape of the system.

If your reaction to a bug is "okay, I'll add an `if` to handle that," you have not finished investigating. The plain trigger for this playbook: **the agent's fix adds an `if` without explaining why the wrong value got there in the first place.** That is a symptom being hidden, not a cause being fixed. It happens in a first build as often as in an old codebase.

## The investigation prompt

You can give the agent a useful starting report without diagnosing the code: “I entered a title and note, pressed Save, closed the app and reopened it. I expected the same values, but the note was missing.” Record the target and steps, using synthetic data where possible. Then ask it to investigate what actually happened. [Testing Agent-Built Software](contextqb://guides/testing-agent-built-software) explains how a failing check can preserve that expectation while the cause is investigated.

**Before you paste.** Replace the first bracketed text with your bug report, and the bracketed “Principles” line at the end with your choice below. Section 4 asks the agent to name the design principle the bug breaks. An agent without the ContextQB library may not know these principles, so give it the ones that fit: attach or paste one or two whose descriptions match your bug. Three that often explain bugs are [state ownership](contextqb://principles/state-ownership) (two parts of the app each think they own the same value), [orchestration](contextqb://principles/orchestration) (nobody coordinates the steps of a workflow) and [anti-spaghetti](contextqb://principles/anti-spaghetti) (a checklist of eight signs of tangled code). If your agent is connected to the ContextQB MCP server, you can instead name the principles you want in the request's last line and the agent will retrieve them from the server. Either way, the agent may cite only principle text it actually has in front of it: what you attached or pasted, or what you named and it retrieved. If you supply none, the agent should describe the structural cause in plain words.

> A bug has been reported: **\[describe the bug, including how to reproduce it].**
>
> Before proposing a fix, produce an investigation document with these sections:
>
> 1. **Reproduction and finding.** Confirm the steps to reproduce, with specific file references showing what code runs. Name the requirement or rule that governs this behavior and quote where it is recorded, or say you found no record. Then say which finding this is:
>    - **Implementation defect:** the code breaks a sound requirement. Where possible, write a failing automated test that reproduces the bug, run it, and report the command and its failing result. Continue with sections 2–7.
>    - **Disputed rule:** the code does what an agreed rule requires, and the rule itself appears to cause the difficulty. Do not write a failing test or describe the code as broken. Report any existing check for the rule and its result; a passing check remains valid evidence. Write section 2, then section 8 instead of sections 3–7.
>    - **Unclear:** say what evidence would tell the two apart, and stop after section 2.
> 2. **Symptom.** What the user sees.
> 3. **Direct cause.** The line or function that produces the wrong behaviour.
> 4. **Underlying cause.** What about the system's structure made this bug possible. If I have attached or pasted design principles, or named principles below for you to retrieve from the ContextQB MCP server and you retrieved them, name the one this violates and quote the part that applies. If retrieval fails, say so. If none fits, or I supplied none, describe the structural cause in plain words. Cite only principle text you actually have from me or retrieved at my request; do not cite principles from memory.
> 5. **Related risks.** Where else this same structural cause could produce a different bug.
> 6. **Minimum viable fix.** The smallest change that resolves the symptom. State its risks.
> 7. **Structural option and recommendation.** Describe the structural change, its scope and risks. Say when the minimum fix with a regression check is sufficient. If you recommend structural work, name the recurrence, user impact or ongoing cost that justifies it. Name any action that should wait because an important failure could still recur.
> 8. **Disputed rule (only for that finding).** Show the conflict between the rule and what the user was trying to do. Identify the original reason for the rule, any protection that still depends on it, and one observation that would help me decide whether to keep or change it. Do not propose a patch around the rule.
>
> Do not change the application code. Be specific. Quote files and lines.
>
> Principles: **\[paste or attach them below, or write "retrieve from the ContextQB MCP: state-ownership, orchestration" — or "none"].**

## How to decide what happens next

The investigation is a diagnosis, not permission to fix. Start from the finding in section 1.

**A disputed rule goes to its owner, not to a fix.** Suppose the app refuses to save a note without a title, and people keep losing quick notes because of it. If the app is meant to save untitled notes and doesn't, that is an implementation defect: repair it as described below. If the title requirement was agreed and the app enforces it correctly, its checks already pass, and another patch would only work around the rule. A report that keeps coming back is a good reason to look at the rule. It doesn't prove the rule is obsolete. Take section 8 to whoever owns the product decision. Keep the rule and its protections in place until they decide; if they change it, that is a change to the plan, approved like any other.

### How to decide between the two fixes

For an implementation defect, you decide which fix to authorize, and size the decision to what the bug could cause ([Match Rigor to Consequences](contextqb://principles/match-rigor-to-consequences)). Either way, keep the reproduction and a regression check that would catch the bug returning.

- **A sound contained fix can be enough.** When the minimum fix removes the cause for this path, the regression check passes and no other code shares the cause, the bug is fixed.
- **Structural work earns its place through recurrence, stakes or cost.** If the same cause appears in other places, if a repeat could harm users' data, access or money, or if carrying the defect keeps costing time, propose the real fix. Weigh that against the cost of the redesign. Record it as a _proposed addition_ in your project's outstanding items (see [Run an Agent Workstream](contextqb://playbooks/run-an-agent-workstream), Step 5), with the investigation as its evidence, so it is neither forgotten nor started without your approval. Approve the structural work separately when the evidence supports it.
- **A serious unresolved cause holds the affected action.** If an important failure can still recur and the contained fix cannot protect against it, hold the action that depends on it, such as a release or letting people rely on the data, until the cause is resolved. Other safe work can continue.

Repairs under a governed plan or workstream still follow its review and approval, and release requirements stay attached to the release.

## Why bother

For an implementation defect, whichever fix you choose, the failing test from step 1 should now pass. That red-then-green pair is evidence you can read without reading the code. A disputed rule has no such pair: its passing check stays on record as evidence that the rule works as written, and the owner decides whether it should stay. A bug fixed without understanding its cause tends to return in a slightly different shape. The investigation costs minutes, and it tells you whether a contained fix is enough or the structure needs to change.
