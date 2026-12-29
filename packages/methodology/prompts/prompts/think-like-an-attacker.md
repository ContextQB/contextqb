---
id: think-like-an-attacker
title: Think Like an Attacker
summary: "Check the evidence behind a security protection. Name uncertainty, consequences and a defensive correction when justified."
version: 0.4.0
audience:
  - novice-builder
  - founder
  - operator
  - developer
  - agent
journey_stage: 5
journey_rank: 0
use_case: |
  When reviewing code (yours or agent-generated) and you want a security-focused perspective that goes beyond "does it work?" to "how could this be abused?"
variables:
  - SCOPE_PATH
  - CONTEXT
expected_output: |
  A defensive review of the named protections, supporting evidence, uncertainty and corrections. No substantiated finding is a valid outcome.
quality_standard: |
  Connect each finding to inspected evidence and a defensive change. Distinguish unknown coverage from confirmed failure.
related:
  - ai-integration-security
  - ai-output-is-untrusted-code
  - application-security-baseline
  - failure-modes
  - map-your-attack-surface
  - security-critical-code-review
  - untrusted-by-default
tags:
  - security

---

# Think Like an Attacker

Use this prompt to ask which protections a change relies on and what the available evidence actually shows.

Use it when you're reviewing agent-generated code, before accepting a feature, or when you just want a security sanity check. Paste it into a session that did not write the code — a fresh session, a second agent, or a person. A different model can add variety; it does not by itself make the review independent.

**Fill in the two values before you paste.** Replace each `{{…}}` placeholder, including the braces:

- `{{SCOPE_PATH}}` — list the approved files along the relevant path, such as the profile form, save handler and display component. Leave unapproved dependencies unassessed.
- `{{CONTEXT}}` — anything the reviewer cannot see in the code, or "none". For example: "Anyone can sign up. Profile bios are shown publicly. This is the production app's code, not a demo."

## The prompt

```text
You are reviewing the following code with an attacker's mindset (a folder or list of files): {{SCOPE_PATH}}

Stay within the approved files. Record missing dependencies as coverage limits.

Additional context (or "none"): {{CONTEXT}}

Review the protections the code should provide. Inspect approved material only. Do not interact with live systems or attempt an attack.

For each supported concern, report:
1. The protection and who depends on it.
2. The observed evidence with file and line references.
3. What remains uncertain and what evidence would settle it.
4. The likely impact and severity, with reasons.
5. A defensive correction and how to verify it safely.

Consider these attack categories:

**Input-based attacks**
- Can user input reach places it shouldn't?
- Is there unsanitised input that gets rendered, executed, or stored?
- Are there injection opportunities (SQL, HTML, command, prompt)?

**Authentication and authorization**
- Can someone access resources without proper credentials?
- Can a regular user perform admin actions?
- Can session tokens be stolen or forged?

**AI and agent risks** (if AI is involved)
- Can user input influence AI behaviour in unintended ways?
- Does AI output get executed or trusted without validation?
- Can one user's data leak to another through AI context?

**Data exposure**
- What sensitive data could leak?
- Are secrets, tokens, or credentials exposed?
- Do logs or errors reveal too much?

**Trust assumptions**
- What does this code assume is safe that might not be?
- What happens if a "trusted" third party is compromised?
- What happens if internal services receive malicious data?

Summarize which protections you checked and which remain unassessed. If no finding is substantiated, say so without claiming that the system is secure. Do not invent a finding to fill a section.

Do not attack anything. Where a finding would be clearer with a demonstration, write the test or request that would show it, and run it only if I have authorized you to and only against a local or test copy — never against production or a live service.
```

## When to use this

Run it after the change is written and before you accept it into the version you use or deploy. If you use pull requests, that is before merging. If you commit directly without pull requests, it is before you keep the commit as your working version and before you deploy it.

- Before accepting any feature that handles authentication, payments, or sensitive data
- When reviewing agent-generated code that touches security-relevant areas
- After a "quick fix" that might have unintended consequences
- When something feels off but you can't articulate why
- As a routine check on any code that accepts user input

## What to do with the output

1. **Critical or High severity findings** — Do not accept the change until addressed: don't merge it, or, without pull requests, don't deploy it or build further work on it
2. **Medium severity findings** — Fix before next release
3. **Low severity findings** — Track and fix opportunistically

If the analysis reveals trust assumptions you hadn't considered, update your attack surface inventory (see [Map Your Attack Surface](contextqb://playbooks/map-your-attack-surface)).

## Example output structure

```markdown
## Profile visibility (fictional example)

1. **Protection.** A private profile should stay visible only to its owner.
2. **Evidence.** The view in `profile/view.ts:24` checks ownership. Its test at `profile/view.test.ts:18` covers the owner.
3. **Uncertainty.** The shared preview was outside scope. I could not establish whether it enforces the same rule.
4. **Impact.** If the preview omits the check, a private bio could be disclosed. Exposure is unconfirmed.
5. **Correction and check.** Have the owner verify the shared policy on both views. In an authorized test copy, use invented accounts to confirm the owner sees the bio and a second account cannot.

No failure was substantiated in the inspected view. The preview remains unassessed.
```

## See also

- [Principle: Untrusted by Default](contextqb://principles/untrusted-by-default) — the mental model this prompt operationalises
- [Principle: AI Output Is Untrusted Code](contextqb://principles/ai-output-is-untrusted-code) — turn the same lens on agent-generated code
- [Prompt: Security-Critical Code Review](contextqb://prompts/security-critical-code-review) — checklist-driven companion for security-sensitive code
- [Audit: Application Security Baseline](contextqb://audits/application-security-baseline) — full security audit
- [Audit: AI Integration Security](contextqb://audits/ai-integration-security) — focused on AI surfaces specifically
- [Playbook: Map Your Attack Surface](contextqb://playbooks/map-your-attack-surface) — inventory your exposure
