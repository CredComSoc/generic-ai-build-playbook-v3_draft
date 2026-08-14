# AI Build Playbook — Refactor Plan (Final v2)

**For:** Tom Woodroof
**By:** Claude (Opus 4.7), in chat session
**Date:** 13 May 2026
**Status:** Final v2. Locked in for Claude Code execution.
**Supersedes:** `REFACTOR_PLAN.md` v1 (earlier in this chat)
**Why v2:** Adds Programme bootstrapping as a substantive seventh Programme Coach responsibility; folds in the `programme_coach_upgrade_requirements.md` Must Haves and Should Haves; folds in the `RetrospectiveReport_LLMTestDataGenerator.md` FW-01 through FW-10 improvements; shifts the worked example toward code/product-quality elements; relaxes git-push permissions; renames `PAGE_OPERATOR.md` → `HALT_NOTICE.md`.

---

## 1. What this system actually is

A **system-level methodology**, expressed as prompts and protocols, for running disciplined AI-assisted software builds on behalf of non-technical founders. Operated by a **programme operator** in a **done-with-you** model.

Three hierarchical levels:

| Level | What it is | Who owns it | Primary agent |
|---|---|---|---|
| **Product** | The founder's venture as a whole. Long-lived. | The founder, with the programme operator. | — |
| **Programme** | Cross-module-build coordination container for one Product. Owns: bootstrapping process, module dependency graph, programme-level ADRs, programme parking lot, framework evolution backlog. Long-lived. | Programme operator. | **Programme Coach** |
| **Module Build** | One bounded engagement of the warm-cold rhythm to build one module. Short-lived (days to weeks). | Programme operator + founder. | **Module Build Coach** |

A **Requirements Coaching Agent** is a separate, scoped agent the Module Build Coach hands off to for Gherkin/ADR authorship. A **Coding Agent** (Cursor/Claude Code/Replit) implements the spec.

## 2. Terminology refactor (locked in)

| Current | Refactored | Rationale |
|---|---|---|
| "Project Coach" | **Module Build Coach** | Removes collision with everyday "project" sense |
| "Project" (operational) | **Module Build** | As above |
| "build project" / "build week" | **Module Build** / **Module Build sprint** | "Sprint" generalises better than "week" |
| "the framework" (whole system) | **the playbook** or **the system** | "Framework" reserved for narrow methodological structures (VSM, BDD) |
| "Programme" | **Programme** (unchanged but now operationally substantive) | Tom's chosen term |
| "Project Coach Framework" | **the playbook** | Removes "framework" overuse |
| "programme parking lot" / "framework parking lot" / "MoSCoW parking lot" | Three distinct things: `module_build_parking_lot.md` (project scope), `programme_parking_lot.md` (cross-module scope), `playbook_backlog.md` (system-evolution scope). MoSCoW is an attribute of items in any lot. |

`GLOSSARY.md` is canonical.

## 3. The Programme Coach: seven substantive responsibilities

Revised from v1 (which had six). Adding bootstrapping as a first-class responsibility.

### 3.1 Programme bootstrapping (NEW)

Before any Module Build can begin, the Programme Coach guides the operator and founder through a four-stage initiation process that establishes the Programme context.

**Stage 1 — Recorded exploratory conversations.** The Programme Coach facilitates structured conversations covering:
- Direction & Vision (the 3–5 year horizon)
- Scope (what is in, what is explicitly out)
- Priority (what matters most)
- Duration (expected programme lifespan)
- Resourcing (people, tools, budget, time)
- Ways of working (cadence, communication, decision authority)
- MoSCoW (initial priority classification at programme level)
- Deliverables and outcomes (what success looks like for the programme)
- Eject triggers and failsafes (what would cause the programme to be paused or terminated)

The conversations are recorded (audio or video) and transcribed. The transcripts become input to Stage 2.

**Stage 2 — AI-generated discussion / thematic analysis papers.** The Programme Coach (or a delegated analysis agent) reads the Stage 1 transcripts and produces:
- A discussion paper synthesising what was said
- A thematic analysis identifying the recurring themes, tensions, and convergences
- An explicit list of unresolved questions surfaced by the conversations

These papers are reviewed and discussed by the operator and founder before proceeding.

**Important constraint:** This stage inverts the usual "AI proposes, human confirms" pattern. The AI is synthesising before the humans have decided what the Programme is. The Programme Coach must be explicit that its output at this stage is *material for the humans to react to and discuss*, not a recommendation. The humans decide what the Programme is, after reading the synthesis.

**Stage 3 — Six/Four Thinking Hats analysis.** A structured analysis using De Bono's Six Thinking Hats (or a four-hat subset, operator's choice) applied to the Programme as it has emerged from Stages 1 and 2. The Programme Coach guides the operator and founder through:
- White Hat (facts and information)
- Red Hat (intuition and feelings)
- Black Hat (caution, risks, what could go wrong)
- Yellow Hat (optimism, benefits, what could go right)
- Green Hat (creativity, alternatives)
- Blue Hat (process, big picture, next steps)

This is a deliberation step. The output is a structured Hats document committed to the Programme Working Repo.

**Stage 4 — Final Programme documentation.** With Stages 1–3 complete, the Programme Coach produces the **Programme Foundation Pack**:
- Programme Working Brief (using the canonical template)
- Programme Scope Document (MoSCoW classified)
- Domain Glossary (specific terms relevant to this Programme)
- Initial Module Decomposition (the first cut at what modules exist and in what order)
- Programme VSM Instantiation

Only when the Programme Foundation Pack is complete and signed off can the Programme Coach proceed to authorise the first Module Build.

### 3.2 Module dependency graph maintenance

Holds `programme/module_dependency_graph.md` as a living state file. New Module Builds cannot begin until upstream dependencies are confirmed to be in the correct state.

### 3.3 Programme-level ADRs

Architectural decisions binding across modules (database choice, auth approach, deployment platform, primary language/framework) live in `programme/adrs/`. Module Build Coaches cannot override; conflicts escalate.

### 3.4 Parking lot escalation

Items from Module Build parking lots with cross-module implications are escalated to the programme parking lot at Module Build session boundaries. The Programme Coach reviews and decides: trigger new Module Build / change programme ADR / keep parked / reject.

### 3.5 Programme retrospectives

Periodic, distinct from Module Build retrospectives. Look across multiple completed Module Builds. Identify lessons → propose updates to the playbook itself via `playbook_backlog.md`.

### 3.6 Module Build authorisation

Before each new Module Build: verify preconditions (dependencies met, scope agreed, founder availability), authorise instantiation of the Module Build Coach.

### 3.7 Retrospective intake protocol (NEW)

Define a structured intake protocol so retrospective outputs (like `RetrospectiveReport_LLMTestDataGenerator.md`) can be consumed and translated into framework MoSCoW requirements that flow into `playbook_backlog.md`. The Programme Coach reads a retrospective report and produces a triaged list of FW-numbered improvements with classifications.

## 4. The operating model: done-with-you implications

Confirmed: the **programme operator** is the primary user. The founder experiences the methodology through coached conversations. The repo is operator-first.

## 5. Final target architecture (v2)

Changes from v1 marked with ★★ (new in v2). Changes from source repo marked with ★.

```
ai-build-playbook/
│
├── README.md
├── QUICKSTART.md
├── GLOSSARY.md
│
├── playbook/
│   ├── 00_overview.md                      ★
│   ├── 01_principles.md                    ★
│   ├── 02_warm_cold_rhythm.md              ★
│   ├── 03_failure_modes.md                 ★ (preserved verbatim with terminology updates)
│   ├── 04_boundaries.md                    ★
│   ├── 05_vsm_reference.md                 ★
│   ├── 06_requirements_method.md           ★
│   ├── 07_handoff_package.md               ★ (with explicit anti-conflation rules per retro Phase 3B)
│   ├── 08_post_build_protocol.md           ★
│   ├── 09_git_and_doctrail.md              ★
│   ├── 10_programme_layer.md               ★ (now seven responsibilities)
│   └── 11_programme_bootstrapping.md       ★★ NEW — the four-stage initiation process
│
├── prompts/
│   ├── module_build_coach/
│   │   ├── system.md                       ★ thin orchestrator
│   │   ├── onboarding.md                   ★ (strengthened per upgrade reqs)
│   │   ├── session_boundary.md             ★ (with pre-handoff gate checklist per FW-02)
│   │   ├── requirements_orchestration.md   ★ (corrected formal checks sequencing per FW-07 + upgrade reqs)
│   │   ├── post_build.md                   ★ (post-build bolt-on ticketing per FW-03/04)
│   │   ├── eod_batch.md                    ★
│   │   └── produce_handoff_package.md      ★★ NEW — dedicated module with anti-conflation rules
│   ├── requirements_coach/                 ★★ NEW directory
│   │   ├── system.md                       ★★ Adapted from v5 source (light: terminology + cross-refs)
│   │   └── README.md                       ★★ Instantiation notes
│   ├── coding_agent/
│   │   └── rules_template.md               ★ (six-area structure + UI/UX + post-build ticketing)
│   └── programme_coach/
│       ├── system.md                       ★ thin orchestrator
│       ├── onboarding.md                   ★
│       ├── programme_bootstrapping.md      ★★ NEW — four-stage orchestration
│       ├── programme_initiation.md         ★ Foundation Pack assembly (Stage 4)
│       ├── module_build_authorisation.md   ★
│       ├── escalation_review.md            ★
│       ├── programme_retrospective.md      ★
│       └── retrospective_intake.md         ★★ NEW
│
├── templates/
│   ├── working_brief.md                    ★ (with Preflight Status field consistency fix)
│   ├── scope_document.md                   ★
│   ├── module_dependency_graph.md          ★
│   ├── programme_adr.md                    ★
│   ├── requirements_brief.md               ★
│   ├── adr.md                              ★
│   ├── ticket.md                           ★
│   ├── rolling_plan.md                     ★
│   ├── requirements_map.md                 ★
│   ├── module_build_parking_lot.md         ★
│   ├── programme_parking_lot.md            ★ (with explicit format definition)
│   ├── playbook_backlog.md                 ★
│   ├── daily_state.md                      ★
│   ├── handoff_note.md                     ★
│   ├── bootstrap_conversation_capture.md   ★★ NEW — Stage 1
│   ├── thematic_analysis_paper.md          ★★ NEW — Stage 2
│   ├── hats_analysis.md                    ★★ NEW — Stage 3
│   ├── programme_foundation_pack.md        ★★ NEW — Stage 4 assembly
│   ├── preflight_report.md                 ★★ NEW
│   └── retrospective_intake_report.md      ★★ NEW
│
├── examples/
│   └── tasks_app_walkthrough/              (Revised for v2 — code/product-quality emphasis, Section 10)
│       └── ...
│
└── meta/
    ├── CHANGELOG.md
    ├── v6_requirements_traceability.md     ★ (now covers FW-01..FW-10 + upgrade reqs alongside 37 originals)
    ├── how_to_contribute.md
    ├── playbook_evolution_protocol.md      ★
    ├── three_repo_pattern.md               ★
    └── v6_requirements_specification.md    (preserved from source)
```

## 6. The three-repo pattern (unchanged from v1)

```
Generic Playbook (output of this refactor)
        ↓ fork once per Programme
Programme Working Repo (durable cross-module state for one Product)
        ↓ spawn one per Module Build
Module Build Repo (one module's code, specs, session logs)
```

## 7. Strategic forks — final (v2)

Forks A, B, C from v1 hold. New in v2:

**Fork F (Programme bootstrapping).** Bootstrapping is a first-class responsibility with its own playbook chapter, prompt module, and four templates. The Programme Coach cannot authorise any Module Build until the Programme Foundation Pack exists.

**Fork G (v5 Requirements Coach prompt).** The Requirements Coaching Agent prompt is the v5 generic-framework version (`12_requirements_coaching_master_prompt_v5.md`, 14 April 2026). The operator supplied this during planning and it has been **bundled inside the package** at `_INPUTS/requirements_coach_v5_source.md`. The `prompt-author` subagent adapts it in Phase 3: terminology updates per Glossary, cross-references into the refactored playbook, Issues file ↔ parking lot disambiguation, Traceability Matrix disambiguation. **Not** a deep generalisation pass — the v5 source is already substantially generic. If the file is missing at kickoff, the orchestrator halts in Phase 0.

**Fork H (Git push policy).** Original "deny all git push" is relaxed. `settings.json` allows `git push` to any branch *except* `main` / `master`. The orchestrator pushes the refactor branch as part of Phase 8 so there's a remote backup.

**Fork I (Halt nomenclature).** `PAGE_OPERATOR.md` renamed to `HALT_NOTICE.md` throughout. The Stop hook prints contents to terminal at session end.

## 8. Preservation list (v2)

Items 1–17 from v1, plus:

18. **The Programme bootstrapping four-stage process** as a structural first-class activity.
19. **The Requirements Coaching Agent prompt** (v5 generic-framework source, adapted in this refactor) as a reusable artefact.
20. **The retrospective intake protocol** as a defined Programme Coach capability.

## 9. Claude Code execution plan (v2)

| Phase | Subagent | Output | Verification hook |
|---|---|---|---|
| 0 | (orchestrator) | Preflight + check for v5 Requirements Coach prompt at `_INPUTS/` | Halt with `HALT_NOTICE.md` if missing |
| 1 | `architect` | Skeleton + Glossary + READMEs + overview | Structure check |
| 2 | `playbook-author` | The 12 `playbook/*.md` files | Cross-ref, terminology |
| 3 | `prompt-author` | All MB Coach + Programme Coach + Requirements Coach + Coding Agent prompts | Line counts, frontmatter, anti-conflation check |
| 4 | `template-author` | All 20 templates | Schema check |
| 5 | `example-author` | Worked example with code/product-quality elements | Eight-element evidence check |
| 6 | `traceability-mapper` | Traceability map: 37 MoSCoW reqs + 10 FW items + upgrade reqs | Orphan check |
| 7 | `verifier` | Final verification report | Manual review |
| 8 | (orchestrator) | Summary, cleanup, push refactor branch | — |

## 10. Worked example — revised eight elements (v2)

Per Tom's direction, shifted from interpersonal to code/product-quality emphasis. The setting (Sam the operator, Maria the founder, building a small task-management app's user-registration module) is unchanged. The shift is in what the example *demonstrates*.

The new eight elements:

1. **An ADR-citability gate failure and revision.** An ADR is drafted; fails the citability test (too vague to cite against a single function); is rewritten to specify function name, algorithm, and parameters; passes on revision. Both versions in the artefacts.

2. **A failed sufficiency assessment with corrective follow-up brief.** A returned requirements group fails because scenarios don't cover an error path; a sub-brief is issued; the second pass succeeds. Both briefs in artefacts.

3. **NFR sequencing before functional requirements.** The Module Build Coach proposes the NFR group as the *first* requirements group; operator and founder work through performance, security, and accessibility before any functional groups; the NFRs surface a Tier-1 architectural decision that becomes a programme ADR.

4. **Formal checks sequencing at requirements close.** All eight steps visible — Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set — per the authoritative `_INPUTS/requirements_quality_checks_v1.1.md` sequence. Specifically: Blind Spot identifies a missing behaviour; Gap Analysis sharpens an underspecified requirement; Completeness and Integrity fixes a cross-reference failure; Conflict either resolves a tension or visibly rules one out; Dependency Ordering produces an explicit map; Feasibility re-prioritises an infeasible Should Have; Testability rewrites a vague qualifier into a measurable criterion; Minimal Set removes a redundant scenario. The sequence and findings visible in the daily state document.

5. **The Three-Document Handoff Package staying decomposed, not conflated.** This is the explicit anti-pattern from the LLM Test Data Generator retro Phase 3B. The example shows the Module Build Coach producing three distinct files: `handoff_brief.md`, `coding_agent_rules.md`, `specs/` directory. Each file is visible separately. The pre-handoff Q&A with the Coding Agent (in "plan mode") occurs as a distinct step *before* the package is finalised.

6. **Pre-handoff Q&A with the Coding Agent surfacing a real issue.** The Coding Agent (in plan mode, before any implementation) reads the handoff package and asks a clarifying question that exposes an ambiguity in a Gherkin scenario. The ambiguity is resolved through a follow-up Requirements brief, *not* by the Module Build Coach silently editing the scenario.

7. **Post-build code review surfacing a concrete spec-compliance defect.** The Governor-type review finds that a Gherkin scenario is not actually covered by a passing test (test passes, but assertion doesn't match the scenario's "Then" clause). The Engineer-type review finds a security issue (e.g., a query built with string concatenation). Both findings committed to `issues.md` with explicit code references.

8. **Post-build bolt-on properly ticketed.** During UAT, Maria identifies a small improvement (e.g., the registration page should auto-focus the email field). Per the Coding Agent Rules, this is created as a new ticket *before* implementation, with the post-build bolt-on tag. Visible: the ticket file, the commit referencing it, the issues.md entry.

The verifier checks each explicitly against artefact files. Failure patterns (mention-without-demonstration, artificial-cramming, too-short) remain hard requirements.

## 11. Anti-cheating notes for the worked example

Elements 1, 2, 6, 7 above are explicitly about something going wrong and being caught/fixed by the methodology. If the example shows all eight elements but none of them involve correction of a real issue, the methodology hasn't been demonstrated.

The Governor and Engineer reviews must produce **concrete, code-specific findings** (with file paths and line references in the example's mock codebase), not generic process observations.

## 12. What the operator does

Workflow (revised in v2):

1. Read this plan and the runbook.
2. The v5 Requirements Coach prompt is **bundled in the package** at `_INPUTS/requirements_coach_v5_source.md` — no operator action needed before kickoff. Orchestrator halts in Phase 0 if it has been removed.
3. Clone source repo, create a worktree, drop the Claude Code package.
4. Run `claude --dangerously-skip-permissions` then `/refactor-playbook`.
5. Walk away. Estimated runtime: 2–4 hours.
6. Come back. Check `git log`, check for `HALT_NOTICE.md`, read `meta/verification_report.md`, read `REFACTOR_SUMMARY.md`. If green, the refactor branch is already pushed.

## 13. Provenance of v2 changes

| v2 change | Source |
|---|---|
| Programme bootstrapping (Section 3.1, new playbook chapter, prompt module, four templates) | Tom's clarification, Point 4 |
| Retrospective intake protocol (Section 3.7, new module, new template) | upgrade-reqs Should Have |
| Strengthened onboarding (explicit repo-naming, halt-on-access-failure) | upgrade-reqs Must Have |
| Pre-handoff gate checklist in session_boundary.md | LLM TDG retro FW-02 |
| Anti-conflation rules in produce_handoff_package.md | LLM TDG retro 3.1 / Phase 3B |
| Corrected formal checks sequencing | upgrade-reqs Must Have + LLM TDG retro FW-07 |
| Inclusion of 'minimal' in formal checks | upgrade-reqs Must Have |
| Post-build bolt-on ticketing | LLM TDG retro FW-03, FW-04 |
| Adapted (not generalised) Requirements Coach prompt (Fork G) | v5 source supplied by Tom in chat (14 April 2026 generic-framework version); upgrade-reqs Must Have |
| UI/UX prompt at requirements close | LLM TDG retro FW-06 |
| Preflight report template | upgrade-reqs Must Haves (re Preflight Status: Pending + preflight stub) |
| Programme parking lot format definition | upgrade-reqs Should Have |
| Working brief Preflight Status consistency fix | upgrade-reqs Must Have |
| Working Brief "Critical: Current Unit of Work" first section with contrast table (verbatim into `templates/working_brief.md`) | `_INPUTS/example_working_brief_canary.md` |
| Requirements Brief eight-section structure (verbatim into `templates/requirements_brief.md`) | `_INPUTS/example_requirements_brief_canary.md` |
| Handoff note four-section structure (verbatim into `templates/handoff_note.md`) | `_INPUTS/example_session_handoff_note_canary.md` |
| Coding Agent rules Hierarchy of Authority + five-element commit body + Ticket Decomposition protocol | `_INPUTS/example_coding_agent_rules_template.md` |
| **Eight-step formal-checks sequence (Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set) with sequencing rationale** — supersedes the earlier six-step formulation | `_INPUTS/requirements_quality_checks_v1.1.md` |
| Thematic analysis paper structure (Preface → numbered Themes with quoted material → closing actions table; interpretive synthesis traceable to inputs) | `_INPUTS/example_thematic_analysis_insight_membership.md` |
| Six Thinking Hats analysis structure (each hat as section; embedded responses to Black Hat concerns; Blue Hat with both reframings and next steps; closing offer to take further) | `_INPUTS/example_hats_analysis_local_loop_addons.md` |
| Canary retro CP-01: tests as named deliverables, Gherkin attachment, library specification, ordering | `_INPUTS/retro_canary_coaching_2026-03-17.md` CP-01 → `playbook/07_handoff_package.md` + `prompts/module_build_coach/produce_handoff_package.md` |
| Canary retro CP-02: scope constraint language (MUST NOT) + NFR tiering (Tier 1/Tier 2) | retro CP-02 → `playbook/07_handoff_package.md` + `prompts/module_build_coach/requirements_orchestration.md` |
| Canary retro CP-03: ADR citability gate + evidence-based integrity check | retro CP-03 → `prompts/module_build_coach/requirements_orchestration.md` |
| Canary retro CP-04: coding agent onboarding step (ask what audit trail it supports) | retro CP-04 → `prompts/module_build_coach/onboarding.md` |
| Canary retro CP-05: KPI framing (post-build issues as primary KPI; perfect build as direction) | retro CP-05 → `playbook/01_principles.md` + `playbook/08_post_build_protocol.md` |
| Canary retro CP-06: mandatory session charter gate | retro CP-06 → `prompts/module_build_coach/session_boundary.md` |
| Canary retro CP-07: context management + build model protocol | retro CP-07 → `prompts/module_build_coach/onboarding.md` + `prompts/module_build_coach/session_boundary.md` |
| Canary retro D-WMP-02: Programme parking lot escalation mechanism (verbatim language) | retro D-WMP-02 → `playbook/10_programme_layer.md` + `prompts/module_build_coach/session_boundary.md` |
| Canary retro D-GOV-01: RACI identification at session start | retro D-GOV-01 → `prompts/module_build_coach/onboarding.md` |
| Worked example shift to code/product quality | Tom's clarification, Point 3 |
| Git push policy relaxation | Tom's clarification, Point 1 |
| HALT_NOTICE rename | Tom's clarification, Point 2 |
| FW-08 (Module Build Coach Python decomposition) | LLM TDG retro FW-08 → **deferred to playbook_backlog.md** (Could Have) |
| FW-09 (Dedicated NFR Coach) | LLM TDG retro FW-09 → **deferred to playbook_backlog.md** (Could Have) |
| FW-10 (Replit-specific document) | LLM TDG retro FW-10 → **deferred to playbook_backlog.md** (Could Have) |
| D-WMP-01 (parallel working decision protocol) | Canary retro D-WMP-01 → **parked** (deliberately not refactor-scope) |

The traceability map will cover all four source documents (37 originals + 10 LLM TDG FW items + upgrade reqs items + 7 Canary CP items + 13 Canary decision items), with deferred items listed as `Deferred → playbook_backlog.md#PB-XXX` and parked items listed without a backlog reference.

## 14. What you'll receive next

Updated bundle replacing v1:

- All seven subagent definitions (updated for v2 scope)
- The slash command (revised for v5 prompt check in Phase 0)
- `settings.json` with relaxed git-push
- `REFACTOR_BRIEF.md` updated
- `QUALITY_CRITERIA.md` updated for revised worked-example elements + anti-conflation check
- `OPERATOR_RUNBOOK.md` updated for v5 prompt bundled-in-package, HALT rename, push policy
- This document

---

*v2 locked in for execution.*
