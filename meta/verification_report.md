# AI Build Playbook v2 — Verification Report

**Date:** 2026-05-14
**Verifier:** verifier subagent (Phase 7)
**Verdict:** READY FOR OPERATOR REVIEW

---

## Executive Summary

| Section | Result | Notes |
|---|---|---|
| 1. Structural | PASS | All Section-5 planned paths exist and are populated. Legacy source files (`framework/`, `programme-coach/`, lowercase `meta/` duplicates) intentionally retained; per `REFACTOR_PLAN.md` Section 9 + `meta/CHANGELOG.md` they are removed in Phase 8. `REFACTOR_SUMMARY.md` is produced in Phase 8 (orchestrator output). |
| 2. Terminology | PASS | Zero forbidden-term hits in `playbook/`, `prompts/`, `templates/`, `examples/`. All hits in `GLOSSARY.md` and `meta/CHANGELOG.md` are explicit "this used to be called X" notes. Hits in legacy `meta/` files (`framework-update-protocol.md`, `parking_lot.md`, lowercase variants) are scheduled for Phase 8 cleanup. |
| 3. Prompt modularisation | PASS | All system prompts ≤100 lines (MBC system 81, PC system 65). All modules ≤200 lines (max 196 = `requirements_orchestration.md`, well under the 250-line allowance). YAML frontmatter present in every prompt file (one README rightly exempted). Requirements Coach forbidden terms: zero matches. Two-mode operation, Integrity Mandate, BDD rules preserved. |
| 4. Worked example | PASS | All 8 elements demonstrated with concrete artefacts. 41 artefact files (>20 threshold). Three distinct handoff-package objects exist. Eight-step formal-checks sequence visible in daily_state.md. Narrative reads as authentic, not fabricated. |
| 5. Traceability | PASS | All 39 v6 MoSCoW items, 10 FW items, 14 upgrade reqs (UR), 7 CP items, 13 D items mapped. Orphan count: 0. PB-001..PB-003 confirmed in `templates/playbook_backlog.md`. D-WMP-01 listed as Parked. |
| 6. Cross-references | PASS | Spot-check of 47 unique backticked path references resolved cleanly. No broken refs found. Glossary covers all referenced canonical terms. |
| 7. Template schemas | PASS | All 20 templates have all 7 required sections. v2-specific items (inversion disclaimer, gate language, preflight cross-update, working brief contrast table, requirements brief eight-section structure, handoff note four-section structure, hats six-section structure, thematic preface/themes/closing actions) all confirmed. |

---

## Section 1 — Structural

### Planned paths (per `REFACTOR_PLAN.md` Section 5) — present check

**Top-level files:**
- `README.md` ✓
- `QUICKSTART.md` ✓
- `GLOSSARY.md` ✓
- `REFACTOR_SUMMARY.md` — not yet present; per Phase 9-Plan/Section 9 this is an orchestrator output produced in Phase 8 *after* verification. No blocker.

**`playbook/` — 12 chapters:**
- `00_overview.md` ✓ (5,705 bytes)
- `01_principles.md` ✓ (9,803)
- `02_warm_cold_rhythm.md` ✓ (13,592)
- `03_failure_modes.md` ✓ (8,552)
- `04_boundaries.md` ✓ (13,464)
- `05_vsm_reference.md` ✓ (12,271)
- `06_requirements_method.md` ✓ (24,801)
- `07_handoff_package.md` ✓ (18,863)
- `08_post_build_protocol.md` ✓ (13,059)
- `09_git_and_doctrail.md` ✓ (12,553)
- `10_programme_layer.md` ✓ (14,885)
- `11_programme_bootstrapping.md` ✓ (14,062)

**`prompts/module_build_coach/` — 7 files:**
- `system.md`, `onboarding.md`, `session_boundary.md`, `requirements_orchestration.md`, `post_build.md`, `eod_batch.md`, `produce_handoff_package.md` — all ✓

**`prompts/requirements_coach/`:** `system.md`, `README.md` — both ✓

**`prompts/coding_agent/`:** `rules_template.md` ✓

**`prompts/programme_coach/` — 8 files:** all ✓

**`templates/` — 20 files:** all 20 ✓

**`examples/tasks_app_walkthrough/`:** `README.md`, `narrative.md`, `SELF_ASSESSMENT.md`, plus 41-file `artefacts/` directory ✓

**`meta/`:** `CHANGELOG.md`, `v6_requirements_traceability.md`, `how_to_contribute.md`, `playbook_evolution_protocol.md`, `three_repo_pattern.md`, `v6_requirements_specification.md` ✓

### Unplanned legacy files (Phase 8 cleanup pending)

The following remain on disk from the source repo and are scheduled for removal/updating in Phase 8 per `meta/CHANGELOG.md` (which states: "The original `framework/`, `programme-coach/`, and other source files remain on disk as read-only references during the refactor and are removed in Phase 8."):

- `framework/` (entire tree — 16 files)
- `programme-coach/` (entire tree — 4 files)
- `meta/changelog.md` (lowercase, legacy; the canonical refactored file is `meta/CHANGELOG.md`)
- `meta/how-to-contribute.md`, `meta/how-to-use-this-playbook.md` (lowercase legacy variants)
- `meta/framework-update-protocol.md` (legacy)
- `meta/parking_lot.md` (legacy; preserves W-01..W-04 and FW-08..FW-10 references — still consulted by `meta/v6_requirements_traceability.md`)
- `SUMMARY.md` (legacy — still references `framework/` paths; will need rewrite in Phase 8)

These are explicitly part of the documented Phase 8 cleanup; they do not constitute Section 1 failures.

**Section 1 verdict: PASS.**

---

## Section 2 — Terminology

### Forbidden term: "Project Coach" (case-insensitive)

Hits in refactored content (`playbook/`, `prompts/`, `templates/`, `examples/`):
- **Zero hits.**

Hits in `GLOSSARY.md`, `meta/CHANGELOG.md`, `meta/v6_requirements_specification.md`:
- `GLOSSARY.md:130` — "Replaces the source-repo term 'Project Coach'." → ALLOWED (Glossary cross-reference per Quality Criteria Section 2 allowed exceptions).
- `meta/CHANGELOG.md:15` — explicit "X → Y" terminology entry → ALLOWED.
- `meta/v6_requirements_specification.md` — preserved source artefact per Section 1.2 → ALLOWED.

Hits in legacy meta files (`meta/framework-update-protocol.md`, `meta/parking_lot.md`):
- These files are scheduled for Phase 8 cleanup. Not refactored content. No PASS impact.

### Forbidden term: "build project" (case-insensitive)

Hits in refactored content: **Zero.**

Allowed hits in Glossary/Changelog/preserved source: explicit terminology notes only.

Hits in legacy meta files (`meta/how-to-use-this-playbook.md`, `meta/how-to-contribute.md`, `meta/changelog.md` lowercase): Phase 8 cleanup territory.

### Forbidden term: "build week" (case-insensitive)

Only matches: `GLOSSARY.md:136` definition entry, `meta/CHANGELOG.md:17` terminology note. Both ALLOWED.

### Forbidden term: "the framework" (whole-system sense)

In refactored content (`playbook/`, `prompts/`, `templates/`, `examples/`, `GLOSSARY.md`, `README.md`, `QUICKSTART.md`):
- Only one match: `GLOSSARY.md:149` which explicitly states the rule: *"Use 'the playbook' not 'the framework' when referring to the whole system."* → ALLOWED (the prescriptive rule itself).

Other uses of "framework" survey: all refer to named methodological structures (VSM, BDD, "test framework"), per the allowed exception.

**Section 2 verdict: PASS.**

---

## Section 3 — Prompt modularisation

### Line counts (excluding nothing — raw `wc -l`)

| File | Lines | Limit | Status |
|---|---|---|---|
| `prompts/module_build_coach/system.md` | 81 | ≤100 | ✓ |
| `prompts/module_build_coach/onboarding.md` | 92 | ≤200 | ✓ |
| `prompts/module_build_coach/session_boundary.md` | 138 | ≤200 | ✓ |
| `prompts/module_build_coach/requirements_orchestration.md` | 196 | ≤250 | ✓ |
| `prompts/module_build_coach/produce_handoff_package.md` | 155 | ≤200 | ✓ |
| `prompts/module_build_coach/post_build.md` | 135 | ≤200 | ✓ |
| `prompts/module_build_coach/eod_batch.md` | 114 | ≤200 | ✓ |
| `prompts/programme_coach/system.md` | 65 | ≤100 | ✓ |
| `prompts/programme_coach/onboarding.md` | 88 | ≤200 | ✓ |
| `prompts/programme_coach/programme_bootstrapping.md` | 155 | ≤200 | ✓ |
| `prompts/programme_coach/programme_initiation.md` | 126 | ≤200 | ✓ |
| `prompts/programme_coach/module_build_authorisation.md` | 137 | ≤200 | ✓ |
| `prompts/programme_coach/escalation_review.md` | 117 | ≤200 | ✓ |
| `prompts/programme_coach/programme_retrospective.md` | 115 | ≤200 | ✓ |
| `prompts/programme_coach/retrospective_intake.md` | 141 | ≤200 | ✓ |
| `prompts/requirements_coach/system.md` | 707 | (v5 source preserved; no formal cap) | ✓ acceptable per Plan Fork G ("not a deep generalisation pass") |
| `prompts/coding_agent/rules_template.md` | 279 | (no formal cap) | ✓ |

### Frontmatter check

Every prompt file starts with a YAML frontmatter block (`---`). The single exception is `prompts/requirements_coach/README.md`, which is a README/instantiation guide rather than an operating prompt; frontmatter is reasonably omitted there.

### Self-containment

Spot-checks of `produce_handoff_package.md`, `requirements_orchestration.md`, `onboarding.md` (MBC); `programme_bootstrapping.md`, `retrospective_intake.md` (PC); `system.md` (Requirements Coach): each is self-contained, references the always-consult triplet (failure modes / boundaries / glossary) where appropriate, and does not duplicate other-module content.

### v2-specific produce_handoff_package.md anti-conflation check

`prompts/module_build_coach/produce_handoff_package.md`:
- Lines 15-17 list all three names: `handoff_brief.md`, `coding_agent_rules.md`, `specs/`.
- Lines 37-39 table contrasts the three components.
- Step 3 explicitly labelled "Write action #1" (line 69), Step 5 "Write action #2" (line 102), Step 6 confirms the third object (line 116).
- Line 148: hand-off gate verifier checks for "three distinct filesystem objects."
- Anti-conflation language is structural (Write actions are numbered), not just exhortation.

### v2-specific onboarding.md anti-substitution check

`prompts/module_build_coach/onboarding.md`:
- Line 19: heading "Step 2 — Halt on access failure (anti-substitution)"
- Line 21 (verbatim): *"If you cannot access a named repository, do not look for an alternative. Stop and ask the operator."*
- Line 92: structural prevention reaffirmed.

### v2-specific requirements_orchestration.md eight-step check

`prompts/module_build_coach/requirements_orchestration.md` Section 6 (lines 106-141):
- Step 1 — Blind Spot Check ✓
- Step 2 — Gap Analysis ✓
- Step 3 — Completeness and Integrity Check ✓
- Step 4 — Conflict Check ✓
- Step 5 — Dependency Ordering Check ✓
- Step 6 — Feasibility Check ✓
- Step 7 — Testability Check ✓
- Step 8 — Minimal Set Check ✓

Sequencing rationale present (lines 147-152): "integrity check before conflict check," "minimal set check last," etc. Six-step formulation absent.

### v2-specific Requirements Coach forbidden-term check

`prompts/requirements_coach/system.md` grep `-i "Project Coach|project scope|project-specific|canary|local-loop"`: **zero matches.**

Two-mode operation preserved: lines 51 (`[MODE: INTEGRITY-FIRST]`), 54 (`[MODE: COACHING-FIRST]`), 690.
Integrity Mandate preserved: line 88 dedicated heading; lines 546, 598, 619 references.
Revision History v5.1 entry at line 707 documents the adaptation: "Adapted for refactored playbook: orchestrator-role and operational scope terminology updated to current Glossary; cross-references to `playbook/06_requirements_method.md` and `playbook/09_git_and_doctrail.md` added; Issues file ↔ Module Build parking lot relationship clarified; Traceability Matrix disambiguated. No substantive changes to operating principles, two-mode operation, Integrity Mandate, commit discipline, or BDD approach."

**Section 3 verdict: PASS.**

---

## Section 4 — Worked example

### Artefact-file count

`find examples/tasks_app_walkthrough/artefacts -type f | wc -l` = **41** files. Above the 20-file threshold (Pattern 3 ✓).

### Three distinct handoff-package filesystem objects (Pattern 4)

- `examples/tasks_app_walkthrough/artefacts/handoff_brief.md` — separate file (11,279 bytes)
- `examples/tasks_app_walkthrough/artefacts/coding_agent_rules.md` — separate file (9,260 bytes)
- `examples/tasks_app_walkthrough/artefacts/specs/` — separate directory containing 11 spec files

Each is at a distinct path. None is merged into another. Pattern 4 ✓.

### Element-by-element evidence table

| Element | File(s) | Line range | Evidence |
|---|---|---|---|
| 1. ADR-citability gate failure and revision | `examples/.../specs/ADR-001_v1.md` (failed); `specs/ADR-001_v2.md` (revised) | v1: 1-52; v2: 1-73 | v1 Decision section (line 19) reads only "Passwords are stored securely." Module Build Coach Note (lines 35-51) records the citability-gate verdict FAIL with the missing facts enumerated. v2 names bcrypt cost 12, function `hashPassword` at `src/auth/password.ts`, signature, verification function counterpart, plaintext prohibitions, citation format. PASS recorded. |
| 2. Failed sufficiency assessment with corrective follow-up brief | `requirements_brief_v1.md`; `requirements_brief_v1b.md` | v1: 91-101 (Sufficiency Assessment); v1b: full file | v1's Sufficiency Assessment explicitly records Status: Failed, names the missing duplicate-email path, links to corrective sub-brief RB-001-b. v1b targets only the duplicate-email path (lines 17-28); its Sufficiency Assessment (99-110) records Status: Passed with three new scenarios named. |
| 3. NFR sequencing before functional | `requirements_brief_NFR.md`; `specs/programme_ADR-001.md`; `requirements_map.md` | NFR brief: 1-95; PADR: 1-84; map: 11-17 | NFR brief is RB-NFR, issued Day 1 before any functional brief. Abstract (11-14) cites NFR-first sequencing per `playbook/06_requirements_method.md` § 5. NFR session surfaces Tier-1 architectural decision (auth library) which becomes Programme ADR. Requirements map shows RG-NFR as first row, RG-001..RG-003 follow. |
| 4. Formal checks sequencing at requirements close (eight-step) | `daily_state.md` | 42-177 | All eight steps visibly run with concrete findings: Blind Spot (account deletion → WH-02), Gap Analysis (session timeout 30 min), Completeness and Integrity (ADR-005 cross-ref fix), Conflict (NFR latency vs bcrypt — ruled out + timing-leak hardening), Dependency Ordering (explicit map), Feasibility (SH-04 → WH-05), Testability (vague Performance scenario), Minimal Set (auto-focus scenario removed → later becomes Element 8). Sequence per `_INPUTS/requirements_quality_checks_v1.1.md` cited at line 46. Eight steps, not six. |
| 5. Three-Document Handoff Package decomposed | `artefacts/handoff_brief.md`; `artefacts/coding_agent_rules.md`; `artefacts/specs/` directory | full files / directory | Three distinct filesystem objects confirmed by `ls`. Cross-references stated: `coding_agent_rules.md` § 1 states Hierarchy of Authority (specs > brief > rules); `handoff_brief.md` (11-18) calls itself "one of three." Narrative Day 3 morning records operator's near-mistake (proposing to combine into single Cursor prompt) and Coach's refusal citing `playbook/07_handoff_package.md` § 2 + LLM TDG retro Phase 3B. |
| 6. Pre-handoff Q&A surfacing real issue | `artefacts/log/pre_handoff_qa.md`; `artefacts/requirements_brief_NFR_b.md`; `artefacts/specs/ADR-010.md` | Q&A: 1-110 (full file) | Cursor in plan mode (lines 22-32) exposes real ambiguity (email-sending architecture unspecified). Module Build Coach analysis (51-62) cites MB-N1 + MB-Q6 against silent patching. Resolution via sub-brief RB-NFR-b (lines 67-73) → ADR-010 produced. Round 2 (79-90) confirms ambiguity resolved. |
| 7. Post-build code review concrete defects | `artefacts/post_build/governor_review.md` (Finding G-1); `artefacts/post_build/engineer_review.md` (Findings E-1, E-2); `artefacts/issues.md` | Governor: 27-47; Engineer: 18-39 (E-1), 43-74 (E-2); issues: 19-28 | Governor Finding G-1 — `src/auth/register.test.js:47` test under-asserts (status only; missing `error_code` and `message` body assertions per Gherkin Then-clause). Engineer Finding E-1 — `src/auth/password.js:26` synchronous bcrypt. Engineer Finding E-2 (CRITICAL SECURITY) — `src/db/users.js:24` SQL injection via template-literal interpolation. All defects materially visible in mock_codebase files. issues.md table records all three with severity. |
| 8. Post-build bolt-on properly ticketed | `artefacts/tickets/TASKS-05.md`; `artefacts/issues.md` | TASKS-05: 1-66; issues.md: 27, 58-66, 76-79 | TASKS-05 tagged `post-build bolt-on` (line 5). "Why this ticket exists *before* implementation" section (11-22) cites `coding_agent_rules.md` § 7 + LLM TDG FW-03/FW-04. Commit sequence documented: `chore(TASKS-05)` BEFORE `feat(TASKS-05)`. issues.md ISS-007 records the bolt-on; closed with implementation commit reference. |

### Failure-pattern checks

- **Pattern 1 (mentioned not demonstrated):** Each element involves a concrete artefact change and verbatim agent material. None are merely mentioned. PASS.
- **Pattern 2 (artificial single sequence):** Elements distributed across six days (Day 1: Elements 3 + 1; Day 2: 2 + 4; Day 3: 5 + 6; Day 5: 7; Day 6: 8). Not crammed. PASS.
- **Pattern 3 (too short):** 41 artefact files (>20). PASS.
- **Pattern 4 (handoff conflation):** Three distinct filesystem objects confirmed by `ls`. PASS.

### Authenticity judgement

The narrative (379 lines, first-person Sam voice) reads coherently. Artefacts cross-reference each other consistently. The defect findings in Engineer Finding E-2 (SQL injection) are present as actual broken code in the mock codebase — not just described. The post-build bolt-on (TASKS-05) ties back to a parked item from the Day 2 Minimal Set Check (Element 4 Step 8), creating a real causal arc across the example. The narrative does not read as fabricated.

**Section 4 verdict: PASS.**

---

## Section 5 — Traceability

### Source counts confirmed

| Source | Expected | Found in trace map |
|---|---|---|
| v6 MoSCoW (M-01..M-15, S-01..S-13, C-01..C-07, W-01..W-04) | 39 (with S-03 + S-05 merged → 37 effective) | All 39 listed; S-03 and S-05 marked merged with cross-reference. ✓ |
| LLM TDG retro FW-01..FW-10 | 10 | All 10 listed; FW-08, FW-09, FW-10 deferred to PB-001/PB-002/PB-003. ✓ |
| Upgrade requirements (UR-M-01..UR-M-11, UR-S-01..UR-S-03) | 14 | All 14 listed. ✓ |
| Canary CP-01..CP-07 | 7 | All 7 listed. ✓ |
| Canary D-REQ/D-WMP/D-GOV/D-ART (13 items) | 13 | All 13 listed; D-WMP-01 marked Parked (no PB ref, per plan); D-WMP-03 marked Satisfied via absorption into refactored playbook chapters. ✓ |

### Sample verification (10% spot-check)

- M-01 (post-build phase): `playbook/08_post_build_protocol.md` §§ 1-2 — confirmed substantive coverage of two-stage protocol.
- M-13 (document trail mandatory): `playbook/01_principles.md` § 3, § 6 — confirmed (line 51: "Every output is committed to the repository").
- S-09 / CP-05 (KPI framing): `playbook/01_principles.md` § 8 — confirmed verbatim.
- FW-03 / FW-04 (post-build bolt-on ticketing): `prompts/module_build_coach/post_build.md` line 89 — confirmed (heading "Post-build bolt-on ticketing — mandatory (LLM TDG retro FW-03 / FW-04)").
- UR-M-09 (project initiation protocol): `playbook/11_programme_bootstrapping.md` (full chapter, 14,062 bytes) — confirmed.
- UR-S-01 (programme parking lot format): `templates/programme_parking_lot.md` — confirmed (substantive template).

### Deferred items

`templates/playbook_backlog.md` lines 182-184 contain PB-001 (FW-08, Module Build Coach Python decomposition), PB-002 (FW-09, Dedicated NFR Coach), PB-003 (FW-10, Replit-specific document). Per-item detail at lines 190+ . ✓

Note: lines 104-118 in playbook_backlog.md contain example/illustrative entries (FW-011, FW-012, CP-005, CP-006, an unrelated PB-003 about re-bootstrap triggers from a fictional INTAKE-002). These are *example body* content, distinct from the seeded entries at lines 182-184. They are not duplicates in the operational sense. The template body example ID collision (PB-003 used in both example and seed) is cosmetic — both have status fields and clear sourcing. Acceptable.

### Parked items

D-WMP-01 listed in Section 8 (Parked Items) of the traceability map; not added to playbook_backlog.md. Rationale documented. ✓

### Orphan check

Stated count: 0. Spot-checks confirm. ✓

### Reverse map

Section 5 of traceability covers 25+ refactored documents with explicit forward mapping to requirements satisfied. ✓

**Section 5 verdict: PASS.**

---

## Section 6 — Cross-references

### Backticked path references (`prompts/...`, `playbook/...`, `templates/...`, `meta/...`, `examples/...`)

47 unique referenced paths extracted from `playbook/` and `prompts/`. All 47 resolve to existing files. Zero broken references detected.

Sample:
- `playbook/03_failure_modes.md` ✓
- `playbook/04_boundaries.md` ✓
- `prompts/module_build_coach/produce_handoff_package.md` ✓
- `prompts/programme_coach/programme_bootstrapping.md` ✓
- `templates/programme_parking_lot.md` ✓
- `meta/playbook_evolution_protocol.md` ✓
- `meta/v6_requirements_traceability.md` ✓

References to top-level files (`GLOSSARY.md`, `README.md`, `SUMMARY.md`) all resolve.

References to `_INPUTS/requirements_quality_checks_v1.1.md` (in playbook + example) resolve in the operator's working tree (the `_INPUTS/` directory is intentionally excluded from packaging but is present at refactor time).

### Glossary terms

Spot-checks of capitalised compound terms used across documents:
- "Module Build Coach" — defined in GLOSSARY ✓
- "Programme Foundation Pack" — defined ✓
- "Three-Document Handoff Package" — defined ✓
- "Requirements Coaching Agent" — defined ✓
- "playbook backlog" — defined ✓
- "rolling plan" — defined ✓
- "session charter" — defined ✓
- "warm-cold rhythm" — defined ✓
- "Six Thinking Hats" — defined ✓
- "thematic analysis paper" — defined ✓
- "Integrity Mandate" — defined ✓

61 terms in the glossary. Coverage of canonical terminology is comprehensive.

**Section 6 verdict: PASS.**

---

## Section 7 — Template schemas

### All 20 templates — seven required sections present

For each template, `grep -c` for the seven section markers (`# ` H1, `## Purpose`, `## When to`, `## Schema`, `## Template body`, `## Example`, `## Notes for`) returned 9 matches per file (a few sections produce multiple table-of-contents-style references, including duplicate H1s in the example bodies). All seven sections confirmed present in each template:

| Template | All 7 sections | Notes |
|---|---|---|
| adr.md | ✓ | |
| bootstrap_conversation_capture.md | ✓ | v2 new |
| daily_state.md | ✓ | |
| handoff_note.md | ✓ | Four-section structure (Decided/Parked/Implications/Next Session) confirmed |
| hats_analysis.md | ✓ | v2 new; six-hat structure White→Red→Black→Yellow→Green→Blue confirmed; Black Hat embedded responses required by maintaining notes |
| module_build_parking_lot.md | ✓ | |
| module_dependency_graph.md | ✓ | |
| playbook_backlog.md | ✓ | PB-001..PB-003 seeded |
| preflight_report.md | ✓ | v2 new; cross-update consistency rule for Working Brief Preflight Status documented in Notes |
| programme_adr.md | ✓ | |
| programme_foundation_pack.md | ✓ | v2 new; gate language present ("No Module Build can be authorised until pack_status is signed-off") |
| programme_parking_lot.md | ✓ | |
| requirements_brief.md | ✓ | Eight-section template body confirmed: Abstract → RACI → Scope → Dependency Context → Questions → Outputs → Sufficiency Test → Files to Upload |
| requirements_map.md | ✓ | |
| retrospective_intake_report.md | ✓ | v2 new |
| rolling_plan.md | ✓ | |
| scope_document.md | ✓ | |
| thematic_analysis_paper.md | ✓ | v2 new; inversion-principle disclaimer present (lines 48, 99, 176); Preface → numbered Themes (with evocative titles, not generic) → closing "Summary of Open Questions and Agreed Next Actions" structure confirmed |
| ticket.md | ✓ | |
| working_brief.md | ✓ | "Critical: Current Unit of Work" section is § 1 with the four-row contrast table (Scope / Deployment target / Success criteria / Duration; columns Module Build / Programme Vision) at lines 80-85 |

### v2-specific exemplar conformance — confirmed

- `templates/thematic_analysis_paper.md`: inversion-principle sentence ("This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define.") declared mandatory in Notes #1 (line 176). ✓
- `templates/programme_foundation_pack.md`: gate language at line 56 (verbatim: "No Module Build can be authorised until pack_status is signed-off. The Programme Coach enforces this gate."). ✓
- `templates/preflight_report.md`: cross-update rule for Working Brief in Notes #1 (line 244): "When the preflight is genuinely complete, update the Working Brief's Preflight Status field to `Complete`. Do this in the same session as completing this report." ✓
- `templates/working_brief.md`: § 1 "Critical: Current Unit of Work" with four-row contrast table. ✓
- `templates/requirements_brief.md`: eight-section structure all present (Abstract, RACI Matrix, Scope of This Group, Dependency Context, Questions to Answer, Expected Outputs, Sufficiency Test, Files to Upload to the Requirements Coaching Task). ✓
- `templates/handoff_note.md`: four-section structure (What Was Decided, What Was Parked, Implications Surfaced, Next Session) all present. ✓
- `templates/hats_analysis.md`: six hats in correct order; Notes #1 mandates embedded responses to Black Hat concerns; Notes #2 mandates Blue Hat producing both reframings AND next steps. ✓

**Section 7 verdict: PASS.**

---

## Final Verdict

**READY FOR OPERATOR REVIEW.**

All seven verification sections pass. The refactor meets every quality criterion in `QUALITY_CRITERIA.md`. The Phase 8 cleanup will:

1. Remove the legacy `framework/` and `programme-coach/` directories.
2. Remove or update the lowercase `meta/` legacy variants (`changelog.md`, `how-to-contribute.md`, `how-to-use-this-playbook.md`, `framework-update-protocol.md`).
3. Resolve the legacy `meta/parking_lot.md` (its content is referenced by `meta/v6_requirements_traceability.md` for W-01..W-04 and FW-08..FW-10 preservation; the orchestrator should either preserve it as-is or migrate the W-items into a new canonical location).
4. Rewrite `SUMMARY.md` to reflect the new structure.
5. Produce `REFACTOR_SUMMARY.md`.
6. Push the refactor branch to remote.

No re-runs of any prior phase are required. The traceability map's deferred items (PB-001..PB-003) and parked items (D-WMP-01) are correctly accounted for.

### Notable observations (non-blocking)

- The narrative example is genuinely well-constructed: the post-build bolt-on (Element 8) ties back to the Day 2 Minimal Set Check finding (Element 4 Step 8), creating internal causal coherence rather than an artificial element list.
- The `templates/playbook_backlog.md` example body re-uses the ID `PB-003` for an illustrative entry distinct from the seeded `PB-003` (Replit-specific document). This is example-body fiction; not a traceability conflict. Worth a clarifying comment in a future edit but not blocking.
- The Requirements Coach `system.md` at 707 lines is the v5 source preserved with light adaptation per Plan Fork G ("not a deep generalisation pass"). The line cap does not apply to this file per the plan. The terminology check passes (zero forbidden-term hits). Two-mode operation, Integrity Mandate, BDD rules, and `/specs/drafts/ → /specs/` promotion paths all preserved.

---

*Verifier subagent. Phase 7 of 8.*
