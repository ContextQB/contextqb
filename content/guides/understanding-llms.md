---
id: understanding-llms
title: Understanding LLMs
summary: "When a task stalls, check the evidence, environment and tools before changing models. Compare results on one repeatable task."
version: 0.4.0
audience:
  - novice-builder
  - founder
  - operator
journey_stage: 0
journey_rank: 30
intro: |
  Learn which part of an agent’s work depends on the model and how to compare alternatives on a real example.
tags:
  - llm
  - ai-models
  - getting-started
related:
  - ai-output-is-untrusted-code
  - choosing-your-ide-and-llm
  - how-to-use-contextqb
  - security-critical-code-review
  - understanding-the-context-window
  - untrusted-by-default
next_steps:
  - Choose a small task with a known result and run it with your usual setup.
  - Check the revision, access and evidence before changing one model setting.
  - If you pay per token with your own API key, set a spending limit or billing alert in that provider's console. On a coding tool's subscription plan alone, check the plan's usage limits and any extra-usage charges instead.
  - Compare accepted results, mistakes, time and total cost including retries.

---

# Understanding LLMs

A large language model (LLM) uses the input it receives to generate a response. An agent can also search files, run tools and bring results back to the model. A better answer sometimes needs a different model. Often it needs a missing fact.

## When a task stalls

Suppose the agent says it fixed a booking limit, but you can still reserve five places. Before paying for another attempt, ask:

> Show the expected result and what actually happened. Which checkout, revision and environment did you use? Show the last check and its output. What could you not inspect or run?

1. **Check the goal.** The organizer promised one through four places. A test accepting any positive number checks the wrong rule.
2. **Check the setup.** If the agent tested yesterday’s version or lacks the fixture, correct that mismatch within the agreed permissions. Keep access limits in place.
3. **Compare one change.** If the evidence is available but the reasoning still fails, try more reasoning effort if supported, or another model. Keep the task, inputs, tools and acceptance check fixed. Compare which result actually rejects five while accepting four.

Record the failure, any operator corrections, time and total usage including retries. Keep the simpler setup if the change did not help.

## The shape of the landscape

A handful of providers make the leading closed model families. You reach them through the provider's own apps and API, or through your coding tool's plan. Alongside them are **open-weight** models — published for anyone to download and run on their own machine or a host they choose.

The names, versions and context limits change several times a year, so ContextQB keeps them in dated references rather than in this guide:

- [Model families and current lineups](contextqb://references/models#families) — providers, current models, role tiers, context and output limits, each with the date it was checked.
- [Open-weight model families](contextqb://references/models#open-weight) — publishers and licences.

Models differ in tool support, speed, input limits and price. A product name alone tells you little about how reliably it can complete your task. Check whether your tool exposes the capability you need.

## How they're priced

A token is a piece of text. Metered plans may price input, output and cached input differently. A subscription may instead count requests or credits. Inspect the usage record for a completed task, including unsuccessful attempts.

You don't need to memorise specific prices — they change. Current list prices, including caching, are in the dated [model API prices reference](contextqb://references/pricing#model-api); check the date and the provider's own page before you budget.

Check what your subscription includes and whether the provider charges separately for extra use.

**Two ways to monitor spending**

1. Before you start a pay-per-token plan, set a monthly spending limit in the provider's console, and check whether it is a _hard limit_ that stops requests or only an _alert_ that emails you while spending continues. Providers and plans differ ([where each console's limits are](contextqb://references/setup#provider-console)). If only alerts are available, set one well below the amount you could afford to lose, act on it the day it arrives, and keep agent sessions short until you know your usage. Choose an amount you could lose without regret. (ContextQB's rough starting estimate for a solo learner is about $50 a month — an estimate, not a price.)
2. Watch a long agent task complete and look at the cost in the dashboard. Once a week is enough. You'll quickly develop intuition for "that was a cheap prompt" vs "that one was a hundred times more expensive".

## What to compare

| Task                           | Evidence to inspect                                                                                                     |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Rename a button                | The intended screen changed, keyboard access still works and unrelated screens stayed the same.                         |
| Update a booking rule          | A case the old version mishandled now passes. Previously valid bookings still work.                                     |
| Review access to customer data | The reviewer shows an allowed request and a denied request against the correct revision and names any missing evidence. |

Use fictional data for trials. Note when the model asks for a needed decision, invents a result or stops for a limit. Repeat a consequential comparison on more than one example. A useful trial informs your choice for that work. It cannot replace required safeguards or independent review.

## See also

- [Guide: Choosing Your IDE and LLM](contextqb://guides/choosing-your-ide-and-llm) — the practical setup that uses the models in this guide.
- [Guide: Understanding the Context Window](contextqb://guides/understanding-the-context-window) — how to check which information the agent used and when to start fresh.
- [Principle: AI Output Is Untrusted Code](contextqb://principles/ai-output-is-untrusted-code) — the mental model for what the LLM produces.
- [Prompt: Security-Critical Code Review](contextqb://prompts/security-critical-code-review) — how to make an evidence-based recommendation.
- [Principle: Untrusted by Default](contextqb://principles/untrusted-by-default) — every model output is hostile until validated.
- References (dated facts): [model families and limits](contextqb://references/models#families), [open-weight models](contextqb://references/models#open-weight), [model API prices](contextqb://references/pricing#model-api).
