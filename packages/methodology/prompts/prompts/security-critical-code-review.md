---
id: security-critical-code-review
title: Security-Critical Code Review
summary: A code review prompt specifically for security-sensitive changes — authentication, authorization, secrets handling, input validation, and data access.
version: 0.4.0
audience:
  - novice-builder
  - founder
  - operator
  - developer
  - agent
journey_stage: 5
journey_rank: 10
use_case: |
  When reviewing code that touches authentication, authorization, secrets, user input handling, data access, or any security-relevant area. Use before accepting a change to these critical paths: before merging its pull request or, without pull requests, before keeping the commit and deploying it.
variables:
  - SCOPE_PATH
  - CHANGE_DESCRIPTION
expected_output: |
  A structured security review of the code changes with PASS, FAIL, UNKNOWN or N/A verdicts on critical checks, specific vulnerabilities identified, and a recommendation on whether to accept (merge) the change.
quality_standard: |
  Cite evidence for each conclusion. Identify missing evidence and block approval if it could change the decision. Explain the recommendation.
related:
  - ai-integration-security
  - ai-output-is-untrusted-code
  - application-security-baseline
  - review-a-new-feature-for-security-implications
  - review-your-ai-integration
  - think-like-an-attacker
  - trust-boundaries-are-architecture
  - understanding-llms
  - untrusted-by-default
  - run-an-agent-workstream
tags:
  - security

---

# Security-Critical Code Review

This prompt is for reviewing code that touches security-sensitive areas. It's more focused than [Think Like an Attacker](contextqb://prompts/think-like-an-attacker) — instead of broad adversarial thinking, it runs a specific checklist for common security mistakes in critical code paths.

Use it when reviewing changes to authentication, authorization, secrets handling, input validation, or data access. Run it in a session that did not write the change — a fresh session, a second agent, or a person — given the change and what it was meant to do. A different model can add variety; it does not by itself make the review independent.

**Fill in the two values before you paste.** Replace each `{{…}}` placeholder, including the braces:

- `{{SCOPE_PATH}}` — the change to review, named so the reviewer can find exactly it. Either list the files the change touched, for example `app/api/orders/[id]/route.ts, lib/auth/session.ts`, or, if you use git, name the change itself, for example "the uncommitted changes in this repository" or "the commits on branch `order-access` that are not on `main`". The reviewer may read surrounding code to understand the change, but it judges the change.
- `{{CHANGE_DESCRIPTION}}` — one or two sentences on what the change is meant to do, or "none". For example: "Lets a signed-in customer view the details of their own past orders."

Some agentic tools and code hosts can run a review automatically on changes that match a rule — for example, changes touching authentication, secrets or data-access code. If yours can, this prompt is a good one to configure that way, provided the reviewer is not the agent that wrote the change. Pasting it by hand works everywhere.

## The prompt

```text
You are performing a security-focused code review of the following change (a list of files, or a named set of changes): {{SCOPE_PATH}}

Review this change. You may read surrounding code to understand what it affects; mention pre-existing problems outside the change separately, and do not count them toward the verdict unless the change makes them worse.

Change description (or "none"): {{CHANGE_DESCRIPTION}}

Your task is to review this code specifically for security implications. This is NOT a style review or a functional review — focus only on security.

Where you are permitted to run commands, run the project's tests and its dependency and security scanners, and record each command and its result; treat scanner matches as leads to confirm in the code. If a vulnerability would be clearer demonstrated, write a test that exploits it and run it only against a local or test copy, and only if I have authorized it. Do not change the code under review.

## Checklist review

For every check, report PASS or FAIL with evidence, N/A with a reason it does not apply, or UNKNOWN when applicable evidence is unavailable. For UNKNOWN name the missing evidence, who can supply it and whether it could change the decision. Never count an unknown as a pass.

### Authentication (if login/session code is touched)
- [ ] **Brute-force protection** — Are failed attempts rate-limited?
- [ ] **Credential storage** — Are passwords hashed (not encrypted or plaintext)?
- [ ] **Session security** — Are tokens httpOnly, secure, appropriate lifetime?
- [ ] **Logout completeness** — Does logout actually invalidate the session?

### Authorization (if access control is touched)
- [ ] **Check is server-side** — Is authorization verified on the server, not just client?
- [ ] **Check is on the right object** — Does it verify THIS user can access THIS resource?
- [ ] **Check cannot be bypassed** — Is there no path around the authorization check?
- [ ] **Failure is handled** — Does authorization failure return appropriate error (not crash)?

### Input handling (if user input is processed)
- [ ] **Validation exists** — Is input validated before use?
- [ ] **Validation is server-side** — Not just client-side validation?
- [ ] **Type coercion is safe** — No unexpected type conversions?
- [ ] **Output is sanitised** — If input is rendered, is it escaped?

### Secrets (if credentials or keys are touched)
- [ ] **Not hardcoded** — Secrets come from environment, not code?
- [ ] **Not logged** — Secrets are not included in log output?
- [ ] **Scoped appropriately** — Minimal permissions for the use case?
- [ ] **Not exposed** — Secrets don't appear in responses or errors?

### Data access (if database or storage is touched)
- [ ] **Queries are parameterised** — No string concatenation with user input?
- [ ] **Access is scoped** — Only accessing data this user should see?
- [ ] **Deletion is intentional** — Delete operations have appropriate guards?
- [ ] **Sensitive data is protected** — PII/financial data has appropriate handling?

### Error handling (if errors are possible)
- [ ] **Errors don't leak info** — No stack traces, paths, or internal details in errors?
- [ ] **Errors are consistent** — No enumeration via different error responses?
- [ ] **Failures are logged** — Security-relevant failures are recorded?

## Specific vulnerability scan

Look for these specific issues:

1. **SQL/NoSQL injection** — User input in queries without parameterisation
2. **XSS (Cross-Site Scripting)** — User input rendered without escaping
3. **IDOR (Insecure Direct Object Reference)** — ID parameter not validated against user
4. **Path traversal** — File paths constructed from user input
5. **SSRF (Server-Side Request Forgery)** — URLs constructed from user input
6. **Secret exposure** — API keys, tokens, or passwords in code or logs
7. **Missing authentication** — Sensitive endpoint without auth check
8. **Missing authorization** — Auth present but no per-resource check
9. **Mass assignment** — Object properties set directly from user input
10. **Race conditions** — Time-of-check vs time-of-use vulnerabilities

For each vulnerability found:
- **Evidence** — Cite file and line where available, otherwise identify the setting or observed result
- **Issue** — What's wrong
- **Exploitation** — How it could be abused
- **Fix** — Specific remediation

## Merge decision

Based on your review, provide:

**Verdict:** APPROVE / REQUEST CHANGES / BLOCK

**Justification:**
- BLOCK for a critical failure (one that could expose protected data or permit unauthorized action, for example) or any UNKNOWN that could change the decision. State what would clear the hold.
- If APPROVE: State which checks passed for which revision, what was outside scope and why any remaining uncertainty cannot change this verdict.
- If REQUEST CHANGES: List required changes before approval
- No verdict authorizes deployment.

**Confidence:** High / Medium / Low (and why)
```

## When to use this

Run it after the change is written and before you accept it into the version you use or deploy. If you use pull requests (PRs), that is before merging. If you commit directly without PRs, it is before you keep the commit as your working version and before you deploy it. Use it for changes that:

- modify authentication or login code
- change authorization or access control
- handle secrets or API keys
- process user input (forms, APIs, file uploads)
- access sensitive data

This includes agent-generated code that touches any of the above.

## What to do with the output

In the prompt, "merge" means accepting the change. If you don't use PRs, read each verdict as applying to keeping, deploying or building on the commit.

1. **BLOCK** — Hold acceptance and deployment until the critical failure is fixed or the missing evidence settles the decision. Review again.
2. **REQUEST CHANGES** — Address required changes and repeat the review before acceptance. Track optional improvements with an owner in your [workstream](contextqb://playbooks/run-an-agent-workstream).
3. **APPROVE** — This security review found no blocking issue within its scope, so security is no longer a reason to hold the change back. It does not certify the whole change or release as safe, and it does not authorize deployment by itself. Whether to merge (or, without PRs, keep and deploy the commit) remains the owner's decision, after your project's other applicable checks, such as tests and functional review.

If confidence is "Low," consider requesting a second review or doing manual testing.

## Example output

```markdown
## Checklist Review

### Authorization

- [x] **Check is server-side** — PASS: Authorization in `api/orders/[id]/route.ts:15`
- [ ] **Check is on the right object** — FAIL: Line 18 checks if user is logged in, but doesn't verify they own this order
- [x] **Check cannot be bypassed** — PASS: Middleware applies to all routes
- [x] **Failure is handled** — PASS: Returns 403

- [ ] **Production route protection** — UNKNOWN. Ask the operator for the deployed route policy before clearing this hold.

### Input handling

- [x] **Validation exists** — PASS: schema validation (Zod, in this example) at line 8
- [x] **Validation is server-side** — PASS
- [x] **Type coercion is safe** — PASS
- [x] **Output is sanitised** — N/A: JSON response only

## Vulnerability Found

### IDOR in Order Access

**Line:** `api/orders/[id]/route.ts:18`  
**Issue:** Checks `if (!user)` but doesn't check `if (order.userId !== user.id)`  
**Exploitation:** Any authenticated user can access any order by changing the ID parameter  
**Fix:** Add ownership check: `if (order.userId !== session.user.id) return new Response('Forbidden', { status: 403 })`

## Merge Decision

**Verdict:** BLOCK

**Justification:** The IDOR vulnerability allows any logged-in user to view any other user's orders. This is a high-severity authorization bypass.

**Required changes:**

1. Add ownership verification at line 18

2. Obtain the deployed route policy and check the denied case before clearing UNKNOWN.

**Confidence:** High — the vulnerability is clear and the fix is straightforward.
```

## See also

- [Prompt: Think Like an Attacker](contextqb://prompts/think-like-an-attacker) — broader adversarial analysis
- [Principle: Untrusted by Default](contextqb://principles/untrusted-by-default) — input handling mental model
- [Principle: AI Output Is Untrusted Code](contextqb://principles/ai-output-is-untrusted-code) — why agent code needs review
- [Playbook: Review a New Feature for Security Implications](contextqb://playbooks/review-a-new-feature-for-security-implications) — feature-level review
- [Audit: Application Security Baseline](contextqb://audits/application-security-baseline) — comprehensive security audit
