# AI Build Playbook

A system-level methodology for running disciplined, AI-assisted software builds on behalf of non-technical founders. Operated by a programme operator in a done-with-you model.

## What this is

The AI Build Playbook is a structured methodology — expressed as prompts, protocols, and templates — for building software using AI agents without requiring the founder to become a developer. It imposes discipline at every stage: requirements are written as Gherkin scenarios, architectural decisions are recorded as ADRs, and a warm-cold rhythm keeps human judgment in the loop throughout. The playbook is the method; your build repository is the product.

## Who uses it

The primary user is the **programme operator**: a technically literate person who runs the methodology on behalf of a non-technical founder. This is a done-with-you model. The founder experiences the process through coached conversations; the operator manages the agents, the repositories, and the process discipline. Founders do not need to read this repository directly, though they are welcome to.

## How it is organised

```
ai-build-playbook/
│
├── README.md          This file
├── QUICKSTART.md      Step-by-step guide for a new operator
├── GLOSSARY.md        Canonical term definitions (start here for vocabulary)
├── CONVENTIONS.md     Repository directory structure, naming, and campaign branch lifecycle
│
├── playbook/          The methodology: 12 numbered chapters (start with 00_overview.md)
├── prompts/           Agent system prompts and modules, organised by agent role
├── templates/         Document templates for artefacts produced during builds
├── examples/          A worked example (tasks app walkthrough, with full artefacts)
└── meta/              Changelog, traceability, contribution guide, evolution protocol
```

**Three levels of hierarchy.** Everything in this playbook operates at one of three levels:

| Level | What it is | Agent |
|---|---|---|
| **Product** | The founder's venture as a whole. Long-lived. | — |
| **Programme** | Cross-build coordination container for one Product. | Programme Coach |
| **Module Build** | One bounded engagement to build one module. Short-lived. | Module Build Coach |

## Where to start

- New to the playbook? Read **`QUICKSTART.md`** for a 30-minute walkthrough.
- Unfamiliar with a term? Check **`GLOSSARY.md`** first.
- Want the full method on one page? Read **`playbook/00_overview.md`**.
- Starting a new Programme? Go to `prompts/programme_coach/` and begin with `programme_bootstrapping.md`.
- Starting a new Module Build? Go to `prompts/module_build_coach/` and begin with `onboarding.md`.
