# QUICKSTART — AI Build Playbook

A 30-minute walkthrough for a technically literate programme operator setting up their first Programme and running their first Module Build.

---

## Prerequisites

Before you start, you need:

- A GitHub account and basic git familiarity (clone, commit, push, branch).
- Access to an AI assistant capable of following long system prompts (Claude via claude.ai or the API, or a comparable model with a large context window).
- Access to a Coding Agent (Cursor, Claude Code, or Replit) for the implementation phase.
- A founder you are working with, who has a software product in mind.
- About 30 minutes to read this guide; several hours to run the Programme bootstrapping conversations.

This playbook assumes you will run the methodology, not the founder. The founder attends coached conversations and reviews outputs. You manage the repos, instantiate the agents, and enforce process discipline.

---

## The three-level hierarchy in 90 seconds

The playbook operates at three nested levels:

```
Product
  └── Programme
        └── Module Build (one or many, in sequence or parallel)
```

**Product** is the founder's venture as a whole — the long-lived commercial or social entity. The product vision rarely changes. It is the north star.

**Programme** is a coordination container for one Product. It owns the module dependency graph (what needs to be built in what order), programme-level architectural decisions (ADRs) that bind all modules, the programme parking lot (cross-module issues), and the bootstrapping documents that establish context before any building begins. A Programme is long-lived — it spans all the Module Builds for a given product.

**Module Build** is one bounded engagement to design, specify, and build one software module. Short-lived (days to weeks). Each Module Build has its own repository, its own Module Build Coach, and its own retrospective. A Module Build produces working, tested, deployed software (one module of the product).

The Programme Coach operates at the Programme level. The Module Build Coach operates at the Module Build level. They are separate agents with separate prompts and separate responsibilities.

---

## Repository structure

This playbook uses three repositories, each with a distinct purpose:

| Repo | What it contains | Lifetime |
|---|---|---|
| **Generic Playbook** (this repo) | The methodology: prompts, templates, playbook chapters | Permanent; fork once per Programme |
| **Programme Working Repo** | Durable cross-module state for one Product (bootstrapping docs, dependency graph, programme ADRs, programme parking lot) | One per Programme; lives as long as the Programme |
| **Module Build Repo** | One module's code, specs, session logs, and artefacts | One per Module Build; may be archived when the module is complete |

See `meta/three_repo_pattern.md` for the full detail.

---

## Setting up a new Programme

**Step 1: Fork this repository.**
Fork `ai-build-playbook` once for this Programme. This gives you a stable snapshot of the playbook to work from. Name it something like `programme-working-[product-name]` or just keep the playbook separate and create the Programme Working Repo alongside it.

**Step 2: Create the Programme Working Repo.**
This is where the durable Programme state lives. It starts empty. The Programme Coach will populate it during bootstrapping.

**Step 3: Instantiate the Programme Coach.**
Load `prompts/programme_coach/system.md` into your AI assistant as the system prompt. Then load `prompts/programme_coach/programme_bootstrapping.md` to begin the four-stage bootstrapping process.

**Step 4: Run the bootstrapping process.**
The Programme bootstrapping has four stages:

1. **Recorded exploratory conversations** — structured conversations with the founder covering vision, scope, priorities, resourcing, and ways of working. These are recorded and transcribed.
2. **AI-generated thematic analysis** — the Programme Coach reads the transcripts and produces a discussion paper and thematic analysis for the humans to react to. (The AI synthesises; the humans decide.)
3. **Six Thinking Hats analysis** — a structured deliberation exercise applied to the Programme as it has emerged.
4. **Programme Foundation Pack assembly** — the canonical Programme documents: Working Brief, Scope Document, Domain Glossary, Initial Module Decomposition, Programme VSM Instantiation.

The Foundation Pack must be signed off before any Module Build can begin.

Templates for all four stages are in `templates/`. Worked examples of the thematic analysis and Hats analysis are in `_INPUTS/` (operator reference only).

Full detail: `playbook/11_programme_bootstrapping.md` and `prompts/programme_coach/programme_bootstrapping.md`.

---

## Running a Module Build

**Step 1: Get Module Build authorisation from the Programme Coach.**
Before starting, the Programme Coach verifies that dependencies are met, scope is agreed, and the founder is available. Prompt: `prompts/programme_coach/module_build_authorisation.md`.

**Step 2: Create the Module Build Repo.**
A new repository for this module's code and artefacts. Name it something like `[product-name]-[module-name]`.

**Step 3: Instantiate the Module Build Coach.**
Load `prompts/module_build_coach/system.md` into your AI assistant as the system prompt. Provide the Working Brief (template: `templates/working_brief.md`) and the relevant Programme Foundation Pack documents.

**Step 4: Run the onboarding session.**
The Module Build Coach confirms access to the Module Build Repo, identifies the RACI, reviews the Working Brief, and sets the first session charter. Prompt module: `prompts/module_build_coach/onboarding.md`.

**Step 5: Work through the warm-cold rhythm.**
Each working day follows the same pattern:
- **Warm phase:** You and the founder discuss and decide. The session ends with a handoff note (template: `templates/handoff_note.md`).
- **Cold phase:** The Module Build Coach processes the handoff note, updates artefacts, runs the end-of-day batch, and produces the daily state document.

**Step 6: Hand off requirements to the Requirements Coaching Agent.**
When requirements work begins, the Module Build Coach frames a Requirements Brief (template: `templates/requirements_brief.md`) and hands off to the Requirements Coaching Agent (`prompts/requirements_coach/`). The Requirements Coach authors Gherkin scenarios and ADRs, runs the eight formal checks, and returns a complete artefact set.

**Step 7: Produce the Three-Document Handoff Package.**
Once requirements are signed off, the Module Build Coach produces three distinct files: `handoff_brief.md`, `coding_agent_rules.md` (from `prompts/coding_agent/rules_template.md`), and the `specs/` directory. Prompt module: `prompts/module_build_coach/produce_handoff_package.md`.

**Step 8: Run the build with the Coding Agent.**
The Coding Agent reads the Handoff Package and runs a pre-build Q&A in plan mode before writing any code. The Module Build Coach monitors and enforces scope.

**Step 9: Post-build protocol.**
After the build, a Governor review (spec compliance) and an Engineer review (code quality) are run. Issues are committed to `issues.md`. Post-build bolt-ons are ticketed before implementation. Prompt module: `prompts/module_build_coach/post_build.md`.

---

## What to read next

- **`playbook/00_overview.md`** — the full method on one page, with chapter map.
- **`playbook/02_warm_cold_rhythm.md`** — the structural loop in detail.
- **`playbook/06_requirements_method.md`** — Gherkin, ADRs, formal checks, and the Requirements Coaching Agent.
- **`playbook/07_handoff_package.md`** — the Three-Document Handoff Package and anti-conflation rules.
- **`examples/tasks_app_walkthrough/`** — a worked example with full artefacts demonstrating all eight quality elements.
- **`GLOSSARY.md`** — whenever a term is unfamiliar.
