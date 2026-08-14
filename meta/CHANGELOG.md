# CHANGELOG

This file records substantive changes to the playbook between refactor cycles. Each entry covers one cycle. Entries are in reverse chronological order (newest first).

For the contribution flow, see `meta/how_to_contribute.md`. For the evolution mechanism, see `meta/playbook_evolution_protocol.md`.

---

## v3 — 14 August 2026

v3 merges back what the Local Loop Insight Membership Phase 1 Programme (`CredComSoc/localloop-insight-membership-phase1`, forked from generic-v2) developed independently during Phase 1 and never promoted upstream, reconciles drift that had opened in the other direction (generic-v2 advances Phase 1 never pulled in), fixes a baseline-contamination defect in generic-v2 itself, and folds in the Cedar Module Build's retrospective-intake backlog (`INTAKE-001`, FW-001 through FW-014) and the process-refinement parking lot (PRF-001 through PRF-007) that had been sitting un-promoted since Phase 1.

### New: the Campaign model

Phase 1 built a substantial methodology layer — campaign naming (superseding sequential `MB-XXX` numbering, while explicitly preserving it for historical artefacts), a `specs/{campaign}/` directory structure, a branch-lifecycle table, a five-point clean-state declaration gate before authorising a new campaign, and a full campaign-closure protocol — entirely in a Programme-repo-local `CONVENTIONS.md` that was never reflected in `GLOSSARY.md`, even in its repo of origin.

- New root `CONVENTIONS.md` (directory structure, naming, branch lifecycle, clean-state gate, process gates) — distinct from `playbook/CONVENTIONS.md`, which governs normative language rather than repository mechanics.
- New `prompts/programme_coach/campaign_closure.md` — the seven-step protocol for closing a campaign and resetting to clean state.
- New `GLOSSARY.md` entries: campaign, Campaign ADR, clean-state declaration, Programme State Summary, subcampaign, plus a terminology note on the Module Build entry reconciling "Module Build" (the method) with "campaign" (its naming/branch convention).
- Updated `prompts/module_build_coach/onboarding.md` (new Step 1: verify/create the working branch before any other action), `prompts/programme_coach/module_build_authorisation.md` (precondition 9 + clean-state declaration section), `prompts/module_build_coach/requirements_orchestration.md` (branch reminder; `specs/{campaign}/` paths replacing the flat `/planning/`), `prompts/coding_agent/rules_template.md` (`specs/{campaign}/` as the supreme contract path; `{campaign}/build` branch convention), `templates/preflight_report.md` (working-branch schema field).

### New: the mature source-access-discipline pattern

Phase 1's `coach_instantiation_prompt.md` had regressed relative to generic-v2 (missing the repository-link-block rules) — but the underlying discipline hadn't been lost, it had evolved into a richer pattern living in different files that don't correspond 1:1 to any generic template, so a straight file-diff couldn't see it.

- New `templates/campaign_initiation_brief_template.md` (moved from Phase 1's `playbook/templates/` location to the standard `templates/` directory, and genericized away from the Local Loop `MB-01`..`MB-09` traceability frame into an optional "legacy module frame" the template can be used with or without) — a full "Required source-access discipline" section distinguishing the Working Repo from Build Repo(s) per source.
- New `templates/programme_coach_assessment_prompt.md` and `templates/programme_coach_integration_review_prompt.md` — two Programme Coach gate-review prompt templates using an inline `[REPO - branch]` tag on every individual file reference, for prompts that cite many files across repos/branches.
- `templates/coach_instantiation_prompt.md` and `playbook/09_git_and_doctrail.md` Section 10 now both point to the richer pattern for campaigns spanning more than one repository, while remaining correct as-is for short single-repository handoffs.

### Fixed: baseline contamination in generic-v2's own worked examples

19 template files in generic-v2 (not just Phase 1's copies) had real Local Loop Insight Membership Phase 1 project data baked into their "## Example" sections past the schema/template-body section — real names, a real repo (`mcsadmin/insight-membership-data-pipeline`), real Xero/invoice-ingestion domain specifics — rather than the fictional Tasks/Maria/Sam/Priya worked example already used consistently in `examples/tasks_app_walkthrough/`. Every affected template (`working_brief.md`, `preflight_report.md`, `module_dependency_graph.md`, `adr.md`, `requirements_brief.md`, `bootstrap_conversation_capture.md`, `daily_state.md`, `handoff_note.md`, `hats_analysis.md`, `module_build_parking_lot.md`, `programme_adr.md`, `programme_foundation_pack.md`, `programme_parking_lot.md`, `requirements_map.md`, `retrospective_intake_report.md`, `rolling_plan.md`, `scope_document.md`, `thematic_analysis_paper.md`, `ticket.md`) now uses the Tasks Programme worked example. This was a pre-existing defect in generic-v2, not something Phase 1 introduced — worth knowing before treating any "generic" repo snapshot as a clean clone base without checking.

### Folded in from Cedar's `INTAKE-001` (FW-001 through FW-014) and the process-refinement parking lot (PRF-001 through PRF-007)

Most items were already satisfied by existing v2 mechanisms once checked against current chapter numbering (FW-001/anti-conflation, FW-006/NFR-first, FW-007/role separation, FW-008/cross-group integrity, FW-011/pre-handoff Q&A all map to protections already in `playbook/04_boundaries.md`, `playbook/06_requirements_method.md`, and `playbook/07_handoff_package.md`). Concretely actioned this cycle:

- **PRF-003** (agent-neutral coding-agent language) — confirmed already satisfied; generic templates have always used `{{tool}}`-style placeholders, never a hardcoded vendor.
- **PRF-004 / PRF-005 / FW-004 / FW-014** (seed pack coverage) — not yet built into this cycle; the underlying gap (a Requirements Coaching Agent has no formal obligation to account for which seed-pack items it addressed) remains open and is carried forward as a `playbook_backlog.md` candidate for the next cycle, since it touches `templates/requirements_brief.md` and `prompts/requirements_coach/system.md` more deeply than this cycle's scope allowed.
- **FW-009** (dictionary nullability review) — added as an explicit check to the Completeness and Integrity step in `prompts/module_build_coach/requirements_orchestration.md`.
- **PRF-006 / PRF-007** (no-duplicate-PADR-numbers check; PADR accuracy gate) — folded into the new `CONVENTIONS.md` §6.2 and `prompts/programme_coach/campaign_closure.md`'s PADR standalone-file-gate step respectively.
- **PRF-001 / PRF-002** — substantially superseded by the new source-access-discipline pattern above; no separate wrapper template needed.
- Remaining FW items (FW-002, FW-003, FW-005, FW-010, FW-012, FW-013) are either already covered by existing onboarding/UAT mechanisms or reference template files that no longer exist in this structure (`templates/handoff_brief.md`, `templates/task_checklist.md`) — left as open backlog rather than built out speculatively.

### Reconciled: drift in the other direction

Where generic-v2 had continued to receive independent improvements Phase 1 never pulled in (the repository-link-block and no-local-sandbox-path rules in `coach_instantiation_prompt.md`; the `decision_kind` field and mandatory-repository-topology-ADR rule in `templates/programme_adr.md`), this cycle kept generic-v2's versions rather than regressing to Phase 1's older copies.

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
