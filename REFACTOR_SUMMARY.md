# Refactor Summary — AI Build Playbook v2

**Date:** 2026-05-14
**Branch:** refactor/autonomous
**Executed by:** Claude Code (claude-sonnet-4-6), orchestrating seven subagents
**Verdict:** READY FOR OPERATOR REVIEW (see `meta/verification_report.md`)

---

## What was done

The AI Build Playbook was refactored from its v6 source structure into a clean, modular v2 layout. The methodology is unchanged; the terminology, structure, and scope are all updated per `REFACTOR_PLAN.md` (Final v2, 13 May 2026).

Key changes in v2: "Project Coach" → "Module Build Coach" throughout; three-level hierarchy (Product → Programme → Module Build) made explicit; Programme bootstrapping added as a first-class four-stage process with its own playbook chapter, prompt module, and four templates; Requirements Coach adapted from a supplied v5 generic source; anti-conflation rules for the Three-Document Handoff Package formalised (per LLM Test Data Generator retro Phase 3B); eight-step formal-checks sequence (from `_INPUTS/requirements_quality_checks_v1.1.md`) replaces the earlier six-step formulation; worked example shifted to code/product-quality emphasis.

---

## New top-level structure

```
ai-build-playbook/
├── README.md
├── QUICKSTART.md
├── GLOSSARY.md                          (47 canonical terms)
├── REFACTOR_SUMMARY.md                  (this file)
│
├── playbook/                            (12 chapters)
│   ├── 00_overview.md
│   ├── 01_principles.md
│   ├── 02_warm_cold_rhythm.md
│   ├── 03_failure_modes.md              (preserved verbatim with terminology updates)
│   ├── 04_boundaries.md
│   ├── 05_vsm_reference.md
│   ├── 06_requirements_method.md        (eight-step formal-checks sequence)
│   ├── 07_handoff_package.md            (anti-conflation rules)
│   ├── 08_post_build_protocol.md
│   ├── 09_git_and_doctrail.md
│   ├── 10_programme_layer.md            (seven responsibilities)
│   └── 11_programme_bootstrapping.md    (NEW — four-stage initiation process)
│
├── prompts/
│   ├── module_build_coach/              (7 files: system + 6 modules)
│   ├── requirements_coach/             (2 files: system adapted from v5 + README)
│   ├── coding_agent/                    (rules_template.md)
│   └── programme_coach/                 (8 files: system + 7 modules)
│
├── templates/                           (20 schema-fronted templates)
│
├── examples/
│   └── tasks_app_walkthrough/           (44 files — full worked example)
│
└── meta/
    ├── CHANGELOG.md
    ├── v6_requirements_traceability.md  (81 requirements mapped, 0 orphans)
    ├── verification_report.md           (READY FOR OPERATOR REVIEW)
    ├── how_to_contribute.md
    ├── playbook_evolution_protocol.md
    └── three_repo_pattern.md
```

---

## File counts

| Category | Count |
|---|---|
| Files created (playbook, prompts, templates, examples) | 95 |
| Top-level files created/updated (README, QUICKSTART, GLOSSARY, REFACTOR_SUMMARY) | 4 |
| Meta files produced | 6 |
| Source files deleted (framework/) | 22 |
| Source files deleted (programme-coach/) | 4 |
| Source meta files deleted | 5 |
| Source files preserved (meta/v6_requirements_specification.md) | 1 |
| **Total source files absorbed/deleted** | **31** |

---

## Verification result

See `meta/verification_report.md` for the full report.

**All seven sections passed:**
- Section 1 (Structural): all planned paths exist
- Section 2 (Terminology): zero forbidden-term matches in refactored content
- Section 3 (Prompt modularisation): all line budgets met; Requirements Coach zero-residue
- Section 4 (Worked example): all 8 elements demonstrated with concrete artefacts, 41 files
- Section 5 (Traceability): 81 requirements mapped, zero orphans
- Section 6 (Cross-references): all path references resolve
- Section 7 (Templates): all 20 templates have all 7 required sections

---

## Suggested next operator actions

1. **Review the verification report** at `meta/verification_report.md`. The verifier is independent but was also produced by this run — a human read is warranted.
2. **Read `examples/tasks_app_walkthrough/narrative.md`** as the primary quality check for the worked example. Does it feel real, not fabricated?
3. **Check `GLOSSARY.md`** for any terms your specific programme uses that need to be added.
4. **Fork this repo** to create your first Programme Working Repo. See `QUICKSTART.md` and `meta/three_repo_pattern.md`.
5. **Review `templates/playbook_backlog.md`** for the three deferred items (FW-08, FW-09, FW-10) — consider whether any are now in scope for your use.
6. **Adapt `prompts/requirements_coach/system.md`** for your specific coding environment if needed — the v5 source is already generic; the README at `prompts/requirements_coach/README.md` explains instantiation.
