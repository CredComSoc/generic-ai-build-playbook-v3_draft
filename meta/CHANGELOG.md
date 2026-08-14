# CHANGELOG

This file records substantive changes to the playbook between refactor cycles. Each entry covers one cycle. Entries are in reverse chronological order (newest first).

For the contribution flow, see `meta/how_to_contribute.md`. For the evolution mechanism, see `meta/playbook_evolution_protocol.md`.

---

## v2 — 13 May 2026

The v2 refactor restructures the source repo (the "v6" framework) into a cleaner, more usable form, grounded in Addy Osmani's principles for writing AI agent specs and in the methodology embedded in the source repo. v2 is locked-in for execution as `REFACTOR_PLAN.md` (v2).

### Terminology

- "Project Coach" → **Module Build Coach** throughout. Removes collision with everyday "project" sense.
- "the project" (in operational contexts) → **the Module Build**.
- "build project" / "build week" → **Module Build** / **Module Build sprint**.
- "the framework" (when meaning the whole system) → **the playbook** or **the system**. "Framework" remains in use only for named methodological frameworks (VSM, BDD, the test framework).
- The three distinct parking lots are now named explicitly: `module_build_parking_lot.md` (Module Build scope), `programme_parking_lot.md` (cross-Module-Build scope), `playbook_backlog.md` (system-evolution scope). MoSCoW is an attribute of items in any lot.

### Structure

- New `playbook/` directory with 12 chapters (00-11), replacing the scattered `framework/` content.
- New `prompts/` directory split into `module_build_coach/`, `programme_coach/`, `requirements_coach/`, `coding_agent/`. The Module Build Coach system prompt is now ≤100 lines; modules are ≤200 lines (≤250 for `requirements_orchestration.md`).
- New `templates/` directory with 20 templates, each carrying a YAML schema.
- New `examples/` directory with the worked Tasks App walkthrough (code/product-quality emphasis).
- New `meta/` documents: `CHANGELOG.md` (this file), `how_to_contribute.md`, `playbook_evolution_protocol.md`, `three_repo_pattern.md`, `v6_requirements_traceability.md`.
- The original `framework/`, `programme-coach/`, and other source files remain on disk as read-only references during the refactor and are removed in Phase 8.

### New: Programme bootstrapping (chapter 11)

A first-class four-stage initiation process for standing up a new Programme:

- Stage 1: recorded exploratory conversations.
- Stage 2: AI-generated thematic analysis (with the inversion principle: AI synthesises before humans have decided; the output is material to react to, not a recommendation).
- Stage 3: Six/Four Thinking Hats analysis.
- Stage 4: Programme Foundation Pack assembly (five components).

Authorisation gate: no Module Build can be authorised until the Foundation Pack exists and is signed off.

The Programme Coach now has seven substantive responsibilities (was six), with bootstrapping as the first.

### New: Anti-conflation rules on the Three-Document Handoff Package (chapter 07)

The Three-Document Handoff Package (`handoff_brief.md`, `coding_agent_rules.md`, `specs/`) must remain three distinct filesystem objects. The chapter documents the conflation failure observed in the LLM Test Data Generator project (April 2026, retrospective Phase 3B) and specifies three structural mechanisms that prevent recurrence.

### New: Eight-step formal-checks sequence (chapter 06)

Supersedes the earlier six-step formulation. Authoritative source: `_INPUTS/requirements_quality_checks_v1.1.md`. The sequence: Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set. The sequencing rationale is preserved from the source document.

### New: Adapted Requirements Coaching Agent prompt

The v5 generic-framework Requirements Coaching Agent master prompt (supplied as `_INPUTS/requirements_coach_v5_source.md`) is adapted into `prompts/requirements_coach/` with terminology updates per Glossary and cross-references into the refactored playbook. The two-mode operation (`[MODE: INTEGRITY-FIRST]` / `[MODE: COACHING-FIRST]`) and the Integrity Mandate are preserved verbatim.

### Folded in from the canary coaching retrospective (17 March 2026)

- CP-01: tests as named deliverables; Gherkin attached to build prompt; testing libraries specified in opening section; testing requirements before feature descriptions. Folded into `playbook/07_handoff_package.md` Section 5 and `prompts/module_build_coach/produce_handoff_package.md`.
- CP-02: scope constraint MUST NOT language; NFR Tier 1 / Tier 2 classification. Folded into `playbook/06_requirements_method.md` Sections 5 and 9; `playbook/07_handoff_package.md` Sections 6 and 7.
- CP-03: ADR citability gate; evidence-based integrity checklist. Folded into `playbook/06_requirements_method.md` Sections 3 and 6.
- CP-04: coding agent onboarding question about audit trail support. Folded into `prompts/module_build_coach/onboarding.md`.
- CP-05: KPI framing (post-build issues as primary KPI; perfect build as direction). Folded into `playbook/01_principles.md` Section 8 and `playbook/08_post_build_protocol.md` Section 9.
- CP-06: mandatory session-charter gate. Folded into `playbook/02_warm_cold_rhythm.md` Section 3 and `prompts/module_build_coach/session_boundary.md`.
- CP-07: context management and build model protocol. Folded into `prompts/module_build_coach/onboarding.md` and `prompts/module_build_coach/session_boundary.md`.
- D-WMP-02: Programme parking lot escalation mechanism (verbatim). Folded into `playbook/10_programme_layer.md` Section 6 and `prompts/module_build_coach/session_boundary.md`.
- D-GOV-01: RACI identification at session start. Folded into `prompts/module_build_coach/onboarding.md`.

### Folded in from the LLM Test Data Generator retrospective

- FW-01 through FW-07 incorporated into the v2 refactor as Must Haves.
- FW-08 (Module Build Coach Python decomposition), FW-09 (Dedicated NFR Coach), FW-10 (Replit-specific document) deferred to `playbook_backlog.md` as Could Haves.

### Process changes for the refactor

- Git push policy: relaxed from "deny all" to "deny push to main/master only". The refactor branch is pushed to remote at the end of Phase 8 as a backup.
- Halt nomenclature: `PAGE_OPERATOR.md` renamed to `HALT_NOTICE.md` throughout. The Stop hook prints contents to terminal at session end.

### Worked example shifted in emphasis

The Tasks App walkthrough now demonstrates eight code/product-quality elements (per `QUALITY_CRITERIA.md` Section 4): ADR citability gate failure and revision; failed sufficiency assessment with corrective follow-up; NFR sequencing before functional requirements; formal-checks sequencing visible at requirements close; Three-Document Handoff Package staying decomposed (not conflated); pre-handoff Q&A surfacing a real issue; post-build code review surfacing concrete spec-compliance defects; post-build bolt-on properly ticketed.

### Preserved verbatim with terminology updates only

- The five agent failure modes (`playbook/03_failure_modes.md`).

### Traceability

`meta/v6_requirements_traceability.md` maps the 37 source MoSCoW requirements + 10 FW items + upgrade-requirements items + 7 canary CP items + 13 canary decision items to the refactored documents. Deferred items reference `playbook_backlog.md`; parked items are listed without a backlog reference.

---

## v1 — pre-refactor source repo

The source repository, referred to internally as "v6", is preserved as the input to this refactor. Its key elements are documented in `meta/v6_requirements_specification.md` (preserved as-is for traceability reference). The v1 → v2 refactor is the first formal cycle of the playbook evolution protocol.

---

*For the full set of changes, see the `git log` of the v2 refactor branch. For the contribution flow that produces future entries in this changelog, see `meta/how_to_contribute.md`.*
