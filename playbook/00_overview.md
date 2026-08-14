# Playbook Overview — The Whole Method on One Page

This document is the map of the AI Build Playbook. Read it to understand how the parts connect before diving into any chapter.

---

## The three-level hierarchy

| Level | What it is | Agent | Primary artefact |
|---|---|---|---|
| **Product** | The founder's venture. Long-lived. | — | — |
| **Programme** | Cross-module coordination container. | Programme Coach | Programme Foundation Pack |
| **Module Build** | One bounded engagement to build one module. | Module Build Coach | Three-Document Handoff Package |

A Product contains one Programme (usually). A Programme contains many Module Builds in sequence or parallel. Module Builds do not begin until the Programme Coach authorises them.

---

## The four agents

**Programme Coach** — operates at the Programme level. Seven responsibilities: bootstrapping (four-stage initiation), module dependency graph, programme-level ADRs, parking lot escalation, programme retrospectives, Module Build authorisation, and retrospective intake. Does not get involved in Module Build execution. See `playbook/10_programme_layer.md` and `playbook/11_programme_bootstrapping.md`.

**Module Build Coach** — operates at the Module Build level. Orchestrates requirements, maintains the rolling plan, enforces the working method, coordinates the Requirements Coaching Agent and Coding Agent, runs the end-of-day batch, and produces the Three-Document Handoff Package. Does not write code or Gherkin scenarios directly. See `prompts/module_build_coach/`.

**Requirements Coaching Agent** — a scoped agent invoked by the Module Build Coach for Gherkin scenario and ADR authorship. Operates under the Integrity Mandate (artefacts must be consistent at the end of every response) and the two-mode system (INTEGRITY-FIRST / COACHING-FIRST). Runs the eight formal checks before returning artefacts. See `playbook/06_requirements_method.md` and `prompts/requirements_coach/`.

**Coding Agent** — implements the specification. Operates from the Three-Document Handoff Package. Writes application code, test harnesses, and infrastructure configuration. Does not attend requirements conversations. See `prompts/coding_agent/rules_template.md`.

---

## The warm-cold rhythm

```
[Warm phase]
  Human-led: conversation, decisions, context
         |
         v
[Handoff note]
  3-5 bullets: what was decided, what was parked, what is needed next
         |
         v
[Cold phase]
  AI-led: artefacts, daily state document, end-of-day batch
         |
         v
[Review]
  Human reviews outputs, signs off anti-loop check
         |
         v
[Next warm phase]
```

The warm phase is human-led; the cold phase is AI-led. The handoff note is the bridge. This rhythm maps to the VSM: the warm phase is S4 and S5 (environment scanning and policy); the cold phase is S3 and S2 (operations and coordination). The end-of-day batch runs the eight formal checks at the appropriate points.

See `playbook/02_warm_cold_rhythm.md`.

---

## The three repos

| Repo | Contents | Lifetime |
|---|---|---|
| Generic Playbook (this repo) | Prompts, templates, playbook chapters | Permanent; forked once per Programme |
| Programme Working Repo | Bootstrapping docs, dependency graph, programme ADRs, programme parking lot | One per Programme |
| Module Build Repo | Code, specs, session logs, artefacts | One per Module Build |

See `meta/three_repo_pattern.md`.

---

## Chapter map

| Chapter | What it covers |
|---|---|
| **00_overview.md** (this file) | The whole method on one page |
| **CONVENTIONS.md** | Normative-language standard (MUST/SHOULD/MAY); the position stanza and conformance-account conventions; the honest limit of prompt-only enforcement |
| **01_principles.md** | Core principles: why this method exists, what it is optimising for, KPI framing (post-build issues as the primary measure) |
| **02_warm_cold_rhythm.md** | The warm-cold loop, session charters, handoff notes, end-of-day batch, the two signals, VSM mapping |
| **03_failure_modes.md** | The five observed AI agent failure modes and their prevention strategies (preserved from source) |
| **04_boundaries.md** | What the Module Build Coach does and does not do; the preflight pattern and deferral taxonomy; the handoff boundary rule; the position stanza (Section 6); the show-before-commit gate (Section 7) |
| **05_vsm_reference.md** | Full VSM reference: S1 through S5, mechanisms, the course-correction signal trigger conditions |
| **06_requirements_method.md** | BDD, Gherkin, ADRs, the Requirements Coaching Agent, the eight formal checks, the citability test, the sufficiency assessment |
| **07_handoff_package.md** | The Three-Document Handoff Package: structure, anti-conflation rules, the pre-handoff Q&A protocol |
| **08_post_build_protocol.md** | Post-build session, Governor review, Engineer review, bolt-on ticketing, retrospective handoff |
| **09_git_and_doctrail.md** | Git discipline, commit body standards, SUMMARY.md rules, the document trail protocol |
| **10_programme_layer.md** | The seven Programme Coach responsibilities, the module dependency graph, programme ADRs, parking lot escalation, retrospective intake |
| **11_programme_bootstrapping.md** | The four-stage Programme initiation process: conversations, thematic analysis, Six Thinking Hats, Foundation Pack assembly |

---

## What to read next

If you are new: read `playbook/01_principles.md` (why) then `playbook/02_warm_cold_rhythm.md` (how) then `playbook/06_requirements_method.md` (the most demanding part of the method).

If you are setting up a Programme: go directly to `playbook/11_programme_bootstrapping.md` and `prompts/programme_coach/programme_bootstrapping.md`.

If you are running a Module Build: go to `prompts/module_build_coach/onboarding.md` and `templates/working_brief.md`.

If you want to see the method in action: `examples/tasks_app_walkthrough/` is a fully worked example with all artefacts.
