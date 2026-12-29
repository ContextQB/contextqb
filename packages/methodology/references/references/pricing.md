---
id: pricing
title: Pricing, limits and defaults
summary: Neutral, dated list prices for model APIs and agentic coding plans, and the numeric security defaults published by standards bodies and authentication providers. Every row carries its units and conditions. No recommendation.
version: 0.2.0
audience:
  - novice-builder
  - founder
  - operator
  - developer
  - agent
maintainer: ContextQB editorial (Travis Simpson accountable)
tags:
  - llm
  - security
entries:
  - id: model-api
    title: Model API list prices, including prompt caching
    role: Selected input, output and cache rates. The same number of tokens can carry different prices depending on the model and how the request uses the cache.
    status: current
    owner: ContextQB editorial
    review_by: "2027-01-29"
    review_trigger: A provider changes a price, ends a promotional price or releases a new model generation.
    limits: Standard list prices in US dollars before tax, as shown on each provider's own pricing documentation on the check date. Excludes batch, flex, fast or priority tiers, regional or data-residency uplifts, tool and search charges, volume discounts and enterprise agreements unless a row says otherwise. Prices are not a measure of what a task costs; that depends on how many tokens the task uses.
    facts:
      - subject: Anthropic — Claude Fable 5.2
        value: Input $8, output $40, cache hit $0.20, five-minute write $10, one-hour write $16.
        applies_to: Claude API, standard (base) pricing
        units: USD per million tokens (MTok)
        conditions: Standard rate before service modifiers.
        evidence: [anthropic-pricing]
      - subject: Anthropic — Claude Haiku 5.5
        value: "Prompts up to 100,000 tokens: input $0.10, output $0.50, cache hits $0.01, 5-minute cache writes $0.125, 1-hour cache writes $0.20. Prompts over 100,000 tokens: input $0.50, output $2.50, cache hits $0.05, 5-minute cache writes $0.625, 1-hour cache writes $1."
        applies_to: Claude API, standard (base) pricing
        units: USD per million tokens (MTok)
        conditions: Standard rate depends on prompt length.
        evidence: [anthropic-pricing]
      - subject: Anthropic — Claude Opus 5.6
        value: Input $4, output $20, cache hit $0.20, five-minute write $5, one-hour write $8.
        applies_to: Claude API, standard (base) pricing
        units: USD per million tokens (MTok)
        conditions: Standard rate before service modifiers.
        evidence: [anthropic-pricing]
      - subject: Anthropic — Claude Sonnet 5.6
        value: Input $2, output $10, cache hit $0.10, five-minute write $2.50, one-hour write $4.
        applies_to: Claude API, standard (base) pricing
        units: USD per million tokens (MTok)
        conditions: Standard rate before service modifiers.
        evidence: [anthropic-pricing]
      - subject: Google — Gemini Carbon
        value: Input $4, output including thinking $20, implicit cache hit $0.20.
        applies_to: Gemini Developer API, paid tier, standard rates
        units: USD per million tokens
        conditions: Implicit caching only. No free tier for these models.
        evidence: [gemini-pricing]
      - subject: Google — Gemini Neon
        value: Input $3, output including thinking $15, implicit cache hit $0.15.
        applies_to: Gemini Developer API, paid tier, standard rates
        units: USD per million tokens
        conditions: Implicit caching only. No free tier for these models.
        evidence: [gemini-pricing]
      - subject: OpenAI — gpt-6.3-astra
        value: Short — input $8, output $40, cached input $0.40, 30-minute write $10, 12-hour write $20. Long — input $16, output $60, cached input $0.80, 30-minute write $20, 12-hour write $40.
        applies_to: OpenAI API, Standard processing
        units: USD per million tokens
        conditions: Up to 272,000 input tokens including cached tokens uses short rates. Above that threshold long rates apply to the entire request.
        evidence: [openai-pricing]
      - subject: OpenAI — gpt-6-luna
        value: Short — input $0.10, output $0.50, cached input $0.01, 30-minute write $0.125, 12-hour write $0.25. Long — input $0.20, output $0.75, cached input $0.02, 30-minute write $0.25, 12-hour write $0.50.
        applies_to: OpenAI API, Standard processing
        units: USD per million tokens
        conditions: Up to 272,000 input tokens including cached tokens uses short rates. Above that threshold long rates apply to the entire request.
        evidence: [openai-pricing]
      - subject: OpenAI — gpt-6.2-sol
        value: Short — input $2, output $10, cached input $0.10, 30-minute write $2.50, 12-hour write $5. Long — input $4, output $15, cached input $0.20, 30-minute write $5, 12-hour write $10.
        applies_to: OpenAI API, Standard processing
        units: USD per million tokens
        conditions: Up to 272,000 input tokens including cached tokens uses short rates. Above that threshold long rates apply to the entire request.
        evidence: [openai-pricing]
      - subject: xAI — grok-4.7
        value: Input $2.00; output $6.00.
        applies_to: xAI API (models page)
        units: USD per million tokens
        conditions: List price shown on the models page; cached-input and other modifiers not recorded here.
        evidence: [xai-models]
    evidence:
      - id: anthropic-pricing
        url: https://platform.claude.com/docs/en/about-claude/pricing
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Base pricing table, model rows and cache durations
      - id: gemini-pricing
        url: https://ai.google.dev/gemini-api/docs/pricing?hl=en
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Gemini Carbon and Neon, Standard paid tier
      - id: openai-pricing
        url: https://developers.openai.com/api/docs/pricing
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Standard table, short and long rates and cache-write columns
      - id: xai-models
        url: https://docs.x.ai/developers/models
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Models > grok-4.7 card (Input, Output)
  - id: ide-plans
    title: Agentic coding plan prices
    role: The published monthly prices of individual and team plans for agentic coding tools that lessons name.
    status: current
    owner: ContextQB editorial
    review_by: "2027-01-29"
    review_trigger: A vendor changes its plans, prices or included usage.
    limits: Headline list prices from each vendor's pricing page on the check date. Included usage, quotas and overage rules differ between vendors and change often; they are not compared here. Annual-billing discounts, taxes and enterprise pricing are excluded.
    facts:
      - subject: Antigravity (Google)
        value: Individual access starts at $0. Google AI Pro and Ultra offer more capacity.
        applies_to: Antigravity pricing page
        units: USD per month
        conditions: Individual subscriptions. Limits vary by plan.
        evidence: [antigravity-pricing]
      - subject: Grok plans at the former Cursor pricing address
        value: The Cursor pricing URL now shows Grok subscriptions. Free $0, Plus $8, Premium $30, Super $100 and Ultra $200.
        applies_to: Grok monthly plans
        units: USD per month
        conditions: The destination lists Grok plans. It does not establish entitlements for an existing Cursor account.
        evidence: [cursor-pricing]
      - subject: Devin (Devin Desktop and Devin Cloud)
        value: Free $0, Pro $20 and Max $200. Teams costs $80 for up to 100 members without a per-seat charge.
        applies_to: Devin plans and pricing page
        units: USD per month
        conditions: Teams adds the subscription amount to shared usage credit. Additional usage draws on top-ups.
        evidence: [devin-pricing]
      - subject: GitHub Copilot
        value: Free $0; Pro $10 per month; Pro+ $39 per month; Max $100 per month. The page lists total monthly GitHub AI Credits of $15 (Pro), $70 (Pro+) and $200 (Max), with base credits equal to the plan price plus a variable flex allotment.
        applies_to: GitHub Copilot plans page (individual plans)
        units: USD per month
        conditions: List prices. Chat, agent mode, code review, the Copilot cloud agent and Copilot CLI consume GitHub AI Credits.
        evidence: [copilot-plans]
    evidence:
      - id: antigravity-pricing
        url: https://antigravity.google/pricing
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: For individuals, included access and higher limits
      - id: cursor-pricing
        url: https://cursor.com/pricing
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Monthly plans on the Grok pricing page reached from Cursor
      - id: devin-pricing
        url: https://devin.ai/pricing
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Individual cards and Teams billing FAQ
      - id: copilot-plans
        url: https://github.com/features/copilot/plans
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Plans & Pricing > Pricing plans; GitHub AI Credits table (Total, Base credits, Flex allotment)
  - id: security-defaults
    title: Numeric security defaults from standards and providers
    role: The numbers that standards bodies and authentication providers publish for password length, failed-attempt limits, session timeouts and secret rotation.
    status: current
    owner: ContextQB editorial
    review_by: "2027-04-07"
    review_trigger: NIST revises SP 800-63B, OWASP updates the cited cheat sheets, or a listed provider changes a default.
    limits: Quotes requirements and defaults as their publishers state them. NIST SP 800-63B-4 is written for US federal systems; OWASP cheat sheets are guidance; provider defaults apply to newly created tenants or instances and can be changed by an administrator. The right setting for an application depends on its risk; this table does not choose one.
    facts:
      - subject: Auth0 — brute-force protection default
        value: Enabled by default when a tenant is created. The default threshold is 10 incorrect login attempts from one IP address to one user identifier; a custom threshold can be set between 1 and 100.
        applies_to: Auth0 tenants (Attack Protection > Brute-force protection)
        units: failed login attempts
        conditions: Provider default; an administrator can change or disable it.
        evidence: [auth0-brute-force, auth0-threshold]
      - subject: Auth0 — session limits
        value: Auth0 lists idle and maximum lifetimes separately for persistent and non-persistent sessions. Activity can restart an idle timer without extending the maximum lifetime.
        applies_to: Auth0 session configuration
        units: minutes
        conditions: No numeric default is recorded here. Configured values vary by tenant and session type.
        evidence: [auth0-session-limits]
      - subject: Clerk — account lockout default
        value: New instances lock an account after 10 failed sign-in attempts and require a one-hour cooldown. The default attempt limit changed from 100 to 10 on July 6, 2026; existing instances kept their limit.
        applies_to: Clerk instances created on or after July 6, 2026
        units: failed sign-in attempts; hours
        conditions: Provider default; the attempt limit and lockout duration can be customised.
        evidence: [clerk-lockout]
      - subject: Clerk — session maximum lifetime default
        value: Maximum lifetime is enabled with a default of 7 days on newly created instances. A custom maximum lifetime and the inactivity timeout require a paid plan for production use.
        applies_to: Clerk instances (session options)
        units: days
        conditions: Provider default; either the inactivity timeout or the maximum lifetime must stay enabled.
        evidence: [clerk-sessions]
      - subject: NIST SP 800-63B-4 — failed attempts
        value: Verifiers limit consecutive failed authentication attempts on a single subscriber account to no more than 100.
        applies_to: NIST SP 800-63B-4, Rate limiting (throttling)
        units: consecutive failed attempts per account
        conditions: Normative (SHALL) where the authenticator type requires rate limiting; US federal guideline.
        evidence: [nist-800-63b-4]
      - subject: NIST SP 800-63B-4 — password composition and changes
        value: Verifiers do not impose composition rules such as required mixtures of character types, and do not require periodic password changes; a change is forced when there is evidence of compromise.
        applies_to: NIST SP 800-63B-4, Password verifiers
        units: not applicable (policy rule)
        conditions: Normative (SHALL NOT / SHALL); US federal guideline.
        evidence: [nist-800-63b-4]
      - subject: NIST SP 800-63B-4 — password length
        value: Passwords used as a single-factor authentication mechanism are at least 15 characters; passwords used only as part of multi-factor authentication are at least 8 characters; verifiers should permit a maximum length of at least 64 characters.
        applies_to: NIST SP 800-63B-4, Password verifiers
        units: characters
        conditions: Minimums are normative (SHALL); the 64-character maximum is a recommendation (SHOULD); US federal guideline.
        evidence: [nist-800-63b-4]
      - subject: NIST SP 800-63B-4 — reauthentication timeouts
        value: AAL1 overall timeout no more than 30 days, inactivity timeout optional. AAL2 overall timeout no more than 24 hours and inactivity timeout no more than 1 hour. AAL3 overall timeout no more than 12 hours and inactivity timeout no more than 15 minutes.
        applies_to: NIST SP 800-63B-4, Session management by authentication assurance level (AAL)
        units: days, hours and minutes
        conditions: AAL1 and AAL2 values are recommendations (SHOULD); the AAL3 overall limit is a requirement (SHALL) and its inactivity limit a recommendation; US federal guideline.
        evidence: [nist-800-63b-4]
      - subject: OWASP Authentication Cheat Sheet — account lockout
        value: Names three settings to balance — the lockout threshold, the observation window and the lockout duration — without prescribing numbers, and describes exponential lockout as an alternative to a fixed duration.
        applies_to: OWASP Cheat Sheet Series, Authentication Cheat Sheet
        units: not applicable (no number given)
        conditions: Guidance, not a requirement.
        evidence: [owasp-authentication]
      - subject: OWASP Secrets Management Cheat Sheet — rotation
        value: Secrets should be rotated regularly, with a lifetime from minutes to years depending on the secret's function. User credentials are excluded from regular rotation and are rotated only on suspicion or evidence of compromise.
        applies_to: OWASP Cheat Sheet Series, Secrets Management Cheat Sheet, section 2.7.2
        units: not applicable (no fixed interval)
        conditions: Guidance, not a requirement.
        evidence: [owasp-secrets]
      - subject: OWASP Session Management Cheat Sheet — idle timeouts
        value: Common idle-timeout ranges are 2–5 minutes for high-value applications and 15–30 minutes for low-risk applications; absolute timeouts depend on how long users usually use the application.
        applies_to: OWASP Cheat Sheet Series, Session Management Cheat Sheet
        units: minutes
        conditions: Guidance describing common ranges, not a requirement.
        evidence: [owasp-sessions]
      - subject: Supabase Auth — session lifetime default
        value: By default a session lasts until the user signs out or another terminating action occurs, and a user can hold unlimited sessions. Limiting session lifetime (time-boxed sessions, inactivity timeout, single session per user) is available on Pro plans and up.
        applies_to: Supabase Auth (User sessions)
        units: not applicable (no expiry by default)
        conditions: Provider default; the limits are plan-dependent.
        evidence: [supabase-sessions]
      - subject: Supabase Auth — sign-ins and token refreshes
        value: The documented default for the shared password, refresh, ID token and PKCE limit is 150 requests in five minutes, with bursts up to 30. Failed sign-ins count.
        applies_to: Supabase Auth /auth/v1/token, excluding Web3
        units: requests per IP address
        conditions: Projects can have different limits. This does not describe a per-account lockout.
        evidence: [supabase-rate-limits]
    evidence:
      - id: auth0-brute-force
        url: https://auth0.com/docs/secure/attack-protection/brute-force-protection
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Brute-Force Protection > introduction ('By default, brute-force protection is enabled') and Brute force threshold
      - id: clerk-lockout
        url: https://clerk.com/docs/guides/secure/user-lockout
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Brute force attacks and locking user accounts > How account lockout works
      - id: clerk-sessions
        url: https://clerk.com/docs/guides/secure/session-options
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Session options > Session lifetime > Inactivity timeout and Maximum lifetime
      - id: nist-800-63b-4
        url: https://pages.nist.gov/800-63-4/sp800-63b.html
        checked_on: "2026-10-07"
        source_kind: standard
        locator: "SP 800-63B-4 (page dated 26 Aug 2025): Password Verifiers; Rate Limiting (Throttling); Reauthentication requirements by AAL and the AAL summary table"
      - id: owasp-authentication
        url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
        checked_on: "2026-10-07"
        source_kind: standard
        locator: Authentication Cheat Sheet > Account Lockout
      - id: owasp-secrets
        url: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
        checked_on: "2026-10-07"
        source_kind: standard
        locator: Secrets Management Cheat Sheet > 2.7.2 Rotation
      - id: owasp-sessions
        url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
        checked_on: "2026-10-07"
        source_kind: standard
        locator: Session Management Cheat Sheet > Session Expiration (idle timeout ranges)
      - id: supabase-sessions
        url: https://supabase.com/docs/guides/auth/sessions
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: User sessions > What is a session? and Limiting session lifetime and number of allowed sessions per user
      - id: auth0-threshold
        url: https://auth0.com/docs/secure/attack-protection/brute-force-protection/configure
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Configure the brute force threshold, Default and Custom
      - id: auth0-session-limits
        url: https://auth0.com/docs/manage-users/sessions/configure-session-lifetime
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Session lifetime settings, persistent and non-persistent sessions
      - id: supabase-rate-limits
        url: https://supabase.com/docs/guides/auth/rate-limits
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Per IP address, sign-ins and token refreshes
---

Every row in this group states its units and the conditions under which the number holds. Prices are list prices in the currency shown, before tax; security numbers are quoted as their publisher states them, including whether the publisher makes them a requirement or guidance.

Rows are sorted by subject; their order is not a ranking. A lesson tells you how to decide what fits your project — this table tells you what the published numbers are on the check date.
