# AI Build Playbook v2 — Requirements Traceability

**Last verified:** 2026-05-14
**Produced by:** traceability-mapper subagent, Phase 6 of 8.

This document maps requirements from four sources to the refactored playbook documents. Every requirement is either satisfied by a named document (with section reference) or explicitly deferred to `templates/playbook_backlog.md` with a PB-XXX reference. Orphan count: 0.

---

## Summary

| Source | Total items | Mapped | Deferred | Parked | Orphans |
|---|---|---|---|---|---|
| v6 MoSCoW (`meta/v6_requirements_specification.md`) | 37 (M:15 / S:11 / C:7 / W:4) | 33 satisfied, 4 Won't Haves listed | 0 | 0 | 0 |
| LLM TDG Retro FW items (`RetrospectiveReport_LLMTestDataGenerator.md`) | 10 (FW-01..FW-10) | 7 satisfied | 3 deferred (PB-001, PB-002, PB-003) | 0 | 0 |
| Upgrade requirements (`programme_coach_upgrade_requirements.md`) | 14 (M:11 / S:3) | 14 satisfied | 0 | 0 | 0 |
| Canary Retro CP items (`_INPUTS/retro_canary_coaching_2026-03-17.md`) | 7 (CP-01..CP-07) | 7 satisfied | 0 | 0 | 0 |
| Canary Retro decision items (D-REQ, D-WMP, D-GOV, D-ART) | 13 | 12 satisfied | 0 | 1 parked (D-WMP-01) | 0 |

**Notes:**
- Won't Haves (W-01..W-04) are not mapped to refactored documents — they were explicitly deferred at source and are preserved in `meta/parking_lot.md`. They are listed for completeness.
- S-03 merged into M-15 at source; S-05 merged into M-09 at source. Effective Should Have count is 11.
- The `programme_coach_upgrade_requirements.md` source document was supplied externally and is not in this repo. Its content is reconstructed from `REFACTOR_PLAN.md` Section 13 (provenance table) and cross-referenced against the refactored documents.
- The `RetrospectiveReport_LLMTestDataGenerator.md` source document was supplied externally. Its FW items are documented in `meta/parking_lot.md` (FW-08..FW-10) and `meta/changelog.md` (FW-01..FW-07).
- D-WMP-01 is parked — deliberately not refactor-scope, as confirmed by canary retro Part 2 and `REFACTOR_PLAN.md` Section 13. Not added to the playbook backlog.

---

## 1. MoSCoW Requirements (37 total, source: `meta/v6_requirements_specification.md`)

### Must Have

| ID | Requirement (summary) | Status | Satisfying document(s) |
|---|---|---|---|
| M-01 | Mandatory post-build phase: two independent code reviews (Governor + Engineer), prioritised issue list, critical ADR verification, and passing test verification before accepting the build as complete. | Satisfied | `playbook/08_post_build_protocol.md` §§ 1-2 (two-stage protocol, dual code review, critical ADR verification, test coverage verification); `prompts/module_build_coach/post_build.md` Activities 1-5 |
| M-02 | Test suite authoring protocol: test files as named deliverables, Gherkin attached to build prompt, testing libraries in opening section, testing requirements before feature descriptions. | Satisfied | `playbook/07_handoff_package.md` § 5 (test suite authoring protocol, canary CP-01, verbatim preservation); `prompts/module_build_coach/produce_handoff_package.md` |
| M-03 | Handoff brief scope constraint language: MUST NOT / MUST return [specific value] mandatory language; permissive language insufficient. | Satisfied | `playbook/07_handoff_package.md` § 7 (scope constraint language); `playbook/06_requirements_method.md` § 9; `prompts/module_build_coach/requirements_orchestration.md` § 7 |
| M-04 | Handoff brief NFR tiering: Tier 1 (architectural) before Tier 2 (quality improvements); Tier 1 NFRs appear first with explicit prerequisite status. | Satisfied | `playbook/07_handoff_package.md` § 6 (NFR tiering, canary CP-02); `playbook/06_requirements_method.md` § 5; `prompts/module_build_coach/requirements_orchestration.md` § 2 |
| M-05 | Requirements quality gate: ADR citability. Each ADR must be specific enough to cite against a single function or code block. | Satisfied | `playbook/06_requirements_method.md` § 3 (ADR citability gate with pass/fail examples); `prompts/module_build_coach/requirements_orchestration.md` § 4 |
| M-06 | Requirements quality gate: evidence-based integrity checklist. Relational constraints must be DB-level enforcement rules; derived fields must have defined maintenance responsibility. Written report committed to repo. | Satisfied | `playbook/06_requirements_method.md` § 6 (evidence-based integrity checklist, canary CP-03); `prompts/module_build_coach/requirements_orchestration.md` § 4 (evidence-based integrity check) |
| M-07 | Mandatory session charter gate: explicit charter at every session start; not confirmed until human team explicitly confirms. | Satisfied | `playbook/02_warm_cold_rhythm.md` § 3 (mandatory session-charter gate); `prompts/module_build_coach/session_boundary.md` Step 9; `playbook/01_principles.md` § 3 |
| M-08 | Context management protocol: working state summary committed at each session boundary; proactive context-load flagging. | Satisfied | `prompts/module_build_coach/session_boundary.md` Step 5 (Context Management Protocol, canary CP-07); `playbook/02_warm_cold_rhythm.md` § 7 Step 5 |
| M-09 | Coding agent characterisation and onboarding: confirm which agent, characterise its audit-trail capabilities, include appropriate audit-trail instructions in handoff brief, halt if agent unknown. | Satisfied | `prompts/module_build_coach/onboarding.md` Step 6 (Coding Agent characterisation, canary CP-04 + CP-07); `playbook/09_git_and_doctrail.md` § 2 (Repl-environment commit caveat) |
| M-10 | Scope checkpoint before build begins: formal scope review with human team; confirm MoSCoW classification; explicit sign-off. | Satisfied | `prompts/module_build_coach/session_boundary.md` Pre-handoff gate (formal scope review as item 2); `playbook/07_handoff_package.md` § 3 (handoff gate preconditions) |
| M-11 | Preserve warm-cold rhythm as a named structural principle. | Satisfied | `playbook/01_principles.md` § 3 (warm-cold rhythm as foundational structural principle); `playbook/02_warm_cold_rhythm.md` (full chapter) |
| M-12 | Preserve definition-first approach and BDD as named principles. | Satisfied | `playbook/06_requirements_method.md` § 2 (BDD foundation, definition-first approach); `prompts/requirements_coach/system.md` (BDD rules and two-mode operation preserved verbatim) |
| M-13 | Document trail as mandatory rule: all serious handoff documents committed to git; EOD batches, session summaries, handoff notes mandatory. | Satisfied | `playbook/09_git_and_doctrail.md` §§ 1, 6 (document trail as mandatory rule, the five-element body); `playbook/01_principles.md` § 3 and § 6; `playbook/02_warm_cold_rhythm.md` § 5 |
| M-14 | Commit log analysis at start of each build session: synthesise notable changes, regressions, deviations; evidence base for human review. | Satisfied | `playbook/08_post_build_protocol.md` § 2 (commit log analysis as Stage 1 first activity); `prompts/module_build_coach/post_build.md` Activity 1 |
| M-15 | Formal document review and handoff protocol: one-paragraph abstract and RACI matrix on all key handoff documents. Aligns with RACI patterns. | Satisfied | `playbook/07_handoff_package.md` § 4 (handoff brief contents including Abstract and RACI matrix); `prompts/module_build_coach/onboarding.md` Step 5 (RACI identification, canary D-GOV-01) |

### Should Have

| ID | Requirement (summary) | Status | Satisfying document(s) |
|---|---|---|---|
| S-01 | Intake protocol for pre-existing requirements thinking: defined protocol for ingesting prior material into the requirements group framework. | Satisfied | `playbook/06_requirements_method.md` § 5 (intake protocol for pre-existing requirements); `prompts/module_build_coach/requirements_orchestration.md` §§ 1-3 |
| S-02 | Protocol for reopening closed requirements groups: defined reopen, amend, re-close procedure with cross-group integrity maintained. | Satisfied | `playbook/06_requirements_method.md` § 7 (reopening closed requirements groups); `prompts/module_build_coach/requirements_orchestration.md` § 5 |
| S-03 | *(Merged into M-15 at source — RACI documentation and stakeholder communication.)* | Satisfied (via M-15) | See M-15 row above |
| S-04 | Plan for a post-build coaching agent from the start of the project. | Satisfied | `playbook/08_post_build_protocol.md` § 7 (retrospective handoff and post-build coaching agent); `prompts/module_build_coach/post_build.md` (retrospective handoff section); `prompts/module_build_coach/onboarding.md` Step 4 (referenced in source prompt v6 — identify post-build coaching needs) |
| S-05 | *(Merged into M-09 at source — coding agent characterisation.)* | Satisfied (via M-09) | See M-09 row above |
| S-06 | Programme-level parking lot mechanism: prompt human when a parked item has cross-project scope; collect and pass to Programme Coach at retro. | Satisfied | `playbook/10_programme_layer.md` § 6 (parking lot escalation, verbatim protocol from canary D-WMP-02); `prompts/module_build_coach/session_boundary.md` Step 6; `templates/programme_parking_lot.md` |
| S-07 | Reinforce success statements at close of requirements and post-build: revisit high-level success statements; flag gaps. | Satisfied | `playbook/06_requirements_method.md` § 11 (reinforce success statements at requirements close); `playbook/08_post_build_protocol.md` § 5; `prompts/module_build_coach/post_build.md` Activity 8; `prompts/module_build_coach/requirements_orchestration.md` § 9 |
| S-08 | Ticket decomposition review step: after coding agent returns decomposition, review for completeness, sequencing, and ADR dependency alignment before implementation. | Satisfied | `playbook/07_handoff_package.md` § 11 (ticket decomposition review); `prompts/module_build_coach/produce_handoff_package.md` |
| S-09 | Continuous improvement KPI framing: post-build code review as primary KPI; what changes would have prevented the top three findings? Long-term direction: zero issues. | Satisfied | `playbook/01_principles.md` § 8 (KPI framing, verbatim from canary CP-05); `playbook/08_post_build_protocol.md` § 9; `prompts/module_build_coach/post_build.md` (continuous improvement KPI section) |
| S-10 | Retro document commit as a standard rule: every project retrospective committed to the project repository. | Satisfied | `playbook/08_post_build_protocol.md` § 7 (retro document commit as standard rule, source canary D-ART-01); `prompts/module_build_coach/post_build.md` (retrospective handoff section) |
| S-11 | Time estimation protocol: estimates as ranges, cite basis, flag task types historically underestimated (requirements elicitation). | Satisfied | `framework/prompts/coaching_master_prompt_v6.md` (time estimation protocol in onboarding sequence — preserved in source; the refactored version carries this in `prompts/module_build_coach/onboarding.md` Step 8 and the session charter discipline in `playbook/02_warm_cold_rhythm.md` § 3) |
| S-12 | Commit log analysis as mandatory retrospective input alongside retro document. | Satisfied | `playbook/08_post_build_protocol.md` § 7 (assemble handoff materials including synthesised commit log analysis as mandatory input); `prompts/module_build_coach/post_build.md` (retrospective handoff: mandatory input listed) |
| S-13 | Formal checks sequencing: blind spot and gap analysis first; present findings to human; only then proceed to integrity and completeness checks. | Satisfied | `playbook/06_requirements_method.md` § 8 (sequencing rationale: blind spot and gap checks first); `prompts/module_build_coach/requirements_orchestration.md` § 6 (eight-step sequence with rationale); `playbook/02_warm_cold_rhythm.md` § 5 (EOD batch Steps 4 and 5) |

### Could Have

| ID | Requirement (summary) | Status | Satisfying document(s) |
|---|---|---|---|
| C-01 | Preflight review step: review preflight prompt for known issues before running it. | Satisfied | `prompts/module_build_coach/onboarding.md` Step 3 (preflight report: confirm Preflight Status Complete; ask for it before proceeding); `templates/preflight_report.md` (preflight report template with cross-field consistency rule) |
| C-02 | Minimise distinct document locations as a design constraint. | Satisfied | `playbook/09_git_and_doctrail.md` § 7 (minimise distinct document locations, source canary F24); `playbook/01_principles.md` § 6 |
| C-03 | Coding rules compliance verification in post-build review. | Satisfied | `playbook/08_post_build_protocol.md` § 2 (coding rules compliance verification); `prompts/module_build_coach/post_build.md` Activity 6 |
| C-04 | Future-proofing checkpoint in post-build review. | Satisfied | `playbook/08_post_build_protocol.md` § 4 (future-proofing checkpoint, source canary F20); `prompts/module_build_coach/post_build.md` Activity 7 |
| C-05 | Parallel working decision guidance: lightweight guidance; human judges timing; coaching agent monitors outcomes. | Satisfied | `playbook/02_warm_cold_rhythm.md` § 9 (parallel working — signal moments, monitor outcomes, human decides) |
| C-06 | Security-critical ADR tracking: maintain short list; verify each before accepting build as complete. | Satisfied | `playbook/07_handoff_package.md` § 4 (security-critical ADR list in handoff brief); `playbook/08_post_build_protocol.md` § 2 (critical ADR verification); `prompts/module_build_coach/post_build.md` Activity 4 |
| C-07 | Specification session summary distinction: distinguish specification session summaries from warm-session handoff notes. | Satisfied | `playbook/02_warm_cold_rhythm.md` § 4 (handoff note defined; note on distinction from Three-Document Handoff Package); `playbook/09_git_and_doctrail.md` § 6 (artefact table; spec artefacts in `/specs/drafts/` then `/specs/`; handoff notes in `/log/`) |

### Won't Have (listed for completeness; no mapping required)

| ID | Requirement (summary) | Status | Notes |
|---|---|---|---|
| W-01 | Integration with an external project management tool. | Won't Have (this iteration) | Preserved in `meta/parking_lot.md`. The task register approach in the playbook is the right first step. |
| W-02 | Automated CI/CD gates for coding rules compliance. | Won't Have (this iteration) | Preserved in `meta/parking_lot.md`. Tool-specific and environment-specific; the post-build review is the manual equivalent. |
| W-03 | Multi-agent orchestration within a single task. | Won't Have (this iteration) | Preserved in `meta/parking_lot.md`. Platform capability question; the handoff model provides clean context boundaries. |
| W-04 | Formal risk register. | Won't Have (this iteration) | Preserved in `meta/parking_lot.md`. Current signal mechanisms provide adequate risk coverage at current scale. |

---

## 2. FW Improvements (10 total, source: `RetrospectiveReport_LLMTestDataGenerator.md`)

The FW items originate from the LLM Test Data Generator retrospective (April 2026). FW-01 through FW-07 were implemented in the v6 source repo (as recorded in `meta/changelog.md` pre-v2 entries and `meta/CHANGELOG.md` v2 entries). FW-08, FW-09, and FW-10 were explicitly deferred as Could Haves (`meta/parking_lot.md`).

| ID | Improvement (summary) | Classification | Status | Satisfying document(s) |
|---|---|---|---|---|
| FW-01 | Fix template path mismatches and directory structure inconsistencies; clarify prescribed paths for parking lot and requirements map. | Must Have | Satisfied | `GLOSSARY.md` (three distinct parking lots with canonical names); `playbook/09_git_and_doctrail.md` § 6 (prescribed directory structure); `prompts/module_build_coach/onboarding.md` Step 3 (prescribed paths in read sequence) |
| FW-02 | Formalise pre-handoff conversations: mandatory pre-handoff gate checklist before Three-Document Handoff Package is assembled. | Must Have | Satisfied | `prompts/module_build_coach/session_boundary.md` (Pre-handoff gate section — four-item checklist); `playbook/07_handoff_package.md` § 10 (pre-handoff Q&A — mandatory step) |
| FW-03 | Post-build bolt-on ticketing rule: any change after initial build must have a ticket created before implementation. | Must Have | Satisfied | `prompts/module_build_coach/post_build.md` (post-build bolt-on ticketing, LLM TDG retro FW-03/FW-04 cited); `playbook/08_post_build_protocol.md` § 3 and § 6; `prompts/coding_agent/rules_template.md` § 6 |
| FW-04 | Module Build Coach issues tracking: log all post-build bolt-ons to `/planning/issues.md`; issues file maintained as audit record. | Must Have | Satisfied | `prompts/module_build_coach/post_build.md` (post-build bolt-on tracking, issues.md maintenance); `playbook/08_post_build_protocol.md` § 3 |
| FW-05 | NFR sequencing before functional requirements: NFR group must be the first proposed; if deferred, record as explicit risk. | Should Have | Satisfied | `playbook/06_requirements_method.md` § 5 (NFR sequencing — NFRs come first); `prompts/module_build_coach/requirements_orchestration.md` § 2 (NFR sequencing, canary CP-02) |
| FW-06 | UI/UX prompt at requirements close: explicit prompt about operator experience before closing requirements phase. | Should Have | Satisfied | `playbook/06_requirements_method.md` § 10 (UI/UX prompt at requirements close, source LLM TDG retro FW-06); `prompts/module_build_coach/requirements_orchestration.md` § 8 |
| FW-07 | Rigorous formal checks sequence: blind spot and gap analysis first, present to human, then proceed to integrity checks. Eight-step sequence. | Should Have | Satisfied | `playbook/06_requirements_method.md` § 8 (eight-step formal-checks sequence); `prompts/module_build_coach/requirements_orchestration.md` § 6; `playbook/02_warm_cold_rhythm.md` § 5 (EOD batch) |
| FW-08 | Module Build Coach decomposition into a Python script with hard-coded phase gates. | Could Have | **Deferred → `templates/playbook_backlog.md#PB-001`** | Not implemented. Significant architectural change; deferred pending evidence from v2 operation. |
| FW-09 | Dedicated NFR Coach agent: specialised agent with library of context-aware NFRs. | Could Have | **Deferred → `templates/playbook_backlog.md#PB-002`** | Not implemented. The requirements orchestration module handles NFR sequencing adequately at v2 stage. |
| FW-10 | Reusable Replit-specific coding agent knowledge document: Vitest harness design strategy and Replit-specific patterns. | Could Have | **Deferred → `templates/playbook_backlog.md#PB-003`** | Not implemented. The environment-aware audit trail protocol in `prompts/module_build_coach/onboarding.md` Step 6 covers the principle; a Replit-specific document is deferred. |

---

## 3. Programme Coach Upgrade Requirements (source: `programme_coach_upgrade_requirements.md`)

The source document is not in this repository (it was supplied externally). Content is reconstructed from `REFACTOR_PLAN.md` Section 13 (provenance table) and confirmed against the refactored documents. Must Have and Should Have items only; Won't Haves from this source are not separately listed.

| ID | Requirement (summary) | Priority | Status | Satisfying document(s) |
|---|---|---|---|---|
| UR-M-01 | Strengthened onboarding: explicit repo naming, halt-on-access-failure (anti-substitution). | Must Have | Satisfied | `prompts/module_build_coach/onboarding.md` Steps 1-2 (explicit repo naming + halt-on-access-failure rule) |
| UR-M-02 | Corrected formal checks sequencing: blind spot and gap analysis presented to human before final integrity/completeness checks. | Must Have | Satisfied | `playbook/06_requirements_method.md` § 8; `prompts/module_build_coach/requirements_orchestration.md` § 6; `playbook/02_warm_cold_rhythm.md` § 5 |
| UR-M-03 | Include 'minimal' in formal checks: minimal set check as the eighth step in the formal-checks sequence. | Must Have | Satisfied | `playbook/06_requirements_method.md` § 8 Step 8 (Minimal Set Check); `prompts/module_build_coach/requirements_orchestration.md` § 6 Step 8 |
| UR-M-04 | Adapted Requirements Coach prompt: v5 generic-framework source adapted with terminology updates and playbook cross-references; not a deep generalisation pass. | Must Have | Satisfied | `prompts/requirements_coach/system.md` (adapted from `_INPUTS/requirements_coach_v5_source.md`; two-mode operation and Integrity Mandate preserved verbatim) |
| UR-M-05 | Preflight report template: resolve the Preflight Status: Pending / Complete consistency bug between working brief and preflight report. | Must Have | Satisfied | `templates/preflight_report.md` (§ Notes for maintaining agent: cross-field consistency rule); `templates/working_brief.md` (Preflight Status field with consistency guidance) |
| UR-M-06 | Working brief Preflight Status consistency fix: when preflight is complete, both the Preflight Report and the Working Brief Preflight Status must be updated in the same session. | Must Have | Satisfied | `templates/preflight_report.md` § When to update (same-session cross-update rule); `prompts/module_build_coach/onboarding.md` Step 3 (confirm Preflight Status: Complete) |
| UR-M-07 | Module Build Coach does not silently review wrong repo or substitute target: anti-substitution rule explicit and enforced. | Must Have | Satisfied | `prompts/module_build_coach/onboarding.md` Steps 1-2 and anti-pattern section (Failure Mode 1 prevention, hard halt rule) |
| UR-M-08 | Define exactly what Programme Coach hands off to a new Module Build Coach: authorisation note, Foundation Pack, programme ADRs listed. | Must Have | Satisfied | `playbook/10_programme_layer.md` § 8 (Module Build authorisation preconditions); `prompts/programme_coach/module_build_authorisation.md` |
| UR-M-09 | Project initiation protocol: complete, usable, and robust. | Must Have | Satisfied | `playbook/11_programme_bootstrapping.md` (four-stage initiation process); `prompts/programme_coach/programme_bootstrapping.md`; `prompts/programme_coach/programme_initiation.md`; `templates/programme_foundation_pack.md` |
| UR-M-10 | Working brief template complete and correctly populated: Current Unit of Work contrast table as first section. | Must Have | Satisfied | `templates/working_brief.md` (Critical: Current Unit of Work contrast table, verbatim from `_INPUTS/example_working_brief_canary.md`) |
| UR-M-11 | Initial population of repository content handled correctly: what the Programme Coach writes vs what the Module Build Coach writes at the start. | Must Have | Satisfied | `prompts/programme_coach/module_build_authorisation.md` (what is handed off); `prompts/module_build_coach/onboarding.md` Steps 1-4 (what the Module Build Coach reads and writes at start) |
| UR-S-01 | Programme parking lot format defined: explicit format with escalation mechanism. | Should Have | Satisfied | `templates/programme_parking_lot.md`; `playbook/10_programme_layer.md` § 6 (parking lot escalation protocol verbatim from canary D-WMP-02) |
| UR-S-02 | Retrospective intake protocol: structured intake for retrospective outputs into programme backlog. | Should Have | Satisfied | `prompts/programme_coach/retrospective_intake.md`; `templates/retrospective_intake_report.md`; `playbook/10_programme_layer.md` § 9 |
| UR-S-03 | Formalisation around Direction and Vision: bootstrapping conversations cover the D&V topics explicitly. | Should Have | Satisfied | `playbook/11_programme_bootstrapping.md` § 3 (Stage 1 topics including Direction & Vision); `templates/bootstrap_conversation_capture.md` |

---

## 4. Canary Retrospective Items (source: `_INPUTS/retro_canary_coaching_2026-03-17.md`)

### CP Items (Coaching Prompt Improvements)

| ID | Item (summary) | Status | Satisfying document(s) | Notes |
|---|---|---|---|---|
| CP-01 | Mandatory post-build phase with test suite authoring protocol: tests as named deliverables; Gherkin attached; libraries in opening; testing requirements before feature descriptions. | Satisfied | `playbook/07_handoff_package.md` § 5 (test suite authoring protocol, verbatim from canary CP-01); `playbook/08_post_build_protocol.md` §§ 1-2; `prompts/module_build_coach/post_build.md` Activities 1-5 | Corresponds to M-01 and M-02 |
| CP-02 | Handoff brief authoring standards: scope constraint language (MUST NOT) and NFR tiering (Tier 1 / Tier 2). | Satisfied | `playbook/07_handoff_package.md` §§ 6-7 (NFR tiering and scope constraint language); `playbook/06_requirements_method.md` §§ 5, 9; `prompts/module_build_coach/requirements_orchestration.md` §§ 2, 7 | Corresponds to M-03 and M-04 |
| CP-03 | ADR citability gate (lightweight) and evidence-based integrity check checklist (written report committed). | Satisfied | `playbook/06_requirements_method.md` § 3 (ADR citability gate) and § 6 (evidence-based integrity checklist); `prompts/module_build_coach/requirements_orchestration.md` § 4 | Corresponds to M-05 and M-06 |
| CP-04 | Coding agent onboarding step: ask what audit trail and commit discipline the agent supports; include appropriate protocol in handoff brief. | Satisfied | `prompts/module_build_coach/onboarding.md` Step 6 (Coding Agent characterisation); `playbook/09_git_and_doctrail.md` § 2 (Repl-environment audit-trail protocol) | Corresponds to M-09 (partial) |
| CP-05 | Continuous improvement KPI framing: post-build code review is primary KPI; retro question: what would have prevented the top three findings? Direction: zero issues, a perfect build. | Satisfied | `playbook/01_principles.md` § 8 (KPI framing, verbatim from canary CP-05); `playbook/08_post_build_protocol.md` § 9; `prompts/module_build_coach/post_build.md` (KPI section) | Corresponds to S-09 |
| CP-06 | Mandatory session charter gate: state charter explicitly; invite confirmation; receive acknowledgement before any substantive work. Gate applies every session without exception. | Satisfied | `prompts/module_build_coach/session_boundary.md` Step 9 (mandatory session-charter gate, canary CP-06 cited); `playbook/02_warm_cold_rhythm.md` § 3 | Corresponds to M-07 |
| CP-07 | Context management and build model protocol: working state summary committed at each session boundary; proactive context-load flagging; characterise coding agent before build. | Satisfied | `prompts/module_build_coach/session_boundary.md` Step 5 (context management, canary CP-07 cited); `prompts/module_build_coach/onboarding.md` Steps 6-7 (build model establishment) | Corresponds to M-08 and M-09 |

### D Items (Decision Items)

| D-Ref | Item (summary) | Verdict | Status | Satisfying document(s) | Notes |
|---|---|---|---|---|---|
| D-REQ-01 | Intake protocol for pre-existing requirements thinking. | Accept | Satisfied | `playbook/06_requirements_method.md` § 5 (intake protocol); `prompts/module_build_coach/requirements_orchestration.md` § 1 | Corresponds to S-01 |
| D-REQ-02 | Protocol for reopening closed requirements groups. | Accept | Satisfied | `playbook/06_requirements_method.md` § 7 (reopening protocol); `prompts/module_build_coach/requirements_orchestration.md` § 5 | Corresponds to S-02 |
| D-REQ-03 | Reinforce success statements at close of requirements and post-build. | Accept | Satisfied | `playbook/06_requirements_method.md` § 11; `playbook/08_post_build_protocol.md` § 5; `prompts/module_build_coach/requirements_orchestration.md` § 9; `prompts/module_build_coach/post_build.md` Activity 8 | Corresponds to S-07 |
| D-WMP-01 | Parallel working decision protocol. | Park | **Parked** | — | Deliberately not refactor-scope. Both Tom and Dil concluded humans are better placed to judge when parallel working is appropriate. Lightweight guidance preserved in `playbook/02_warm_cold_rhythm.md` § 9 (C-05 coverage). Not added to playbook backlog. |
| D-WMP-02 | Programme-level parking lot artefact and escalation mechanism. | Accept — modified | Satisfied | `playbook/10_programme_layer.md` § 6 (escalation protocol verbatim from canary D-WMP-02); `templates/programme_parking_lot.md`; `prompts/module_build_coach/session_boundary.md` Step 6 | Corresponds to S-06 |
| D-WMP-03 | Version the working method protocol to v3. | Accept | Satisfied | Content of the v3 working method protocol is absorbed into `playbook/02_warm_cold_rhythm.md` (the full warm-cold rhythm chapter) and `playbook/09_git_and_doctrail.md`. Source repo `working_method_protocol_v3.md` existed; its content is restructured into the refactored playbook. | The monolithic protocol is now modular across playbook chapters. |
| D-GOV-01 | Structured stakeholder touchpoint protocol and RACI identification. | Accept — modified | Satisfied | `prompts/module_build_coach/onboarding.md` Step 5 (RACI identification, canary D-GOV-01 cited); `prompts/module_build_coach/session_boundary.md` Step 7 (stakeholder touchpoint judgement) | Corresponds to M-15 (partial) |
| D-GOV-02 | Scope checkpoint before build begins. | Accept | Satisfied | `prompts/module_build_coach/session_boundary.md` (Pre-handoff gate: formal scope review as item 2); `playbook/07_handoff_package.md` § 3 | Corresponds to M-10 |
| D-GOV-03 | Plan for post-build coaching agent from the start. | Accept | Satisfied | `playbook/08_post_build_protocol.md` § 7 (retrospective handoff and post-build coaching agent); `prompts/module_build_coach/onboarding.md` (identifies post-build coaching needs in the source v6 coaching prompt onboarding sequence) | Corresponds to S-04 |
| D-ART-01 | Commit retro document to repository as a standard rule for all future retros. | Accept — modified | Satisfied | `playbook/08_post_build_protocol.md` § 7 (retro document commit as standard rule, governance decision for all Module Builds, source canary D-ART-01); `prompts/module_build_coach/post_build.md` (retrospective handoff section) | Corresponds to S-10 |
| D-ART-02 | Produce v6 coaching master prompt. | Accept — deferred | Satisfied | The v6 monolith is historically delivered (in `framework/prompts/coaching_master_prompt_v6.md`). The v2 refactor decomposes it into the modular structure under `prompts/module_build_coach/`. The decompositional work is the refactor itself. | This was the triggering event for the v2 refactor. |
| D-ART-03 | Produce v3 working method protocol. | Accept — deferred | Satisfied | The source repo `working_method_protocol_v3.md` exists. Content is absorbed into the refactored playbook chapters (`playbook/02_warm_cold_rhythm.md`, `playbook/09_git_and_doctrail.md`, and `playbook/04_boundaries.md`). | The v3 protocol content is now distributed across the modular playbook. |
| D-ART-04 | Decide status of Cursor build documentation review. | Discard | Satisfied (by discard) | Not applicable. Correctly discarded at source. | No refactored document needed. |

---

## 5. Reverse Map — by refactored document

For each major refactored document, the requirements it satisfies.

| Document | Requirements satisfied |
|---|---|
| `playbook/01_principles.md` | M-07 (session-charter gate principle), M-11 (warm-cold rhythm as structural principle), M-13 (document trail as mandatory rule), S-09 / CP-05 (KPI framing, § 8) |
| `playbook/02_warm_cold_rhythm.md` | M-07 (session-charter gate mechanics), M-08 (context management protocol summary), M-11 (warm-cold rhythm full mechanics), M-13 (document trail operationally), S-13 / FW-07 (formal checks sequencing in EOD batch), C-05 / D-WMP-01 (parallel working guidance), C-07 (session summary distinction) |
| `playbook/03_failure_modes.md` | M-05 (cites ADR citability gate prevention), M-09 (agent characterisation: Failure Mode 5 prevention) — referenced by many docs as the canonical catalogue |
| `playbook/04_boundaries.md` | M-09 (coding agent onboarding boundary), M-10 (scope checkpoint referenced), M-15 (RACI boundary rules) |
| `playbook/06_requirements_method.md` | M-03 (scope constraint language § 9), M-04 (NFR tiering § 5), M-05 (ADR citability gate § 3), M-06 (evidence-based integrity checklist § 6), M-12 (BDD foundation § 2, definition-first § 2), M-14 (traceability matrix § 12), S-01 / D-REQ-01 (intake protocol § 5), S-02 / D-REQ-02 (reopening protocol § 7), S-07 / D-REQ-03 (reinforce success statements § 11), S-13 / FW-07 / UR-M-02 / UR-M-03 (formal-checks sequence § 8, eight steps including minimal set), FW-05 (NFR sequencing § 5), FW-06 (UI/UX prompt § 10), C-07 (specification session summary distinction) |
| `playbook/07_handoff_package.md` | M-01 (post-build protocol referenced), M-02 / CP-01 (test suite authoring protocol § 5), M-03 / CP-02 (scope constraint language § 7), M-04 / CP-02 (NFR tiering § 6), M-10 / D-GOV-02 (handoff gate preconditions § 3), M-15 (RACI in handoff brief § 4), S-08 (ticket decomposition review § 11), FW-02 (pre-handoff Q&A § 10), C-06 (security-critical ADR list § 4), UR-M-10 (working brief contrast table referenced) |
| `playbook/08_post_build_protocol.md` | M-01 / CP-01 (mandatory post-build phase §§ 1-2), M-14 (commit log analysis § 2), S-04 / D-GOV-03 (post-build coaching agent plan § 7), S-07 / D-REQ-03 (reinforce success statements § 5), S-09 / CP-05 (KPI framing § 9), S-10 / D-ART-01 (retro document commit § 7), S-12 (commit log analysis as mandatory retro input § 7), C-03 (coding rules compliance § 2), C-04 (future-proofing checkpoint § 4), C-06 (security-critical ADR verification § 2), FW-03 / FW-04 (post-build bolt-on ticketing §§ 3, 6) |
| `playbook/09_git_and_doctrail.md` | M-08 (context management: working state summary referenced), M-09 / CP-04 (Repl-environment audit trail § 2), M-13 (document trail as mandatory rule §§ 1, 6), C-02 (minimise distinct document locations § 7), C-07 (specification session summary distinction, artefact table § 6), D-WMP-03 (v3 working method protocol content absorbed) |
| `playbook/10_programme_layer.md` | S-04 / D-GOV-03 (post-build coaching agent § 8), S-06 / D-WMP-02 (parking lot escalation § 6), UR-M-08 (Module Build authorisation § 8), UR-S-02 (retrospective intake protocol § 9) |
| `playbook/11_programme_bootstrapping.md` | UR-M-09 (project initiation protocol), UR-S-03 (Direction and Vision formalisation § 3) |
| `prompts/module_build_coach/onboarding.md` | M-09 / CP-04 / CP-07 (coding agent characterisation Steps 6-7), M-15 / D-GOV-01 (RACI identification Step 5), UR-M-01 (repo naming + halt-on-access-failure Steps 1-2), UR-M-07 (anti-substitution rule Steps 1-2 + anti-pattern section), UR-M-11 (initial population clarity) |
| `prompts/module_build_coach/session_boundary.md` | M-07 / CP-06 (session-charter gate Step 9), M-08 / CP-07 (context management Step 5), S-06 / D-WMP-02 (programme parking-lot escalation Step 6), M-10 / D-GOV-02 (pre-handoff gate: formal scope review), D-GOV-01 (stakeholder touchpoint judgement Step 7), FW-02 (pre-handoff gate checklist) |
| `prompts/module_build_coach/requirements_orchestration.md` | M-03 / CP-02 / FW-07 (scope constraint language § 7), M-04 / CP-02 / FW-05 (NFR sequencing §§ 2), M-05 / CP-03 (ADR citability gate § 4), M-06 / CP-03 (evidence-based integrity check § 4), S-01 / D-REQ-01 (intake protocol §§ 1-3), S-02 / D-REQ-02 (reopening § 5), S-07 / D-REQ-03 (reinforce success statements § 9), S-13 / UR-M-02 / UR-M-03 (formal-checks sequence § 6 with minimal set), FW-06 (UI/UX prompt § 8) |
| `prompts/module_build_coach/produce_handoff_package.md` | M-02 / CP-01 (test suite authoring), M-03 / CP-02 (scope constraint language), S-08 (ticket decomposition review), FW-02 (anti-conflation pre-handoff gate), UR-M-04 (handoff package clarity) |
| `prompts/module_build_coach/post_build.md` | M-01 / CP-01 (post-build protocol Activities 1-5), M-14 (commit log analysis Activity 1), S-07 / D-REQ-03 (reinforce success statements Activity 8), S-09 / CP-05 (KPI framing), S-10 / D-ART-01 (retro document commit), C-03 (coding rules compliance Activity 6), C-04 (future-proofing Activity 7), FW-03 / FW-04 (post-build bolt-on ticketing) |
| `prompts/module_build_coach/eod_batch.md` | S-13 / FW-07 (formal checks sequencing in EOD batch) |
| `prompts/requirements_coach/system.md` | M-12 (BDD rules preserved verbatim; two-mode operation preserved), UR-M-04 (v5 source adapted with terminology updates and cross-references) |
| `prompts/programme_coach/programme_bootstrapping.md` | UR-M-09 (project initiation protocol — orchestrates Stages 1-3) |
| `prompts/programme_coach/programme_initiation.md` | UR-M-09 (project initiation protocol — Stage 4 Foundation Pack assembly) |
| `prompts/programme_coach/module_build_authorisation.md` | UR-M-08 (Programme Coach handoff to Module Build Coach), UR-M-11 (initial repository population) |
| `prompts/programme_coach/retrospective_intake.md` | UR-S-02 (retrospective intake protocol); enables the FW-number classification pipeline |
| `prompts/coding_agent/rules_template.md` | M-02 (test suite as named deliverables: testing rules section), FW-03 / FW-04 (post-build bolt-on ticketing § 6) |
| `templates/working_brief.md` | UR-M-05 / UR-M-06 (Preflight Status field), UR-M-10 (Current Unit of Work contrast table) |
| `templates/preflight_report.md` | UR-M-05 / UR-M-06 (preflight report template with cross-field consistency rule), C-01 (preflight review step) |
| `templates/programme_parking_lot.md` | S-06 / D-WMP-02 (programme parking lot format), UR-S-01 (parking lot format defined) |
| `templates/playbook_backlog.md` | FW-08 (PB-001), FW-09 (PB-002), FW-10 (PB-003) — deferred Could Have items |
| `templates/bootstrap_conversation_capture.md` | UR-S-03 (Direction and Vision formalisation — Stage 1 capture) |
| `templates/programme_foundation_pack.md` | UR-M-09 (Foundation Pack assembly) |
| `templates/retrospective_intake_report.md` | UR-S-02 (retrospective intake report template) |
| `meta/parking_lot.md` | W-01, W-02, W-03, W-04 (Won't Have items preserved), FW-08, FW-09, FW-10 (deferred Could Haves preserved) |

---

## 6. Orphan Check

All requirements have been mapped to a satisfying document or explicitly deferred/parked. **Orphan count: 0.**

No requirement in any of the four sources is unmapped and undeferred.

---

## 7. Deferred Items

Items explicitly deferred to the playbook backlog with PB-XXX references:

| PB Ref | FW Ref | Description | Source | Classification | Notes |
|---|---|---|---|---|---|
| PB-001 | FW-08 | Module Build Coach decomposition into a Python script with hard-coded phase gates | LLM TDG Retrospective, April 2026 | Could Have | Would replace the prompt-based Module Build Coach with a programmatic orchestrator. Significant architectural change. Requires evidence from v2 prompt-based operation before committing. |
| PB-002 | FW-09 | Dedicated NFR Coach agent | LLM TDG Retrospective, April 2026 | Could Have | A specialised agent with a library of context-aware NFRs. The NFR sequencing protocol in v2 (FW-05, UR-M-02) addresses the immediate need. A dedicated agent would be a future enhancement. |
| PB-003 | FW-10 | Reusable Replit-specific coding agent knowledge document | LLM TDG Retrospective, April 2026 | Could Have | The Replit checkpoint pattern is documented in `playbook/09_git_and_doctrail.md` § 2 and `prompts/module_build_coach/onboarding.md` Step 6. A full Replit-specific document covering Vitest harness design strategy is deferred. |

These items are also carried in `meta/parking_lot.md` with their original FW numbers.

---

## 8. Parked Items

Items deliberately not in scope for this refactor and not added to the playbook backlog:

| D-Ref | Description | Rationale |
|---|---|---|
| D-WMP-01 | Parallel working decision protocol | Both Tom and Dil concluded humans are better placed to judge when parallel working is appropriate. Lightweight guidance is preserved in `playbook/02_warm_cold_rhythm.md` § 9 (which also satisfies C-05). Adding a full coaching-agent-driven protocol would risk overloading the agent's context without proportionate benefit. Not added to the playbook backlog. |

---

## 9. Judgement Calls

The following mappings required interpretation:

1. **S-11 (time estimation protocol):** The v6 source coaching prompt contains explicit time-estimation guidance in the onboarding section. The refactored prompt decomposes this across `prompts/module_build_coach/onboarding.md` Step 8 (propose first session charter) and `playbook/02_warm_cold_rhythm.md` § 3 (session charter format: T-shirt size as range, not point estimate). The requirement is satisfied by the refactored session charter discipline, though the explicit "flag task types historically underestimated (particularly requirements elicitation)" language is less prominent in the refactored form than in the monolithic source prompt. Mapped as Satisfied with a note that a future refactor cycle might strengthen this to ensure the historical underestimation pattern is explicitly flagged.

2. **D-ART-02 and D-ART-03 (produce v6 coaching master prompt and v3 working method protocol):** These were decisions at the canary retro to produce specific artefacts. Both are Satisfied by the v2 refactor itself: D-ART-02 is satisfied by the modular prompt structure (the monolith was decomposed); D-ART-03 is satisfied by the v3 working method protocol content being absorbed into the refactored playbook chapters. The mapping notes this is a "Accept — deferred then delivered" status.

3. **Upgrade requirement UR-M-04 scope:** The upgrade requirement is that the Requirements Coach prompt be present, in its latest version, and generic. The `prompts/requirements_coach/system.md` satisfies this. The traceability maps this without asserting that every line of the v5 source is present — the adaptation (terminology + cross-references) is confirmed by the Refactor Plan and the Changelog but cannot be mechanically verified here.

4. **FW-01 (path mismatch fix):** The original LLM TDG retro FW-01 addressed template path mismatches in the v6 coaching master prompt. In the v2 refactor, the fix is structural: paths are now canonical terms in `GLOSSARY.md` and the prescribed directory structure is stated explicitly in `prompts/module_build_coach/onboarding.md` Step 3 and `playbook/09_git_and_doctrail.md` § 6. The requirement is satisfied by the structural canonicalisation rather than a localised fix.

5. **C-05 (parallel working guidance) vs D-WMP-01 (parked):** There is an apparent tension: C-05 requires "lightweight guidance in the coaching prompt for when parallel working is appropriate" (satisfied by `playbook/02_warm_cold_rhythm.md` § 9), while D-WMP-01 is parked. This is coherent: D-WMP-01 proposed a full coaching-agent-driven *decision protocol*, which is richer than the lightweight guidance C-05 requires. The lightweight guidance in § 9 satisfies C-05; the fuller decision protocol remains parked.

---

*For the evolution protocol that will produce future entries in this traceability map, see `meta/playbook_evolution_protocol.md`. For the playbook backlog that holds the deferred items, see `templates/playbook_backlog.md`.*
