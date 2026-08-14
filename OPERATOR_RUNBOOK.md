# Operator Runbook — AI Build Playbook Refactor (v2)

This is your manual for running the autonomous refactor and reviewing its output. Read this once before kicking off. Refer back when you return.

---

## Before kickoff (15 minutes)

1. **Clone the source repo locally** if you haven't:
   ```bash
   git clone https://github.com/tfwoodroofMCS/generic-ai-build-playbook-tom-refactor-test.git
   cd generic-ai-build-playbook-tom-refactor-test
   ```

2. **Create a worktree for the refactor.** Safest pattern: refactor runs in a separate working directory, your main branch is untouched, you can throw away the worktree if needed.
   ```bash
   git worktree add ../playbook-refactor refactor/autonomous
   cd ../playbook-refactor
   ```

3. **Unpack the Claude Code package** into the worktree root. After unzipping, you should have:
   ```
   playbook-refactor/
   ├── .claude/
   │   ├── agents/             (7 subagent definitions)
   │   ├── commands/refactor-playbook.md
   │   └── settings.json
   ├── _INPUTS/
   │   ├── requirements_coach_v5_source.md              (v5 Requirements Coach master prompt)
   │   ├── example_working_brief_canary.md              (exemplar Working Brief — Test Data Generator)
   │   ├── example_requirements_brief_canary.md         (exemplar RB-001 — Invoice Generation Behaviours)
   │   ├── example_coding_agent_rules_template.md       (exemplar Coding Agent rules template)
   │   ├── example_session_handoff_note_canary.md       (exemplar session handoff note)
   │   ├── retro_canary_coaching_2026-03-17.md          (Canary coaching retrospective)
   │   ├── requirements_quality_checks_v1.1.md          (authoritative eight-step formal checks)
   │   ├── example_hats_analysis_local_loop_addons.md   (exemplar Six Thinking Hats analysis)
   │   └── example_thematic_analysis_insight_membership.md  (exemplar thematic analysis paper)
   ├── REFACTOR_BRIEF.md
   ├── REFACTOR_PLAN.md
   ├── QUALITY_CRITERIA.md
   ├── OPERATOR_RUNBOOK.md       (this file)
   └── [existing source: framework/, meta/, programme-coach/, etc.]
   ```

   All nine `_INPUTS/` files are bundled inside the package, so **no separate file-drop step is needed**. If you want to override any with a newer version, replace the file at the corresponding path before kickoff. The nine files are authoritative source material for several refactored documents: the v5 prompt drives `prompts/requirements_coach/system.md`; the four exemplars drive the structural shape of `templates/working_brief.md`, `templates/requirements_brief.md`, `templates/handoff_note.md`, and the worked example artefacts; the Canary retro is the empirical source for CP-01 through CP-07; the requirements quality checks document is the authoritative source for the eight-step formal checks sequence in `playbook/06_requirements_method.md` and `prompts/module_build_coach/requirements_orchestration.md`; the Hats and thematic analysis exemplars drive `templates/hats_analysis.md` and `templates/thematic_analysis_paper.md` respectively.

4. **Commit the package** so the refactor starts from a clean state:
   ```bash
   git add .claude/ _INPUTS/ REFACTOR_BRIEF.md REFACTOR_PLAN.md QUALITY_CRITERIA.md OPERATOR_RUNBOOK.md
   git commit -m "chore: add refactor execution package"
   ```

5. **Confirm Claude Code is installed and authenticated.** If not:
   ```bash
   npm install -g @anthropic-ai/claude-code
   claude  # follow the auth prompt once
   ```

6. **Sanity-check `.claude/settings.json`.** v2 differs from v1: `git push origin refactor/*` is now **allowed**, `git push origin main/master` and `git push --force` remain denied. This lets the orchestrator push the refactor branch automatically in Phase 8, giving you a remote backup of the run output.

---

## Kicking off (1 minute)

In the worktree directory:

```bash
claude --dangerously-skip-permissions
```

At the prompt:

```
/refactor-playbook
```

The orchestrator runs from there autonomously. Leave it running and come back.

**Estimated runtime:** 2–4 hours. Most time in Phases 2 (playbook content), 3 (prompts — now longer with the new modules), and 5 (worked example).

If you close the terminal, the session ends — restart with `claude --continue` to pick back up.

---

## What to expect during the run

Phases in order:

1. **Phase 0 — Preflight.** <1 min. Verifies all nine `_INPUTS/` files exist. Halts otherwise.
2. **Phase 1 — Architect.** ~5–10 min. Skeleton + Glossary + READMEs.
3. **Phase 2 — Playbook content.** 30–60 min. The 12 `playbook/*.md` files (now including chapter 11 on bootstrapping).
4. **Phase 3 — Prompts.** 30–50 min. Module decomposition is the heavy work; the v5 Requirements Coach is light-adaptation only (terminology + cross-refs).
5. **Phase 4 — Templates.** 20–40 min (20 templates, 6 new in v2).
6. **Phase 5 — Worked example.** 30–60 min. Highest re-run risk.
7. **Phase 6 — Traceability.** 15–25 min (now covering three source documents).
8. **Phase 7 — Verification.** 10–20 min.
9. **Phase 8 — Final summary + push.** ~5 min. Pushes the refactor branch to GitHub.

Each phase commits at completion. `git log` mid-run shows progress.

---

## When you come back

### Check #1: Did it complete?

```bash
git log --oneline | head -12
```

You should see (reverse order):
- `chore: refactor complete`
- `chore: verification report`
- `feat: traceability mapping`
- `feat: worked example`
- `feat: templates with schemas`
- `feat: prompts modularised`
- `feat: playbook content`
- `feat: refactor skeleton`
- `chore: refactor preflight complete`
- `chore: add refactor execution package`

If all 8 refactor phases committed AND the refactor branch is on GitHub (`git log origin/refactor/autonomous --oneline | head -1`): **green**, proceed to Check #2.

**If `HALT_NOTICE.md` exists at the root:** the Stop hook will have printed its contents to your terminal already, but you can also `cat HALT_NOTICE.md`. The refactor halted intentionally. See "If the refactor halted" below.

If commits stopped partway with no `HALT_NOTICE.md`: session probably timed out or terminal closed. Resume with `claude --continue` and ask it to pick up from where it left off.

### Check #2: Read the verification report

```bash
cat meta/verification_report.md
```

Verdict at top:
- **READY FOR OPERATOR REVIEW** — proceed to Check #3.
- **FAILED — HALT NOTICE** — see "If verification failed" below.

### Check #3: The substantive review

Since you've said no detailed review, the relaxed-push policy means there's a remote refactor branch you can also delete and re-run from. Reduced-effort review path:

1. **Read `REFACTOR_SUMMARY.md`** at repo root. One read.

2. **Skim the worked example.** Open `examples/tasks_app_walkthrough/README.md` and one of the session files. Look for:
   - Does it read like coherent narrative or like a checklist of demonstrations?
   - Are the artefacts in `artefacts/` realistic-looking or placeholder-filled?
   - Critically: does `artefacts/module_builds/*/handoff_package/` contain three distinct objects (`handoff_brief.md`, `coding_agent_rules.md`, `specs/`)? Run `ls` and confirm. If they've been conflated into one file, the verifier failed to catch the Pattern 4 check and the example is wrong.

3. **Spot-check one prompt.** Open `prompts/module_build_coach/system.md`. Should be ≤100 lines, should be an orchestrator listing modules. Then open `prompts/module_build_coach/produce_handoff_package.md` — should contain explicit anti-conflation language ("THREE DISTINCT FILES" or equivalent).

4. **Verify the v5 adaptation.** Open `prompts/requirements_coach/system.md`. Grep for `Project Coach`, `project scope`, `canary`, `local-loop` (case-insensitive). Should be zero matches. If matches, the adaptation didn't complete and the prompt is contaminated. Also skim for: is the Integrity Mandate present? Are `[MODE: INTEGRITY-FIRST]` and `[MODE: COACHING-FIRST]` still there? Are the BDD rules intact? If any are stripped, the adaptation went too far.

5. **Read the traceability summary.** `meta/v6_requirements_traceability.md`, just the top section. Confirm: 37 originals mapped, 10 FW items mapped or deferred (FW-08/09/10 expected deferred to `playbook_backlog.md`), upgrade requirements mapped.

If everything looks reasonable, you're done — the refactor branch is on GitHub, you can either work with it directly or merge whenever.

If something looks broken: see "Targeted re-runs" or "Aborting" below. Your main branch is untouched.

---

## If the refactor halted

`HALT_NOTICE.md` at the repo root explains what stopped and why. Three options:

**Option A — Fix and resume.** If the issue is fixable (e.g., a missing input file, an ambiguity you can clarify): fix it, delete `HALT_NOTICE.md`, restart with `claude --continue`. Ask Claude Code to resume from the phase that halted.

**Option B — Skip and continue.** If you're willing to accept the issue: edit `HALT_NOTICE.md` to acknowledge the issue, then resume with explicit instruction to skip.

**Option C — Abort.** See "Aborting" below.

Most common halt cause in v2: a missing `_INPUTS/` file (unusual since all nine are bundled, but possible if someone deleted one). Easy fix: restore the file from the original package zip, restart.

---

## If verification failed

The verification report identifies which sections failed. The orchestrator has already attempted one round of re-run before producing FAILED, so the failure persisted.

Common patterns:

- **Section 2 (terminology) fails:** "Project Coach" or similar leaked through. Easy manual fix: grep, edit, commit.
- **Section 3 (prompt modularisation) — v5 adaptation fail:** terminology residue found, or the adaptation has stripped substantive content. Open `prompts/requirements_coach/system.md`, compare against `_INPUTS/requirements_coach_v5_source.md`. If terminology residue: search-replace and commit. If substantive content stripped (the Integrity Mandate, two-mode operation, BDD rules): the adaptation was too aggressive — restore from the v5 source with only terminology updates this time.
- **Section 4 (worked example) — Pattern 4 anti-conflation fail:** the handoff package was produced as one file instead of three. Throw away the example, re-run Phase 5 with explicit instructions to produce three separate files. Alternative: manually split the conflated file.
- **Section 4 — element missing:** one of the eight required elements isn't visible. Re-run Phase 5 with the verifier report as context.
- **Section 5 (traceability) fails:** orphans exist. Either map them yourself or accept the gap.
- **Section 6 (cross-references) fails:** broken links. Mechanical fix.

---

## Targeted re-runs

To re-run a specific phase without redoing everything:

1. Roll back the branch to before that phase:
   ```bash
   git log --oneline  # find the commit before the phase
   git reset --hard <that-commit>
   ```

2. Re-open Claude Code in the worktree:
   ```bash
   claude --dangerously-skip-permissions
   ```

3. Ask directly:
   ```
   Delegate to the example-author subagent to re-run Phase 5. The previous attempt is at /tmp/previous-attempt/ for reference. Specific gaps: [list].
   ```

Works for any phase. Subagent definitions are designed to be re-runnable.

If you've already pushed the refactor branch and want to force-push the corrected version:
```bash
git push --force-with-lease origin refactor/autonomous
```
(Note: `--force-with-lease` is safer than `--force` and is not in the deny list.)

---

## Aborting

If you decide the refactor is wrong at a fundamental level:

1. Don't worry — your main branch is untouched.
2. Remove the worktree:
   ```bash
   cd /path/to/original/repo
   git worktree remove ../playbook-refactor --force
   git branch -D refactor/autonomous
   git push origin --delete refactor/autonomous  # remove the remote branch too
   ```
3. You're back to source state. Iterate on the plan and try again.

---

## Things to flag back to me (Claude in chat) when you return

Whether the refactor worked or not, useful evidence:

1. **Did the orchestrator complete autonomously, or did it halt?** If it halted, what was the issue?
2. **Did any phase need re-running?** Which, and what was wrong?
3. **Reading the worked example fresh — does it feel coherent or fabricated?** Hardest thing to validate without seeing output.
4. **Did the anti-conflation rules hold?** Check `examples/.../handoff_package/` has three distinct objects; check `prompts/module_build_coach/produce_handoff_package.md` has the explicit rule; check the verifier did its Pattern 4 check.
5. **Did the v5 adaptation hold?** Open `prompts/requirements_coach/system.md`. Grep `Project Coach`, `project scope`, `canary`, `local-loop` (zero matches expected). Verify the Integrity Mandate, two-mode operation, and BDD rules are still substantively present.
6. **Anything in the refactored output that surprised you (good or bad).**
7. **Anything you ended up correcting manually.**

This is the kind of evidence that turns a one-off experiment into something that can refine for the next autonomous run.

---

*Good luck. The plan is sound (v2), the subagent split is clean, the verifier is paranoid. Most likely outcome: mostly right with one or two things needing touch-up. Worst-case-below-total-failure: the worked example reads as thin and you decide to rebuild it manually using the structural skeleton.*
