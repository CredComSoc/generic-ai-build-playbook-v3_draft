# Tasks App Worked Example — User Registration Module Build

This is the worked example for the AI Build Playbook. It documents one Module Build from end to end, with all artefacts.

## What this example is

A complete narrative of a single Module Build:

- **Product:** Tasks (a personal task tracker)
- **Programme:** Tasks v1 build-out (a six-month sequence of Module Builds)
- **Module Build:** MB-001 — User Registration and Account Management
- **Founder:** Maria (non-technical)
- **Programme operator:** Sam (technical, first time using the playbook)
- **Module Build Coach:** Claude session
- **Coding Agent:** Cursor Pro

## Reading order

1. **`narrative.md`** — the story of the Module Build, told from Sam's perspective, day by day. Read this first to understand the arc.
2. **`artefacts/working_brief.md`** — the master document that anchored the Module Build.
3. **`artefacts/scope_document.md`** — the MoSCoW classification.
4. **`artefacts/daily_state.md`** — the Day 2 end-of-day batch document, where the eight-step formal-checks sequence runs in full.
5. **`artefacts/specs/`** — the contract: Gherkin feature files and ADRs.
6. **`artefacts/handoff_brief.md`**, **`artefacts/coding_agent_rules.md`**, and **`artefacts/specs/`** together — the Three-Document Handoff Package.
7. **`artefacts/log/pre_handoff_qa.md`** — the pre-handoff Q&A that surfaced the email-sending ambiguity.
8. **`artefacts/post_build/`** — the Governor and Engineer code reviews.
9. **`artefacts/issues.md`** — the consolidated post-build issue list.
10. **`artefacts/tickets/TASKS-05.md`** — the post-build bolt-on ticket Maria's UAT request became.
11. **`SELF_ASSESSMENT.md`** — the verifier's checklist, mapping each of the eight required elements to specific files and line ranges.

## What to look for

The example deliberately demonstrates eight code/product-quality elements. Each is something going right or going wrong, caught and fixed by the methodology. Quick map:

1. **ADR-citability gate failure and revision** — `artefacts/specs/ADR-001_v1.md` (failed) and `artefacts/specs/ADR-001_v2.md` (passed). The first version was vague ("passwords are stored securely"); the revised version names the function, file, algorithm, and cost factor.
2. **Failed sufficiency assessment with corrective sub-brief** — `artefacts/requirements_brief_v1.md` (RB-001, sufficiency failed) and `artefacts/requirements_brief_v1b.md` (RB-001-b, sub-brief that closed the gap). The duplicate-email error path was missed first time.
3. **NFR sequencing before functional requirements** — `artefacts/requirements_brief_NFR.md` and `artefacts/specs/programme_ADR-001.md`. NFRs were first; the auth library decision surfaced as a Tier 1 architectural concern that escalated to the Programme Coach.
4. **Eight formal checks at requirements close** — `artefacts/daily_state.md` Section 4. All eight steps run. Each produces at least one finding.
5. **Three-Document Handoff Package staying decomposed** — `artefacts/handoff_brief.md`, `artefacts/coding_agent_rules.md`, and `artefacts/specs/` are three distinct filesystem objects. They are never combined.
6. **Pre-handoff Q&A surfacing a real issue** — `artefacts/log/pre_handoff_qa.md`. Cursor's plan-mode read found that no ADR specified email sending; the Module Build Coach issued a sub-brief rather than silently editing the Gherkin.
7. **Post-build code review with concrete defects** — `artefacts/post_build/governor_review.md` (under-asserting test) and `artefacts/post_build/engineer_review.md` (SQL injection in `findByEmail`). Both findings have file paths and line numbers in the mock codebase.
8. **Post-build bolt-on properly ticketed** — `artefacts/tickets/TASKS-05.md`. Maria's UAT request for an auto-focused email field was ticketed BEFORE implementation.

## What this example is NOT

- **Not** a tutorial on how to build a registration module. It is a tutorial on how to operate the playbook.
- **Not** a sanitised happy path. Things go wrong; the methodology catches and fixes them.
- **Not** the full Tasks application. It is one Module Build out of a planned six.
- **Not** a real codebase. The `artefacts/mock_codebase/` directory contains illustrative source files referenced by the post-build review findings. The full application is not implemented here.

## A note on the Programme bootstrapping

The Programme Foundation Pack — produced by the four-stage Programme bootstrapping process described in `playbook/11_programme_bootstrapping.md` — was completed before this Module Build began. The Foundation Pack lives in the Programme Working Repo (`maria-tasks/tasks-programme`). This example does not re-create the bootstrapping; it acknowledges it (see `narrative.md` Section 1) and references it where relevant. The bootstrapping is its own substantive process and is not the subject of this worked example.
