---
id: harden-your-authentication
title: Harden Your Authentication
summary: Walk through your login, signup, and session management and apply baseline security hardening — rate limiting, brute-force protection, session hygiene, and secure defaults.
version: 0.4.1
problem: |
  Authentication is the front door to your application. If it's weak, nothing else matters. Most applications ship with default settings that are functional but not secure.
when_to_use: |
  Before launch, after adding authentication to a new feature, or when you haven't reviewed auth security in the last quarter.
expected_outputs:
  - A checklist of authentication hardening measures with current status.
  - Configuration changes applied to your auth provider.
  - Documentation of your session policy.
audience:
  - novice-builder
  - founder
  - operator
journey_stage: 5
journey_rank: 10
related_principles:
  - public-endpoints-are-battlegrounds
  - trust-boundaries-are-architecture
  - untrusted-by-default
tags:
  - security
related:
  - authentication-and-authorization
  - authentication-vs-authorization
  - detect-security-drift
  - map-your-attack-surface
  - pre-launch-security
  - triage-your-secrets
---

# Harden Your Authentication

**Plain language:** Your login page is under constant attack. This playbook helps you check that you have the basics in place — rate limiting so attackers can't guess passwords forever, session timeouts so stolen cookies expire, and secure defaults so common attacks don't work.

Use [Authentication vs. Authorization](contextqb://briefings/authentication-vs-authorization) first if the distinction is unfamiliar. This procedure applies when your product has accounts; it does not require adding accounts to a local single-user tool. Record-level permission checks protect private information separately from sign-in hardening. Use controlled test identities and the [Authentication & Authorization Audit](contextqb://audits/authentication-and-authorization) to verify that boundary; a working sign-in screen alone does not show isolation.

## When to use this

- You're preparing to launch and want to verify auth is secure
- You added authentication to a new feature or service
- You haven't reviewed your auth configuration in the last quarter
- You just migrated to a new auth provider
- You've had suspicious login activity (failed attempts, unusual patterns)
- A security audit is coming up

## What you'll produce

1. A **hardening checklist** showing what's configured and what's missing
2. **Configuration changes** applied to your auth provider
3. **Documentation** of your session and access policies

## Before you start

You'll need:

- Admin access to your auth provider dashboard
- Access to your codebase (to check how auth is implemented)
- A test account to verify changes don't break legitimate login

For hosted authentication, start with the [documented provider controls and defaults](contextqb://references/pricing#security-defaults). Check which controls your plan includes. Auth0 distinguishes failed logins from session lifetime limits. Clerk documents account lockout and session duration. Supabase’s per-IP request limit and its session limits answer different questions. A request limit shared by many people behind one IP does not tell you when one account will lock.

Ask the person who manages the account to compare those controls with the effective settings in the intended tenant and environment. Record the scope, units, exceptions and date. Leave any value you cannot confirm marked unknown. Keep credentials and screenshots containing personal information out of the report. Dashboard labels can change. Use the provider’s documentation to find the setting. For a framework library or a custom implementation, check the active configuration and the code that enforces it. See [common provider roles](contextqb://references/tools#managed-services).

**Test on a copy.** Steps 2, 4 and 5 suggest testing failed logins and weak passwords. Do that on a staging or local copy with a test account, not on production, where lockouts and alerts affect real users.

**Who does what.** Split each check by who can actually see the evidence:

- **Your agent** checks what is in the repository: custom login, rate-limiting and session code, cookie and token settings written in code or configuration, and which OAuth scopes the code requests. Ask it to quote the file and line for each answer.
- **You** check what lives outside the repository: your auth provider's dashboard settings (attack protection, session lifetime, multi-factor, password policy, social login connections) and the cookies a real browser receives, on your staging or local copy while signed in with a test account. If you have given the agent supported access to the provider or a browser tool, it can gather this evidence too; record which way each answer was checked.

Changing a provider setting is a decision you make and record in Step 8, not something to hand to an agent without review.

## The example in the table

Step 1 shows a filled-in table for **QuoteKit**, an invented app also used in [Map Your Attack Surface](contextqb://playbooks/map-your-attack-surface) and [Triage Your Secrets](contextqb://playbooks/triage-your-secrets). Dana runs it: a small paid web app that helps freelance designers turn a client's brief into a priced quote. Customers sign in with an email and password, with Google, or with a sign-in link sent by email, through a hosted sign-in service (Clerk); a few partner tools fetch quotes with API keys QuoteKit issues. Those features are why the rows exist. They are an illustration, not a list of sign-in methods your app should offer; your table lists the ways people and machines actually sign in to yours.

## Steps

### Step 1 — Inventory your authentication surfaces

List everywhere users authenticate:

| Surface         | URL/Path         | Provider                | Notes                 |
| --------------- | ---------------- | ----------------------- | --------------------- |
| Web login       | /sign-in         | Hosted provider (Clerk) | Primary user auth     |
| Web signup      | /sign-up         | Hosted provider (Clerk) | New user registration |
| Password reset  | /forgot-password | Hosted provider (Clerk) | Recovery flow         |
| Partner API key | /api/v1/quotes   | Custom                  | Machine access        |
| OAuth           | /sso/google      | Hosted provider (Clerk) | Social login (Google) |
| Magic link      | Email            | Hosted provider (Clerk) | Passwordless option   |

Include any non-standard auth paths (admin login, API authentication, webhook auth).

### Step 2 — Check brute-force protection

**What to verify:**

- [ ] Login attempts are rate-limited
- [ ] Account lockout triggers after N failed attempts
- [ ] Lockout notification is sent to the account owner
- [ ] Rate limits apply per-IP and per-account

**Where to check:** your provider's attack-protection, brute-force or rate-limit settings (you, in the dashboard); for a custom implementation, your rate-limiting middleware, the shared code that runs before each login request (your agent, in the code).

**Starting points, not rules.** Choose a lockout threshold, a lockout duration (increasing on repeat offenses is common) and a per-IP rate limit, and write them down. Compare them with the published standards and provider defaults in the [security defaults reference](contextqb://references/pricing#security-defaults) — for example, some providers lock after around ten failures by default, and standards bodies cap the number rather than prescribing one.

**What to do:**

1. Review current settings in your auth provider
2. Enable attack protection if it's off
3. Set reasonable lockout thresholds
4. On a staging or local copy, test by making failed login attempts with a test account (verify lockout triggers)

### Step 3 — Review session configuration

**What to verify:**

- [ ] Session timeout is appropriate for your use case
- [ ] Sessions expire on inactivity (not just absolute time)
- [ ] Session revocation is possible (logout everywhere)
- [ ] Sessions are bound to IP or device (if applicable)

**Where to check:** your provider's session settings (session lifetime, inactivity timeout, token expiry and rotation), in the dashboard (you). If your app sets its own session or token lifetimes in code, your agent reports those. Some providers' defaults keep sessions open until sign-out, and some session limits depend on the plan — see the [security defaults reference](contextqb://references/pricing#security-defaults).

**Illustrative starting points by tier** (ContextQB's suggestions, not a standard — adjust to your users and record what you choose):

| Use case        | Session lifetime | Inactivity timeout |
| --------------- | ---------------- | ------------------ |
| Public app      | 7 days           | 30 minutes         |
| Sensitive data  | 24 hours         | 15 minutes         |
| Admin dashboard | 4 hours          | 10 minutes         |
| Financial app   | 1 hour           | 5 minutes          |

**What to do:**

1. Match session lifetime to your security requirements
2. Enable inactivity timeout if available
3. Verify users can "sign out everywhere"
4. Test session expiry works as expected

### Step 4 — Enable multi-factor authentication

Multi-factor authentication (MFA) asks for a second proof in addition to the password, such as a code from an app on the person's phone or a passkey, so a stolen or guessed password alone does not open the account. TOTP (time-based one-time password) is the common app-based kind: an authenticator app shows a short code that changes every 30 seconds or so.

**What to verify:**

- [ ] MFA is available to users
- [ ] MFA is required for admin/privileged accounts
- [ ] MFA recovery process exists and is documented
- [ ] MFA options include TOTP (authenticator app), not just SMS

**Where to check:** your provider's multi-factor settings (you, in the dashboard).

**Recommended settings:**

- Offer passkeys (WebAuthn) if your provider supports them — they resist phishing, because they only work on the real site
- Enable TOTP (authenticator apps — for example 1Password or Google Authenticator)
- Require MFA for admin accounts
- Make MFA optional but encouraged for regular users (consider requiring after X days)
- SMS MFA: available but not as the only option (SIM swapping risk)

**What to do:**

1. Enable MFA options in your provider
2. Require MFA for admin/privileged roles
3. Document the MFA recovery process
4. Test MFA setup and recovery flow

### Step 5 — Secure password policies

**What to verify:**

- [ ] Minimum password length enforced, following a published standard
- [ ] Weak/breached passwords rejected
- [ ] Password complexity is not overly restrictive (length > complexity)
- [ ] Password change requires current password

**Where to check:** your provider's password policy settings (you, in the dashboard).

**Recommended settings:**

- Minimum length: follow a published standard. NIST's current guidance sets a higher minimum for a password used on its own than for one used with MFA — the current figures are in the [security defaults reference](contextqb://references/pricing#security-defaults).
- Breached password detection: ON (check against known leaked passwords)
- Complexity rules: Allow any characters, don't require symbols (encourages longer passwords)
- Password hints: Disabled

**What to do:**

1. Set the minimum length you chose from the standard, and record it in your auth policy
2. Enable breached password detection if available
3. Remove arbitrary complexity rules (symbols, uppercase) that encourage shorter passwords
4. On a staging or local copy, test that weak passwords are rejected

### Step 6 — Review OAuth/social login

**What to verify:**

- [ ] Only needed OAuth providers are enabled
- [ ] OAuth scopes are minimal (email, profile only)
- [ ] Account linking is secure (cannot hijack via OAuth)
- [ ] OAuth secrets are rotated periodically

**Where to check:** your provider's social login or SSO connection settings (you, in the dashboard); the scopes your code requests, if it requests any itself (your agent, in the code).

**What to do:**

1. Disable OAuth providers you don't use
2. Review requested scopes — request only what you need
3. Check account linking behavior (what happens if OAuth email matches existing account?)
4. Rotate OAuth client secrets on a schedule you choose and record (standards give no single interval — see the [security defaults reference](contextqb://references/pricing#security-defaults))

### Step 7 — Check secure cookie/token configuration

**What to verify:**

- [ ] Cookies are HttpOnly (not accessible via JavaScript)
- [ ] Cookies are Secure (HTTPS only)
- [ ] Cookies have SameSite attribute set appropriately
- [ ] JWTs expire appropriately and can be revoked

A JWT (JSON Web Token) is a signed token some apps use instead of, or alongside, a session cookie to say who the person is. Whoever holds a valid one is treated as that person until it expires, so expiry and a way to revoke it decide how long a stolen token stays useful.

**Where to check:**

- Browser DevTools → Application → Cookies (you, in a browser signed in with a test account on your staging or local copy)
- Your auth middleware configuration, and any cookie or token settings in code (your agent, in the code)
- Auth provider documentation for token format (either of you)

**Recommended settings:**

| Cookie attribute | Setting       | Why                                   |
| ---------------- | ------------- | ------------------------------------- |
| HttpOnly         | true          | Prevents XSS from stealing cookies    |
| Secure           | true          | Cookies only sent over HTTPS          |
| SameSite         | Lax or Strict | Reduces cross-site request risk       |
| Domain           | Minimal scope | Limit which subdomains see the cookie |

The two attacks named in the table decide these settings. In **XSS** (cross-site scripting), someone gets their script to run inside your pages, for example through an unescaped comment; HttpOnly stops that script from reading the sign-in cookie, though not from acting inside the page. In **CSRF** (cross-site request forgery), another website makes the visitor's browser send a request to your app, such as "change my email", with their sign-in cookie attached; SameSite tells the browser not to attach the cookie to most requests started by other sites. Each is one layer of protection, not a complete defence against either attack, and neither replaces the other protections in this playbook.

**What to do:**

1. Inspect auth cookies in browser DevTools
2. Verify all three security attributes are present
3. If using JWTs, confirm they expire and document revocation process

### Step 8 — Document your auth policy

Create a short document covering:

```markdown
## Authentication Policy

### Session Configuration

- Session lifetime: [X days/hours]
- Inactivity timeout: [X minutes]
- Session revocation: [How users sign out everywhere]

### Password Policy

- Minimum length: [X characters]
- Breached password check: [Yes/No]
- Complexity requirements: [Describe]

### MFA Policy

- MFA available: [Yes/No]
- MFA required for: [Roles/conditions]
- MFA options: [TOTP, SMS, etc.]

### Lockout Policy

- Failed attempts before lockout: [N]
- Lockout duration: [X minutes]
- Lockout notification: [Yes/No]

### OAuth Configuration

- Enabled providers: [List]
- Account linking: [Describe behavior]
```

Store this in your architecture docs or alongside `AGENTS.md`.

## Common mistakes

- **Relying on provider defaults.** Most auth providers ship "functional" defaults, not "secure" defaults. Review everything.
- **No rate limiting on password reset.** Attackers enumerate valid emails via reset requests.
- **Session lifetime too long.** A stolen cookie from a coffee shop computer shouldn't work for 30 days.
- **SMS-only MFA.** SIM swapping is real. Offer TOTP as the primary option.
- **Not testing lockout.** You need to know lockout works before attackers find out it doesn't.
- **Forgetting API auth.** User auth is hardened, but API keys have no rate limits or expiry.

## What "good enough" looks like

Your authentication is hardened when:

- [ ] Brute-force protection is enabled and tested
- [ ] Session lifetime is appropriate for your data sensitivity
- [ ] MFA is available (required for admins)
- [ ] Password policy enforces minimum length and checks breached passwords
- [ ] Cookies have HttpOnly, Secure, and SameSite attributes
- [ ] OAuth scopes are minimal
- [ ] Auth policy is documented

## When to do this again

- After migrating auth providers
- After adding new auth features (new OAuth provider, API keys, etc.)
- Quarterly review of auth settings
- After any suspicious activity report
- Before security audits or compliance reviews

## See also

- [Principle: Public Endpoints Are Battlegrounds](contextqb://principles/public-endpoints-are-battlegrounds) — why auth pages are attacked
- [Principle: Trust Boundaries Are Architecture](contextqb://principles/trust-boundaries-are-architecture) — where auth fits in your security model
- [Audit: Authentication & Authorization](contextqb://audits/authentication-and-authorization) — have an agent review your auth implementation
- [Playbook: Map Your Attack Surface](contextqb://playbooks/map-your-attack-surface) — includes auth surface identification
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
