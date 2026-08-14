# Quality Criteria — AI Build Playbook Refactor (v2)

This document is the **conformance specification** for the refactored repository. The `verifier` subagent uses it as its checklist. Every criterion is testable and must pass.

If ambiguous or untestable, write `HALT_NOTICE.md`.

---

## 1. Structural criteria

The refactored repository must contain exactly the file tree in `REFACTOR_PLAN.md` Section 5 (v2). To verify:

1. Every planned path exists.
2. Once Phase 8 completes, no source-repo file remains at its original path (except `meta/v6_requirements_specification.md`, preserved for traceability reference).
3. Top-level files `README.md`, `QUICKSTART.md`, `GLOSSARY.md`, `REFACTOR_SUMMARY.md` plus `meta/CHANGELOG.md` are present.

**Allowed deviations:** none. Missing planned file = fail. Unplanned file (other than `.claude/` and `_INPUTS/`) = fail.

## 2. Terminology criteria

Every document must use Glossary-canonical vocabulary.

| Forbidden | Required |
|---|---|
| "Project Coach" | "Module Build Coach" |
| "the project" (operational) | "the Module Build" |
| "build project" | "Module Build" |
| "the framework" (whole system) | "the playbook" / "the system" |
| "build week" | "build sprint" / "Module Build sprint" |

**Allowed exceptions:** quoted Gherkin / ADR / commit text in `examples/`, source-quoted material in `meta/CHANGELOG.md`. "Project" allowed in non-operational sense (e.g., "this is a generic project framework" — but rewrite anyway if possible). "Framework" allowed for named frameworks (VSM, BDD, test framework).

**Verification method:** grep across new tree, judge each match.

## 3. Prompt modularisation criteria

`prompts/module_build_coach/system.md`:
1. ≤ 100 lines (excluding YAML frontmatter and comments).
2. References each module by name with explicit "load when X" trigger.
3. Always-consult refs: `playbook/03_failure_modes.md`, `playbook/04_boundaries.md`, `GLOSSARY.md`.
4. Does not duplicate module content.

Each module in `prompts/module_build_coach/*.md`:
1. ≤ 200 lines (`requirements_orchestration.md` ≤ 250).
2. YAML frontmatter with `purpose`, `load_when`, `inputs`.
3. Self-contained.

`prompts/programme_coach/*.md`: same rules. `system.md` ≤ 100 lines.

`prompts/requirements_coach/system.md`: adapted from the v5 source at `_INPUTS/requirements_coach_v5_source.md`. The v5 source is substantially generic; adaptation is terminology updates per Glossary plus cross-references into refactored playbook docs. Must contain zero matches (case-insensitive) for: `Project Coach`, `project scope`, `project-specific`, `canary`, `local-loop`. Must preserve the two-mode operation (`[MODE: INTEGRITY-FIRST]`, `[MODE: COACHING-FIRST]`), the Integrity Mandate, the commit discipline including `/specs/drafts/` → promotion paths, and the BDD rules — all verbatim with only terminology updates. Verifier greps for these forbidden terms and fails on any match.

## 4. Worked example anti-cheating criteria (v2 — revised)

The worked example at `examples/tasks_app_walkthrough/` must explicitly demonstrate each of the following **code/product-quality elements**. For each, the verifier identifies the file and line range where it appears.

1. **An ADR-citability gate failure and revision.** A drafted ADR (vague version) fails the citability test; is rewritten with function name, algorithm, parameters; passes on revision. Both versions visible.

2. **A failed sufficiency assessment with corrective follow-up brief.** A requirements group fails because scenarios miss an error path; a sub-brief addresses the missing case; second pass succeeds. Both briefs in artefacts.

3. **NFR sequencing before functional requirements.** The Module Build Coach proposes the NFR group as the *first* requirements group. NFRs surface a Tier-1 architectural decision that becomes a programme ADR.

4. **Formal checks sequencing at requirements close.** All eight steps visible (Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set) with concrete findings, in the daily state document. **Per `_INPUTS/requirements_quality_checks_v1.1.md` (v1.1, the authoritative eight-step source).** Specifically: a missing behaviour is identified by Blind Spot check; a gap in an existing requirement is identified by Gap Analysis; the Completeness and Integrity check identifies an artefact cross-reference failure that gets fixed; the Conflict check finds (or rules out) a tension between requirements; the Dependency Ordering check produces an explicit dependency map; the Feasibility check identifies a potentially infeasible Should Have that gets re-prioritised; the Testability check rewrites a vague qualifier into a measurable criterion; the Minimal Set check removes a redundant scenario. Not every step needs to produce a finding (some can be visibly "no issues identified"), but every step must be visibly run.

5. **The Three-Document Handoff Package staying decomposed, not conflated.** This directly addresses the Phase 3B failure documented in `RetrospectiveReport_LLMTestDataGenerator.md`. The example must contain three distinct files: `handoff_brief.md`, `coding_agent_rules.md`, and a `specs/` directory containing the feature file and ADRs. If any of these three is missing or has been merged into another, FAIL. The pre-handoff Q&A with the Coding Agent occurs as a distinct step before the package is finalised.

6. **Pre-handoff Q&A with the Coding Agent surfacing a real issue.** The Coding Agent in "plan mode", before any implementation, reads the handoff package and asks a clarifying question that exposes an ambiguity in a Gherkin scenario. The ambiguity is resolved through a follow-up Requirements brief, *not* by the Module Build Coach silently editing the scenario.

7. **Post-build code review surfacing concrete spec-compliance defects.** The Governor-type review finds a Gherkin scenario not actually covered by its claimed passing test (test passes but assertion doesn't match the "Then" clause). The Engineer-type review finds a concrete code-level security or quality issue (e.g., query built with string concatenation, hardcoded secret). Both findings committed to `issues.md` with file paths and line refs in the mock codebase.

8. **Post-build bolt-on properly ticketed.** A UAT-surfaced improvement is created as a new ticket *before* implementation, with the post-build bolt-on tag (per `prompts/coding_agent/rules_template.md`). Visible: the ticket file, the commit referencing it, the `issues.md` entry.

**Failure patterns (any triggers fail):**

- Pattern 1: element mentioned but not demonstrated.
- Pattern 2: all eight elements in a single artificial sequence.
- Pattern 3: too short — artefacts directory has fewer than 20 files.
- Pattern 4 (v2): the conflation anti-pattern slips back in. The verifier explicitly checks that `handoff_brief.md`, `coding_agent_rules.md`, and `specs/` are three separate filesystem objects.

If suspect the example reads as fabricated despite technical satisfaction, write `HALT_NOTICE.md` rather than passing.

**Re-run protocol:** if phase fails, `example-author` receives the report with specific missing elements. Max two re-runs, then `HALT_NOTICE.md`.

## 5. Traceability criteria

`meta/v6_requirements_traceability.md` must list:

1. All 37 MoSCoW requirements from the source `meta/v6_requirements_specification.md` (M-01..M-15, S-01..S-13, C-01..C-07, W-01..W-04 — verify exact count against source).
2. All 10 FW-numbered improvements from `RetrospectiveReport_LLMTestDataGenerator.md` (FW-01..FW-10).
3. The Must Haves and Should Haves from `programme_coach_upgrade_requirements.md` (provenance-tagged).

For each: at least one refactored document satisfies it, OR it is explicitly deferred to `playbook_backlog.md` with a PB-XXX reference.

Reverse map: for each refactored document, which requirements it satisfies.

Orphans (requirements with no mapping and no deferral) = fail.

## 6. Cross-reference criteria

Every `[text](path)` link must resolve to an actual file.
Every "see [X]" reference must resolve.
Every Glossary term used must be findable in `GLOSSARY.md`.

## 7. Schema criteria for templates

Each template must have:
1. H1 title.
2. "Purpose" paragraph.
3. "When to update" / "When to create" section.
4. Schema section with fenced code block (YAML).
5. Template body section.
6. Example section (concrete, not placeholder-filled).
7. "Notes for maintaining agent" section.

The four new bootstrap templates (`bootstrap_conversation_capture.md`, `thematic_analysis_paper.md`, `hats_analysis.md`, `programme_foundation_pack.md`) and the two new operational templates (`preflight_report.md`, `retrospective_intake_report.md`) all follow the same structural rules.

## 8. The `verifier` subagent's output

`meta/verification_report.md` containing:

1. Pass/fail summary for Sections 1–7.
2. Per-failure detail with file, line, what failed.
3. For Section 4, evidence table mapping each of the 8 elements to file + line.
4. For Section 5, orphan list (empty if all pass) and reverse map.
5. Final verdict: **READY FOR OPERATOR REVIEW** or **FAILED — HALT NOTICE**.

If FAILED: report identifies which phase to re-run and why.

---

## Allowed judgement calls

The verifier may:
1. Make cosmetic structural choices.
2. Rename a section within a document if clearer.
3. Flag a module at 215 lines (slightly over the 200-line target) as a flag, not a fail, if the structure is otherwise sound.

## Halt triggers

Write `HALT_NOTICE.md` and stop if:
1. Criterion ambiguous in a way affecting pass/fail.
2. Same phase failed twice; re-running unlikely to help.
3. Source-document contradiction the plan doesn't cover.
4. Worked example reads as fabricated despite technical satisfaction.
5. The v5 Requirements Coach source at `_INPUTS/requirements_coach_v5_source.md` is missing or appears to be an incompatible version.

---

*This document is the verifier's checklist. Doesn't change during the refactor. If you find an error, halt.*
