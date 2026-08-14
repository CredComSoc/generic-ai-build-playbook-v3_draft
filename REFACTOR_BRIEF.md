# Refactor Brief — AI Build Playbook (v2)

**You are Claude Code, executing an autonomous refactor of this repository.**

This brief is your north star. Read it in full before doing anything else. The detailed reference lives in `REFACTOR_PLAN.md` (v2, locked in) and `QUALITY_CRITERIA.md` at the repo root.

---

## What you are doing

Refactoring `ai-build-playbook` from "v6" into a cleaner, more usable structure based on:

1. **Addy Osmani's "How to write a good spec for AI agents"** principles: modular prompts not monolithic, PRD-style structure, three-tier boundaries, built-in self-checks, spec as living/executable artefact.
2. **The methodology embedded in the source repo**, which is *good* and must be preserved.
3. **A specific terminology refactor**: "Project Coach" → "Module Build Coach"; three-level hierarchy of **Product → Programme → Module Build**.
4. **v2 additions** (folded in from operator review): Programme bootstrapping as a first-class four-stage process; generalised Requirements Coach prompt; anti-conflation rules on the handoff package; corrected formal checks sequencing; pre-handoff gate strengthening.

The full plan is in `REFACTOR_PLAN.md`. Read it after this brief.

## Who this is for

The operator of this refactored playbook is a **programme operator** — a technically literate person running AI-assisted builds for non-technical founders in a done-with-you model. The operator is the primary reader of this repo. Founders consume the methodology through coached conversations.

## What "done" looks like

A repository structure at the path of this worktree where:

1. Every file in `REFACTOR_PLAN.md` Section 5 exists.
2. Every term resolves to `GLOSSARY.md`.
3. The Module Build Coach system prompt is ≤100 lines; each module ≤200 lines (≤250 for `requirements_orchestration.md`).
4. The Programme Coach has seven substantive responsibilities documented (bootstrapping, dependency graph, programme ADRs, escalation, retrospectives, initiation/Foundation Pack, retrospective intake).
5. The worked example demonstrates all eight required code/product-quality elements (`QUALITY_CRITERIA.md` Section 4).
6. The Three-Document Handoff Package is shown as *three distinct files*, never conflated (the explicit anti-pattern from `RetrospectiveReport_LLMTestDataGenerator.md` Phase 3B).
7. The Requirements Coach prompt is present, adapted from the v5 source the operator provided in `_INPUTS/requirements_coach_v5_source.md` (light terminology + cross-ref work; the v5 source is already substantially generic).
8. All MoSCoW requirements (37 originals + FW-01..FW-10 from the retro + upgrade-reqs items) map to refactored documents.
9. A `verifier` subagent has run and produced a green report at `meta/verification_report.md`.

## Operating principles

1. **Use subagents aggressively.** Each phase has a dedicated subagent in `.claude/agents/`. Delegate. Each has isolated context.
2. **Read source documents on demand.** Old files remain on disk as read-only references until Phase 8 cleanup.
3. **Commit at every phase boundary.** Rollback granularity.
4. **Halt if blocked.** Write `HALT_NOTICE.md` at repo root with the issue. The Stop hook will print it to the operator's terminal at session end.
5. **Worked example anti-cheating checks are mandatory.** Eight elements, each evidence-checked.
6. **Be honest about uncertainty.** Document ambiguities; don't silently resolve them (this is Failure Mode 3 from the source repo).
7. **Preserve the failure-mode catalogue verbatim** (terminology updates only).

## Critical Phase 0 check

Before Phase 1, verify that **`_INPUTS/`** contains all nine expected files:

1. `requirements_coach_v5_source.md` — the v5 Requirements Coaching Agent master prompt
2. `example_working_brief_canary.md` — exemplar Working Brief from a real project (Canary / Test Data Generator)
3. `example_requirements_brief_canary.md` — exemplar Requirements Brief (RB-001 invoice generation behaviours)
4. `example_coding_agent_rules_template.md` — exemplar Coding Agent rules template (more developed than the source repo version)
5. `example_session_handoff_note_canary.md` — exemplar session handoff note
6. `retro_canary_coaching_2026-03-17.md` — Canary coaching retrospective (the earlier project retro; complements the LLM Test Data Generator retro)
7. `requirements_quality_checks_v1.1.md` — **the authoritative specification of the eight-step formal-checks sequence** (Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set). This supersedes the six-step sequence in earlier versions of `REFACTOR_PLAN.md`.
8. `example_hats_analysis_local_loop_addons.md` — exemplar Six Thinking Hats analysis (Local Loop add-on services strategy)
9. `example_thematic_analysis_insight_membership.md` — exemplar thematic analysis paper (Insight Membership team meetings, 27–28 April 2026)

These exemplars are ground truth for the structure and content of refactored templates and prompts. The `prompt-author`, `template-author`, `playbook-author`, and `example-author` subagents read them as authoritative reference material. If any file is missing, halt with `HALT_NOTICE.md` explaining which file and why it matters.

## The phase sequence

| Phase | Subagent | What | Commit subject |
|---|---|---|---|
| 0 | (you) | Read briefs/plan/criteria. Verify worktree. Verify `_INPUTS/requirements_coach_v5_source.md` exists. | `chore: refactor preflight complete` |
| 1 | `architect` | Skeleton + README + QUICKSTART + GLOSSARY + 00_overview | `feat: refactor skeleton` |
| 2 | `playbook-author` | The 12 playbook/*.md files (including 11_programme_bootstrapping.md) | `feat: playbook content` |
| 3 | `prompt-author` | All prompts: MB Coach, Programme Coach, Requirements Coach (adapted from v5 source), Coding Agent | `feat: prompts modularised` |
| 4 | `template-author` | All 20 templates with schemas | `feat: templates with schemas` |
| 5 | `example-author` | Worked example (code/product-quality emphasis) + anti-cheating verification | `feat: worked example` |
| 6 | `traceability-mapper` | meta/v6_requirements_traceability.md (covering originals + FW-01..10 + upgrade reqs) | `feat: traceability mapping` |
| 7 | `verifier` | Final verification; meta/verification_report.md | `chore: verification report` |
| 8 | (you) | REFACTOR_SUMMARY.md; source-file cleanup; push refactor branch to remote | `chore: refactor complete` |

## What to do right now

1. Read `REFACTOR_PLAN.md` in full.
2. Read `QUALITY_CRITERIA.md` in full.
3. Run `ls` and confirm source structure is intact.
4. Confirm all nine files in `_INPUTS/` exist (see "Critical Phase 0 check" above). If any are missing, write `HALT_NOTICE.md` and stop.
5. Confirm `.claude/agents/` contains all seven subagent definitions.
6. If all in order, begin Phase 1 by delegating to `architect`.

---

*This brief is your orientation. Don't modify it during the refactor. If you find a problem with the brief itself, halt.*
