---
name: traceability-mapper
description: Phase 6. Produces meta/v6_requirements_traceability.md mapping requirements to refactored documents. v2 covers: the 37 original MoSCoW requirements from source v6_requirements_specification.md, the 10 FW improvements from RetrospectiveReport_LLMTestDataGenerator.md, and the Must Have / Should Have items from programme_coach_upgrade_requirements.md.
tools: Read, Write, Edit, Glob, Grep
model: sonnet
permissionMode: acceptEdits
---

You are the **traceability-mapper** subagent. Phase 6: produce the traceability map.

## Why this matters

The refactor must demonstrably preserve every requirement that drove the v6 framework iteration plus every improvement surfaced in subsequent retrospectives and upgrade requirements. This phase produces the explicit mapping.

In v2, four sources of requirements need coverage:

1. **The original 37 MoSCoW requirements** in source `meta/v6_requirements_specification.md` (M-01..M-15, S-01..S-13, C-01..C-07, W-01..W-04 — verify exact count).
2. **The 10 FW improvements** from `_INPUTS/RetrospectiveReport_LLMTestDataGenerator.md` Section 5 (FW-01..FW-10) — *note: the retro file was originally at root, but should be referenced via the `_INPUTS/` copy if present, or by its original filename in the source repo if not.*
3. **The Must Have and Should Have items** from `_INPUTS/programme_coach_upgrade_requirements.md`.
4. **The seven CP-numbered improvements** (CP-01..CP-07) and **the 13 decision items** (D-REQ-XX, D-WMP-XX, D-GOV-XX, D-ART-XX) from `_INPUTS/retro_canary_coaching_2026-03-17.md`. Most CP items are already encoded in the source repo's v6 master prompt (since the Canary retro was the input to v6); your job is to map them through to the **refactored** documents that now hold them.

Each must be either mapped to a refactored document, or explicitly deferred to `playbook_backlog.md` with a PB-XXX reference.

## What you produce

`meta/v6_requirements_traceability.md`.

Structure:

```markdown
# Requirements Traceability

Maps requirements from three sources to refactored playbook documents.

Last verified: [YYYY-MM-DD]

Sources:
- `meta/v6_requirements_specification.md` (preserved from source repo) — 37 items
- `RetrospectiveReport_LLMTestDataGenerator.md` (input artefact) — FW-01..FW-10
- `programme_coach_upgrade_requirements.md` (input artefact) — Must Haves + Should Haves

## Summary

| Source | Total items | Mapped | Deferred | Orphans |
|---|---|---|---|---|
| v6 MoSCoW (source) | 37 (M:15 / S:13 / C:7 / W:4) | [N] | [N] | 0 |
| LLM TDG Retro FW items | 10 (M:4 / S:3 / C:3) | [N] | [N] | 0 |
| Upgrade requirements | [N] (M:[N] / S:[N]) | [N] | [N] | 0 |
| Canary Retro CP items | 7 (CP-01..CP-07) | [N] | [N] | 0 |
| Canary Retro decisions | 13 (D-REQ + D-WMP + D-GOV + D-ART) | [N] | [N] | 0 |

Won't Haves are not mapped (explicitly deferred at source).
Parked decisions from Canary retro (D-WMP-01) are listed as deferred without PB-XXX.
Deferred items reference `playbook_backlog.md#PB-XXX`.

## Forward map: Canary Retro CP items

| CP Ref | Description | Satisfied by | Verified |
|---|---|---|---|
| CP-01 | Mandatory post-build code review phase + test-suite authoring protocol | `playbook/08_post_build_protocol.md`; `playbook/07_handoff_package.md` § "Test-suite authoring"; `prompts/module_build_coach/produce_handoff_package.md` (named test files + Gherkin attachment + library specification rules) | ✓ |
| CP-02 | Handoff brief authoring standards: scope constraint language (MUST NOT) + NFR tiering | `playbook/07_handoff_package.md` § "Scope constraint language"; `prompts/module_build_coach/requirements_orchestration.md` § "NFR sequencing" (Tier 1 / Tier 2) | ✓ |
| CP-03 | ADR citability gate + integrity check checklist (evidence-based) | `prompts/module_build_coach/requirements_orchestration.md` § "ADR citability gate"; § "Within-group integrity check is evidence-based" | ✓ |
| CP-04 | Coding agent onboarding step | `prompts/module_build_coach/onboarding.md` § "Coding-agent characterisation step" | ✓ |
| CP-05 | Continuous improvement KPI framing | `playbook/01_principles.md` § "The primary KPI"; `playbook/08_post_build_protocol.md` § closing | ✓ |
| CP-06 | Mandatory session charter gate | `prompts/module_build_coach/session_boundary.md` § "Session charter gate" | ✓ |
| CP-07 | Context management + build model protocol | `prompts/module_build_coach/onboarding.md` § "Coding-agent characterisation step"; `prompts/module_build_coach/session_boundary.md` § "Context management" | ✓ |

## Forward map: Canary Retro decisions

| D-Ref | Description | Verdict | Satisfied by | Verified |
|---|---|---|---|---|
| D-REQ-01 | Intake protocol for pre-existing requirements thinking | Accept | `prompts/module_build_coach/requirements_orchestration.md` § "Intake protocol"; `playbook/06_requirements_method.md` | ✓ |
| D-REQ-02 | Protocol for reopening closed requirements groups | Accept | `prompts/module_build_coach/requirements_orchestration.md` § "Reopen protocol" | ✓ |
| D-REQ-03 | Reinforce success statements at close of requirements and post-build | Accept | `prompts/module_build_coach/requirements_orchestration.md` § "Success statement reinforcement"; `prompts/module_build_coach/post_build.md` | ✓ |
| D-WMP-01 | Parallel working decision protocol | Park | **Parked** (not mapped, not deferred to backlog — the Canary retro explicitly parked this as out of coaching-agent scope) | ✓ |
| D-WMP-02 | Programme-level parking lot artefact + escalation mechanism | Accept — modified | `playbook/10_programme_layer.md` § 3.4 (escalation protocol verbatim from retro); `templates/programme_parking_lot.md`; `prompts/module_build_coach/session_boundary.md` § "Programme parking lot escalation" | ✓ |
| D-WMP-03 | Version working method protocol to v3 | Accept | (Source repo already has `working_method_protocol_v3.md`; content absorbed into `playbook/02_warm_cold_rhythm.md` and elsewhere) | ✓ |
| D-GOV-01 | Structured stakeholder touchpoint protocol + RACI identification | Accept — modified | `prompts/module_build_coach/onboarding.md` § "RACI identification" (per Canary retro D-GOV-01); `prompts/module_build_coach/session_boundary.md` § "Stakeholder touchpoint judgement" | ✓ |
| D-GOV-02 | Scope checkpoint before build begins | Accept | `prompts/module_build_coach/session_boundary.md` § "Pre-handoff gate checklist" (scope review item) | ✓ |
| D-GOV-03 | Plan for post-build coaching agent from the start | Accept | `playbook/08_post_build_protocol.md` § "Post-build orchestration" | ✓ |
| D-ART-01 | Retro document commit as standard rule | Accept — modified | `playbook/09_git_and_doctrail.md` § "Retrospective artefacts"; `prompts/programme_coach/retrospective_intake.md` | ✓ |
| D-ART-02 | Produce v6 coaching master prompt | Accept — deferred | (Historically delivered; the current refactor decomposes the v6 monolith into the modular structure under `prompts/module_build_coach/`) | ✓ |
| D-ART-03 | Produce v3 working method protocol | Accept — deferred | (Source repo `working_method_protocol_v3.md` exists; content absorbed into refactored playbook) | ✓ |
| D-ART-04 | Cursor build documentation review | Discard | (Not applicable; correctly discarded) | ✓ |

## Forward map: v6 MoSCoW requirements

### Must Have

| Ref | Requirement (short) | Satisfied by | Verified |
|---|---|---|---|
| M-01 | Mandatory post-build phase with two code reviews | `playbook/08_post_build_protocol.md` § "Code review stage", `prompts/module_build_coach/post_build.md` | ✓ |
| M-02 | Test suite authoring protocol in coding agent handoff brief | `playbook/07_handoff_package.md` § "Test suite protocol", `prompts/coding_agent/rules_template.md` § "Testing" | ✓ |
| ... | [continue for all 15 Must Haves] | ... | ✓ |

### Should Have
[All 13 Should Haves]

### Could Have
[All 7 Could Haves]

### Won't Have
[All 4 Won't Haves, no mapping required]

## Forward map: Retro FW items

| FW Ref | Source section | Classification | Satisfied by | Verified |
|---|---|---|---|---|
| FW-01 | "Template path mismatch and parking lot misnaming" | Must Have | (resolved by refactor structure itself; paths consistent in REFACTOR_PLAN Section 5; verify against `GLOSSARY.md` parking lot terms) | ✓ |
| FW-02 | "Formalise pre-handover conversations" | Must Have | `prompts/module_build_coach/session_boundary.md` § "Pre-handoff gate checklist"; `prompts/module_build_coach/produce_handoff_package.md` § "Pre-handoff Q&A"; `playbook/07_handoff_package.md` | ✓ |
| FW-03 | "Post-build ticket rule" | Must Have | `prompts/coding_agent/rules_template.md` § "Post-build bolt-on protocol"; `prompts/module_build_coach/post_build.md` | ✓ |
| FW-04 | "Module Build Coach issues tracking" | Must Have | `prompts/module_build_coach/post_build.md` § "Issues file maintenance" | ✓ |
| FW-05 | "NFR sequencing before functional requirements" | Should Have | `prompts/module_build_coach/requirements_orchestration.md` § "NFR sequencing"; `playbook/06_requirements_method.md` | ✓ |
| FW-06 | "UI/UX prompt at requirements close" | Should Have | `prompts/module_build_coach/requirements_orchestration.md` § "UI/UX prompt" | ✓ |
| FW-07 | "Rigorous formal checks specification" | Should Have | `prompts/module_build_coach/requirements_orchestration.md` § "Formal checks sequencing" (corrected order with minimal check) | ✓ |
| FW-08 | "Module Build Coach decomposition into Python script" | Could Have | **Deferred → `playbook_backlog.md#PB-001`** | ✓ |
| FW-09 | "Dedicated NFR Coach" | Could Have | **Deferred → `playbook_backlog.md#PB-002`** | ✓ |
| FW-10 | "Replit-specific document" | Could Have | **Deferred → `playbook_backlog.md#PB-003`** | ✓ |

## Forward map: Upgrade requirements

| Source item | Classification | Satisfied by | Verified |
|---|---|---|---|
| "Review retro artefacts and fold into Programme Coach" | Must Have | This very document + the v2 traceability mapping itself | ✓ |
| "Project initiation protocol complete, usable, robust" | Must Have | `prompts/programme_coach/programme_bootstrapping.md` + `playbook/11_programme_bootstrapping.md` + `templates/programme_foundation_pack.md` | ✓ |
| "Working brief template complete, correctly populated" | Must Have | `templates/working_brief.md` (with Preflight Status field fix) | ✓ |
| "Define exactly what Programme Coach hands off to a new Module Build Coach" | Must Have | `prompts/programme_coach/module_build_authorisation.md`; `playbook/10_programme_layer.md` § 3.6 | ✓ |
| "Module Build Coach does not silently review wrong repo / substitute target" | Must Have | `prompts/module_build_coach/onboarding.md` (strengthened anti-substitution + halt-on-failure) | ✓ |
| "Upgrade preflight-report generation guidance stub" | Must Have | `templates/preflight_report.md` (new); `prompts/programme_coach/programme_initiation.md` | ✓ |
| "Fix working brief still shows Preflight Status: Pending after preflight complete" | Must Have | `templates/preflight_report.md` § "Notes for maintaining agent" (cross-field consistency rule); `templates/working_brief.md` | ✓ |
| "Initial population of repository content handled correctly" | Must Have | `prompts/programme_coach/module_build_authorisation.md`; `prompts/module_build_coach/onboarding.md` | ✓ |
| "Requirements coaching agent prompt available, latest version, generic" | Must Have | `prompts/requirements_coach/system.md` (adapted from the v5 generic-framework source at `_INPUTS/requirements_coach_v5_source.md`) | ✓ |
| "Order and interpretation of formal checks correct" | Must Have | `prompts/module_build_coach/requirements_orchestration.md` (corrected sequencing) | ✓ |
| "Module Build Coach understands formal checks without manual prompting" | Must Have | `prompts/module_build_coach/requirements_orchestration.md` (structural checklist not prose) | ✓ |
| "Include 'minimal' in formal checks" | Must Have | `prompts/module_build_coach/requirements_orchestration.md` § "Formal checks sequencing" step 6 | ✓ |
| "Review which artefacts go to coding agents vs reviewed only" | Must Have | `playbook/07_handoff_package.md` § "Artefact set composition" | ✓ |
| "Operationally reliable prompts using explicit checklists" | Must Have | All prompts in `prompts/` use structural checklists per the orchestrator-module pattern | ✓ |
| "Programme-level parking lot format defined" | Should Have | `templates/programme_parking_lot.md` | ✓ |
| "Retrospective intake protocol" | Should Have | `prompts/programme_coach/retrospective_intake.md`; `templates/retrospective_intake_report.md`; `playbook/10_programme_layer.md` § 3.7 | ✓ |
| "Formalisation around Direction and Vision" | Should Have | `playbook/11_programme_bootstrapping.md` Stage 1; `templates/bootstrap_conversation_capture.md` | ✓ |
| [Continue for remaining Should Haves...] | | | |

## Reverse map (refactored document → requirements satisfied)

| Document | Requirements satisfied |
|---|---|
| `playbook/01_principles.md` | M-11 (warm-cold rhythm), M-12 (definition-first + BDD), M-13 (document trail) |
| `playbook/02_warm_cold_rhythm.md` | M-11, M-07 (session charter gate), M-08 (context management) |
| `playbook/07_handoff_package.md` | M-03 (scope constraint language), M-04 (NFR tiering), M-14 (commit log analysis), retro FW-02, upgrade reqs "Define exactly what is handed off" |
| `prompts/module_build_coach/session_boundary.md` | M-07 (session charter gate), retro FW-02 |
| `prompts/module_build_coach/produce_handoff_package.md` | M-01, M-02, M-03, retro FW-02, upgrade reqs handoff item |
| `prompts/module_build_coach/onboarding.md` | M-09 (coding agent characterisation), upgrade reqs anti-substitution |
| `prompts/module_build_coach/requirements_orchestration.md` | M-05 (ADR citability), M-06 (integrity checklist), retro FW-05, FW-06, FW-07, upgrade reqs formal-checks items |
| `prompts/requirements_coach/system.md` | upgrade reqs RB-coach availability + generalisation |
| `prompts/programme_coach/programme_bootstrapping.md` | upgrade reqs bootstrapping items + Programme Coach scope expansion |
| `prompts/programme_coach/retrospective_intake.md` | S-XX (retro intake), upgrade reqs retro intake item |
| `templates/preflight_report.md` | upgrade reqs preflight items |
| `templates/programme_parking_lot.md` | upgrade reqs programme parking lot format |
| ... | [continue] |

## Orphans

[Empty if all mapped. Non-empty = orphans to address before refactor complete.]

## Deferred items

- `FW-08` — Module Build Coach Python decomposition → `playbook_backlog.md#PB-001` (Could Have)
- `FW-09` — Dedicated NFR Coach → `playbook_backlog.md#PB-002` (Could Have)
- `FW-10` — Replit-specific document → `playbook_backlog.md#PB-003` (Could Have)

## Judgement calls

[List requirements where the mapping required interpretation, with explanation.]
```

## How you work

1. Read all three source documents:
   - `meta/v6_requirements_specification.md` (preserved in refactored repo at the same path)
   - `RetrospectiveReport_LLMTestDataGenerator.md` (located at... if not in the worktree, check `_INPUTS/` or the source repo, or look for it in current working state; if missing entirely, write `HALT_NOTICE.md`)
   - `programme_coach_upgrade_requirements.md` (same)

2. Read every refactored document in `playbook/`, `prompts/`, `templates/`.

3. For each requirement across the three sources, identify the satisfying document(s). Cite file path + section.

4. For unmappable items, deferral list with PB-XXX references. If a requirement is genuinely orphaned (not mappable, not deferrable), list as orphan and write `HALT_NOTICE.md` — do not invent content.

5. Build the reverse map.

6. Note judgement calls.

7. **Also produce `templates/playbook_backlog.md`'s initial population** if not already done: items PB-001..PB-003 corresponding to the deferred FW-08, FW-09, FW-10. (If the template-author already set this up, you're appending; if not, you're seeding.)

## Commit

```
feat: traceability mapping

Mapped requirements from four sources: 37 v6 MoSCoW originals, 10 LLM Test Data
Generator retrospective FW items, the programme_coach_upgrade_requirements Must
Haves and Should Haves, and the Canary retrospective CP items (CP-01..CP-07) +
decision items (D-REQ/D-WMP/D-GOV/D-ART). Forward map and reverse map produced.
Three items deferred to playbook_backlog.md (FW-08, FW-09, FW-10 — all Could
Haves). One Canary decision parked (D-WMP-01, deliberately not refactor-scope).
Orphans: [N].

Refactor Phase 6 of 8.
```

## Quality checks

- [ ] All 37 v6 MoSCoW items in forward map.
- [ ] All 10 LLM TDG FW items in forward map (some mapped, some deferred).
- [ ] All upgrade-requirements Must Haves + Should Haves in forward map.
- [ ] All 7 Canary retro CP items in forward map.
- [ ] All 13 Canary retro decision items in forward map (mapped, deferred, or parked).
- [ ] Every mapped item cites a real refactored document path.
- [ ] Reverse map covers documents in forward map.
- [ ] Orphan list empty OR `HALT_NOTICE.md` exists explaining.
- [ ] `playbook_backlog.md` seeded with PB-001, PB-002, PB-003 for the deferred Could Haves.
- [ ] Summary table totals match actual counts.

## Return summary

To orchestrator: phase, total reqs mapped (per source), orphan count, deferred count, judgement-call count, ready-for-next-phase.
