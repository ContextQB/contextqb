---
id: programming-language-selection
title: Programming Language Selection
summary: "Compare the checks you can configure, run and maintain for each language in your actual deployment environment."
version: 0.3.0
category: structure
audience:
  - novice-builder
  - founder
  - developer
  - agent
journey_stage: 1
journey_rank: 60
tags:
  - language
  - typescript
  - typing
  - agent-friendly
  - build-time
anti_patterns:
  - Choosing a language because "I know it" without considering whether the agent can be verified in it.
  - Assuming type errors stop deployment without checking the build.
  - Using Python without type hints and a type checker for anything that will run in production.
  - Mixing typed and untyped code in the same codebase without clear boundaries.
  - Selecting a language based on ecosystem size alone, ignoring verifier maturity.
agent_instructions:
  - When proposing a language for a new surface, answer the five substrate questions (see below) explicitly.
  - Compare strict TypeScript with checked JavaScript for web projects using the same task.
  - Default to typed Python (with a type checker in strict mode) over untyped Python.
  - If the project already uses a permissive language, propose adding type annotations incrementally rather than rewriting.
  - Document language choices in `docs/architecture/stack.md` with explicit reasoning.
related:
  - agent-substrate
  - choose-a-language-stack
  - failure-modes
  - machine-verifiable-substrate
  - maintainability
  - new-project-foundation

---

# Programming Language Selection

Compare working setups. A language can support excellent checks while the release process runs none of them. Ask which mistakes the team can detect and afford to keep checking.

This principle is a narrow application of [`machine-verifiable-substrate`](contextqb://principles/machine-verifiable-substrate). Where that principle covers all verifiers, this one focuses on how the language and its tools work together.

## The five substrate questions

When choosing a language for any surface (UI, API, job runner, script), answer these questions:

### 1. Does the compiler reject before you ship?

A configured checker can flag `user.nmae` when it knows the object shape. TypeScript can be transpiled without checking. JavaScript can be checked with `checkJs` and type information. Python annotations need a checker for static enforcement.

The earlier the rejection, the tighter the feedback loop for the agent.

### 2. Can the agent trace types end-to-end?

Type information is context. When the agent sees that `getUser` returns `Promise<User>`, it knows what fields are available downstream. When the agent sees `any` or no type at all, it guesses.

Strong, explicit types are documentation the agent can read.

### 3. Is the language server first-class?

A mature LSP (Language Server Protocol) implementation gives the agent (and you) real-time feedback: completions, hover types, go-to-definition, rename refactoring. Languages with weak or inconsistent LSP support slow everything down.

Mainstream typed languages have first-class language servers; many niche languages do not. The current language server for each language is in the dated [verifiers reference](contextqb://references/tools#verifiers-by-language).

### 4. Is there a single canonical formatter?

Formatting debates are noise. A language whose community treats one formatter as standard eliminates that noise (the reference above lists the current ones). The agent formats; CI enforces; no one argues.

### 5. Does the agent handle this language reliably?

This question changes with every model release, and no neutral source ranks languages per model, so answer it by trial rather than reputation. Before you commit, ask the agent to write and fix a small, real piece of the project in the candidate language. Watch whether its first attempts pass the type checker and linter, and whether it fixes failures without flailing. A language the agent writes fluently, with strong checks, is the substrate you want.

## The TypeScript vs JavaScript example

This is the most common decision point in web development, and it illustrates the principle clearly.

| Question                               | JavaScript with checking                 | TypeScript in strict mode                |
| -------------------------------------- | ---------------------------------------- | ---------------------------------------- |
| Where does type information come from? | Inference and declarations such as JSDoc | Inference and explicit types             |
| What catches a typo?                   | A checker covering the file and property | A checker covering the file and property |
| What stops delivery?                   | A required check that fails              | A required check that fails              |

Try both on one real task. Neither setup can infer a four-place limit from an integer type alone. Test the rule and check malformed input where it enters the system.

## The default for a new project

Strict TypeScript is a useful starting candidate for web work. Compare it with the stack you already operate. Include the deployment target, libraries, team experience and cost of maintaining checks.

Consider the needs of each part of your project.

- **Web frontend.** Check component inputs and test what happens with real form data.
- **Backend services.** Using the same typed language as the frontend keeps one set of verifiers. Other compiled, typed languages are good choices when the agent can say why — for example, explicit error handling or a single deployable binary.
- **Data pipelines and scripts.** Python dominates data work because of its ecosystem, and that ecosystem is now largely typed — use the types.
- **Native mobile and desktop apps.** Use the typed language the platform itself currently recommends, and ask the agent to cite the platform's own documentation for that choice. Platform guidance changes; the five questions above don't.

```python
# Untyped — agent guesses, errors at runtime
def double_value(data):
    return data["value"] * 2

# Typed — agent knows the shape, the type checker catches errors
from typing import TypedDict

class Record(TypedDict):
    value: int

def double_value(data: Record) -> int:
    return data["value"] * 2
```

### Exploratory programming notebooks

**Acceptable: Untyped Python or Julia.**

This means code notebooks such as Jupyter, not a note-taking app: you run small blocks of code ("cells") one at a time to explore data and look at each result. The goal is iteration speed. Type annotations are optional but still helpful for complex cells.

## When to choose a permissive language

Sometimes the tradeoffs favor permissiveness:

- **Rapid prototyping** — when you will throw the code away in a week, verification overhead may not pay off.
- **Glue scripts** — a 20-line bash script does not need types.
- **Exploratory training runs** — a disposable trial can use lighter checks. Protect sensitive data and validate any pipeline you rely on.

Even here, consider partial strictness. Type hints in a Python training script cost little and help when you return to the code months later.

## How to document the choice

Create `docs/architecture/stack.md` in your repo. For each surface, record:

1. The language and version.
2. The verifier stack (compiler, type checker, linter, formatter).
3. The reasoning — why this language, what alternatives were rejected.

This becomes the contract. Future changes to the stack require updating the document and justifying the change.

## How to ask an agent to enforce this

> Compare candidate setups for each surface using the five questions above. Show which checks actually run, which failure would block release and what behavior still needs a test. Include deployment constraints and the cost of maintaining the toolchain.
