---
id: models
title: Models and capabilities
summary: Neutral, dated facts about the model families that lessons mention by role — which models each provider currently lists, the limits it publishes, and how open-weight models are licensed. No quality comparison and no recommendation.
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
entries:
  - id: families
    title: Model families and current lineups
    role: Which models each provider currently lists, with the context and output limits the provider publishes for them.
    status: current
    owner: ContextQB editorial
    review_by: "2027-01-29"
    review_trigger: A provider announces a new model generation, changes a published limit or retires a listed model.
    limits: Records what each provider's own documentation says on the check date. It does not compare quality, speed, cost-effectiveness or suitability, does not cover every provider or every specialist model, and is not a recommendation. Context and output figures are the providers' published maximums for their own APIs; a tool that wraps a model can allow less.
    facts:
      - subject: Anthropic Claude — current models
        value: The model comparison includes Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5.
        applies_to: Claude API (Anthropic's models overview)
        evidence: [anthropic-models]
      - subject: Anthropic Claude — context window and output limit
        value: 1M-token context window and 128K-token maximum output for each of the four current models.
        applies_to: Claude API comparison for Fable 5.2, Opus 5.6, Sonnet 5.6 and Haiku 5.5
        evidence: [anthropic-models]
      - subject: Cohere — text-generation models
        value: The Command family (Command A+, Command A, Command R7B, Command A Translate, Command A Reasoning, Command A Vision, Command R+, Command R and Command) is listed as Cohere's text-generation models, used through the Chat endpoint.
        applies_to: Cohere API v2 documentation
        evidence: [cohere-models]
      - subject: Google Gemini — current models
        value: Google lists Gemini Carbon (gemini-4-carbon) and Gemini Neon (gemini-4-neon) in the Gemini 4 family.
        applies_to: Gemini API (Google AI for Developers models page)
        evidence: [gemini-models]
      - subject: Google Gemini — context window and output limit
        value: Both list a 1M-token context window. The output column lists 64K and 1M limits. The higher figure covers long decoding.
        applies_to: Gemini Carbon and Gemini Neon
        evidence: [gemini-models, gemini-pricing]
      - subject: Mistral — listed models
        value: The catalog includes Mistral Large 4 and Small 4. The catalog includes retirement dates for individual versions.
        applies_to: Mistral AI models overview
        evidence: [mistral-models]
      - subject: OpenAI GPT — current models
        value: The catalog highlights GPT-6.3 Astra, GPT-6.2 Sol and GPT-6 Luna.
        applies_to: OpenAI API (models page)
        evidence: [openai-models]
      - subject: OpenAI GPT — context window and output limit
        value: All three list 1.05M tokens of context and up to 128K output tokens.
        applies_to: GPT-6.3 Astra, GPT-6.2 Sol and GPT-6 Luna
        evidence: [openai-models]
      - subject: xAI Grok — current model
        value: grok-4.7 is listed as the flagship model, with a 500k-token context.
        applies_to: xAI API (models page)
        evidence: [xai-models]
    evidence:
      - id: anthropic-models
        url: https://platform.claude.com/docs/en/about-claude/models/overview
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Model comparison, context window and max output
      - id: cohere-models
        url: https://docs.cohere.com/docs/models
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: An Overview of Cohere's Models > What can these models be used for? (Command family sentence)
      - id: gemini-models
        url: https://ai.google.dev/gemini-api/docs/models?hl=en
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Gemini 4, Carbon and Neon spec cards
      - id: mistral-models
        url: https://docs.mistral.ai/models
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Catalog, Large 4 and Small 4
      - id: openai-models
        url: https://developers.openai.com/api/docs/models
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Model selection and the Astra, Sol and Luna cards
      - id: xai-models
        url: https://docs.x.ai/developers/models
        checked_on: "2026-12-29"
        source_kind: vendor-docs
        locator: Models > grok-4.7 card (Context)
      - id: gemini-pricing
        url: https://ai.google.dev/gemini-api/docs/pricing?hl=en
        checked_on: "2026-12-29"
        source_kind: vendor-pricing
        locator: Gemini Carbon and Gemini Neon, long-decode generation
  - id: open-weight
    title: Open-weight model families
    role: Which publishers release downloadable model weights that lessons mention, and the licence each publisher attaches.
    status: current
    owner: ContextQB editorial
    review_by: "2027-01-07"
    review_trigger: A publisher releases a new open-weight generation or changes a licence.
    limits: One representative recent model per publisher, read from the publisher's own model card or model list. Other models from the same publisher can carry different licences; read the licence of the exact model you download. Does not cover hardware requirements, quality or hosted API availability, and is not legal advice.
    facts:
      - subject: DeepSeek
        value: DeepSeek-V4-Flash weights are published on Hugging Face under the MIT licence, without gated access.
        applies_to: deepseek-ai/DeepSeek-V4-Flash model card (last modified 2026-06-22)
        evidence: [deepseek-v4]
      - subject: Meta Llama
        value: Llama 4 Scout 17B-16E Instruct is published under the Llama 4 Community Licence (model-card licence name llama4), with gated access that requires an approved request. The most recent Llama language models in Meta's Hugging Face organization are the Llama 4 Scout and Maverick models, created in April 2025.
        applies_to: meta-llama organization on Hugging Face
        evidence: [llama-4-scout, meta-llama-list]
      - subject: Mistral
        value: Mistral Small 4, Mistral Large 3 and Ministral 3 (14B, 8B, 3B) are labelled Apache 2.0; Mistral Large 4 is labelled Open; Mistral Medium 3.5 is labelled Modified MIT; other models are labelled Premier.
        applies_to: Mistral AI models overview
        evidence: [mistral-models]
      - subject: Qwen
        value: Qwen3.8-27B weights are published on Hugging Face under the Apache 2.0 licence, without gated access.
        applies_to: Qwen/Qwen3.8-27B model card (last modified 2026-08-14)
        evidence: [qwen-38-27b]
    evidence:
      - id: deepseek-v4
        url: "https://huggingface.co/api/models/deepseek-ai/DeepSeek-V4-Flash"
        checked_on: "2026-10-07"
        source_kind: vendor-docs
        locator: "Model card metadata: license (mit), gated (false)"
      - id: llama-4-scout
        url: "https://huggingface.co/api/models/meta-llama/Llama-4-Scout-17B-16E-Instruct"
        checked_on: "2026-10-07"
        source_kind: vendor-docs
        locator: "Model card metadata: license (other), license_name (llama4), gated (manual)"
      - id: meta-llama-list
        url: "https://huggingface.co/api/models?author=meta-llama&sort=createdAt&direction=-1&limit=8"
        checked_on: "2026-10-07"
        source_kind: vendor-docs
        locator: "Eight most recently created models in the meta-llama organization (createdAt field)"
      - id: mistral-models
        url: "https://docs.mistral.ai/models"
        checked_on: "2026-10-07"
        source_kind: vendor-docs
        locator: "Models overview tables (licence label column)"
      - id: qwen-38-27b
        url: "https://huggingface.co/api/models/Qwen/Qwen3.8-27B"
        checked_on: "2026-10-07"
        source_kind: vendor-docs
        locator: "Model card metadata: license (apache-2.0), gated (false)"
---

These tables hold facts that change. Each row names the model or publisher, states what the provider's own documentation said on the check date, and links that documentation as evidence. Rows are sorted by subject; their order is not a ranking.

The lessons explain how to think about models — roles, context, cost and verification. Use this table to look up the current specifics, and check the provider's page before you rely on a number.
