# Summary

## Getting Started
* [What This Playbook Is](README.md)
* [Quickstart](QUICKSTART.md)
* [Operator Runbook](OPERATOR_RUNBOOK.md)
* [Glossary](GLOSSARY.md)
* [Repository and Campaign Conventions](CONVENTIONS.md)

## The Playbook
* [Overview](playbook/00_overview.md)
* [Conventions — Normative Language and Conformance](playbook/CONVENTIONS.md)
* [Principles](playbook/01_principles.md)
* [The Warm-Cold Rhythm](playbook/02_warm_cold_rhythm.md)
* [Failure Modes](playbook/03_failure_modes.md)
* [Boundaries](playbook/04_boundaries.md)
* [VSM Reference](playbook/05_vsm_reference.md)
* [Requirements Method](playbook/06_requirements_method.md)
* [The Handoff Package](playbook/07_handoff_package.md)
* [Post-Build Protocol](playbook/08_post_build_protocol.md)
* [Git and the Document Trail](playbook/09_git_and_doctrail.md)
* [The Programme Layer](playbook/10_programme_layer.md)
* [Programme Bootstrapping](playbook/11_programme_bootstrapping.md)

## Prompts
* **Module Build Coach**
  * [System Prompt](prompts/module_build_coach/system.md)
  * [Onboarding](prompts/module_build_coach/onboarding.md)
  * [Session Boundary](prompts/module_build_coach/session_boundary.md)
  * [Requirements Orchestration](prompts/module_build_coach/requirements_orchestration.md)
  * [Produce Handoff Package](prompts/module_build_coach/produce_handoff_package.md)
  * [Post-Build](prompts/module_build_coach/post_build.md)
  * [End-of-Day Batch](prompts/module_build_coach/eod_batch.md)
* **Programme Coach**
  * [System Prompt](prompts/programme_coach/system.md)
  * [Onboarding](prompts/programme_coach/onboarding.md)
  * [Programme Initiation](prompts/programme_coach/programme_initiation.md)
  * [Programme Bootstrapping](prompts/programme_coach/programme_bootstrapping.md)
  * [Module Build Authorisation](prompts/programme_coach/module_build_authorisation.md)
  * [Campaign Closure](prompts/programme_coach/campaign_closure.md)
  * [Escalation Review](prompts/programme_coach/escalation_review.md)
  * [Programme Retrospective](prompts/programme_coach/programme_retrospective.md)
  * [Retrospective Intake](prompts/programme_coach/retrospective_intake.md)
* **Requirements Coaching Agent**
  * [About the Requirements Coach](prompts/requirements_coach/README.md)
  * [System Prompt](prompts/requirements_coach/system.md)
* **Coding Agent**
  * [Rules Template](prompts/coding_agent/rules_template.md)

## Templates
* [Coach Instantiation Prompt](templates/coach_instantiation_prompt.md)
* [Working Brief](templates/working_brief.md)
* [Scope Document](templates/scope_document.md)
* [Rolling Plan](templates/rolling_plan.md)
* [Daily State](templates/daily_state.md)
* [Handoff Note](templates/handoff_note.md)
* [Requirements Brief](templates/requirements_brief.md)
* [Requirements Map](templates/requirements_map.md)
* [ADR](templates/adr.md)
* [Ticket](templates/ticket.md)
* [Preflight Report](templates/preflight_report.md)
* [Module Build Parking Lot](templates/module_build_parking_lot.md)
* [Module Dependency Graph](templates/module_dependency_graph.md)
* **Programme-level**
  * [Programme Foundation Pack](templates/programme_foundation_pack.md)
  * [Programme ADR](templates/programme_adr.md)
  * [Programme Parking Lot](templates/programme_parking_lot.md)
  * [Bootstrap Conversation Capture](templates/bootstrap_conversation_capture.md)
  * [Thematic Analysis Paper](templates/thematic_analysis_paper.md)
  * [Hats Analysis](templates/hats_analysis.md)
  * [Retrospective Intake Report](templates/retrospective_intake_report.md)
  * [Playbook Backlog](templates/playbook_backlog.md)
  * [Campaign Initiation Brief](templates/campaign_initiation_brief_template.md)
  * [Programme Coach Assessment Prompt](templates/programme_coach_assessment_prompt.md)
  * [Programme Coach Integration Review Prompt](templates/programme_coach_integration_review_prompt.md)

## Worked Example — Tasks App Walkthrough
* [Overview](examples/tasks_app_walkthrough/README.md)
* [Narrative](examples/tasks_app_walkthrough/narrative.md)
* [Self-Assessment](examples/tasks_app_walkthrough/SELF_ASSESSMENT.md)
* Artefacts: see the `examples/tasks_app_walkthrough/artefacts/` directory for the full set of worked artefacts (briefs, specs, ADRs, post-build reviews, mock codebase).

## Meta
* [Changelog](meta/CHANGELOG.md)
* [How to Contribute](meta/how_to_contribute.md)
* [Playbook Evolution Protocol](meta/playbook_evolution_protocol.md)
* [Three-Repo Pattern](meta/three_repo_pattern.md)
* [v6 Requirements Specification](meta/v6_requirements_specification.md)
* [v6 Requirements Traceability](meta/v6_requirements_traceability.md)
* [Verification Report](meta/verification_report.md)
* **Spike Round (process record)**
  * [Changes](meta/spike_round/CHANGES.md)
  * [Classification Sweep Log](meta/spike_round/SWEEP_LOG.md)

## Refactor Provenance
* [Refactor Brief](REFACTOR_BRIEF.md)
* [Refactor Plan](REFACTOR_PLAN.md)
* [Refactor Summary](REFACTOR_SUMMARY.md)
* [Quality Criteria](QUALITY_CRITERIA.md)

## Source Inputs
* The `_INPUTS/` directory holds the authoritative source material the refactor was grounded in: the canary coaching retrospective, exemplar working/requirements/handoff artefacts, the v5 Requirements Coach source, the requirements-quality-checks specification, and the thematic and hats analyses. See `_INPUTS/` for the full set.
