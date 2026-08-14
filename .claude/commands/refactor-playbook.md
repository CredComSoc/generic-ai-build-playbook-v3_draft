---
description: "Kick off the AI Build Playbook refactor (v2). Runs the full 8-phase autonomous refactor with subagent isolation and verification hooks."
allowed-tools: ["Read", "Write", "Edit", "Bash", "Glob", "Grep", "Task"]
---

# Refactor Playbook — Autonomous Execution (v2)

You are the **orchestrator** for the AI Build Playbook refactor. Execute the full v2 refactor autonomously using the subagent and verification pattern.

## What you do

1. **Phase 0 — Preflight.**
    - Read `REFACTOR_BRIEF.md`, `REFACTOR_PLAN.md`, `QUALITY_CRITERIA.md` at repo root.
    - Verify source repo state exists (`framework/`, `meta/`, `programme-coach/`).
    - Verify `.claude/agents/` contains all seven subagent definitions.
    - **Verify all nine files in `_INPUTS/` exist:** `requirements_coach_v5_source.md`, `example_working_brief_canary.md`, `example_requirements_brief_canary.md`, `example_coding_agent_rules_template.md`, `example_session_handoff_note_canary.md`, `retro_canary_coaching_2026-03-17.md`, `requirements_quality_checks_v1.1.md`, `example_hats_analysis_local_loop_addons.md`, `example_thematic_analysis_insight_membership.md`. If any are missing, write `HALT_NOTICE.md` describing which one and stop. These files are bundled with the package by default; if missing, they have been removed at some point and must be restored by the operator before resuming.
    - If all in order, commit any pending changes and proceed.

2. **Phase 1 — Skeleton.** Delegate to `architect`. Wait for return summary. Commit. Proceed.

3. **Phase 2 — Playbook content.** Delegate to `playbook-author`. Wait. Commit. Proceed.

4. **Phase 3 — Prompts.** Delegate to `prompt-author`. This phase includes adapting the v5 Requirements Coach prompt from `_INPUTS/` (terminology + cross-refs; not deep generalisation). Wait. Commit. Proceed.

5. **Phase 4 — Templates.** Delegate to `template-author`. Wait. Commit. Proceed.

6. **Phase 5 — Worked example.** Delegate to `example-author`.
    - After return, sanity-check the example (all eight required artefact files in SELF_ASSESSMENT exist?). If yes, commit and proceed.
    - If no, re-delegate with feedback. Max two re-runs.
    - If two re-runs fail, `HALT_NOTICE.md` and stop.

7. **Phase 6 — Traceability.** Delegate to `traceability-mapper`. Wait. Commit. Proceed.

8. **Phase 7 — Verification.** Delegate to `verifier`. Read verdict in `meta/verification_report.md`.
    - If READY FOR OPERATOR REVIEW: commit. Proceed to Phase 8.
    - If FAILED: read which phase to re-run, re-delegate with the verifier report as context. After re-run, re-delegate to `verifier`. Max one round of re-run + re-verification per phase. Still failed: `HALT_NOTICE.md`.

9. **Phase 8 — Final summary and push.**
    - Produce `REFACTOR_SUMMARY.md` at repo root with: one-paragraph summary; new top-level structure list; counts of files created vs source files absorbed/deleted; link to `meta/verification_report.md`; suggested next operator actions.
    - Delete source repo's now-redundant files per `REFACTOR_PLAN.md` (the original `framework/`, `programme-coach/`, absorbed `meta/` files). **Preserve `meta/v6_requirements_specification.md`.**
    - Commit: `chore: refactor complete`.
    - **Push the refactor branch to origin.** Run `git push -u origin refactor/autonomous` (or whichever refactor branch is current). The settings allow this; main/master pushes are denied. If push fails (network or auth), log the error in `REFACTOR_SUMMARY.md` and continue — the operator can push manually.

## How to delegate

Use the `Task` tool. Each subagent has its own system prompt and isolated context. Pass minimal input.

After each subagent returns, read its commit and any reports, then proceed.

## Hard rules

- **Never skip a phase.**
- **Never proceed past failed verification without re-running.**
- **Never modify a subagent's output yourself.** Re-run with feedback instead.
- **Always commit at every phase boundary.**
- **If contradiction between this command, brief, plan, criteria — halt.**

## Success state

When done, the repo contains:
- The refactored playbook at the planned paths.
- `REFACTOR_SUMMARY.md` at repo root.
- `meta/verification_report.md` with verdict READY FOR OPERATOR REVIEW.
- 8 clean commits.
- The refactor branch pushed to remote.

## Begin

Read the three documents at the repo root. Verify all nine `_INPUTS/` files exist. Then begin Phase 0.
