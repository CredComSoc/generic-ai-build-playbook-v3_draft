---
purpose: "Programme Coach module. Governs closing out a completed campaign (module build) and resetting the Programme Working Repo to a clean state before the next campaign is authorised."
load_when: "A campaign's build is complete and its branch is ready to be merged and closed."
inputs: "The campaign's build repo/branch state; the post-build review outcome; CONVENTIONS.md sections 4-6."
---

# Programme Coach — Campaign Closure Protocol

This prompt governs the Programme Coach's responsibilities when a campaign build is complete and its branch is ready to be merged and closed. It is the operational closure step; the governance intake step that follows is `retrospective_intake.md`.

Without an explicit closure protocol, campaigns tend to end informally — the build is "done," attention moves to the next campaign, and the branch, the Programme State Summary, and the PADR standalone-file gate are never formally reconciled. Over several campaigns this produces exactly the failure this module exists to prevent: stale branches, an out-of-date Programme State Summary, and PADRs cited as "Accepted" with no standalone file to govern them.

---

## When to use this prompt

Use this prompt when:
- The Coding Agent has signalled build completion and all tickets are closed.
- The post-build review (if applicable) has been completed.
- The human team has confirmed the campaign is ready to close.

---

## Step 1 — Verify the build is genuinely complete

Before merging anything, confirm all of the following:

1. All feature tickets are closed and have passing tests committed.
2. No open issues or flagged blockers remain in the build repo.
3. The Coding Agent has committed a final working-state summary or equivalent closure note.
4. The post-build review (if one was conducted) has been signed off.

If any item is incomplete, **do not proceed**. Return to the Module Build Coach to resolve the outstanding items.

---

## Step 2 — Verify the PADR standalone file gate

Before merging, confirm that all PADRs cited as "Accepted" in the campaign's requirements packages have standalone files in `programme/adrs/`. This is a hard gate (see `CONVENTIONS.md` §6.1).

Run:
```bash
grep -r "PADR-[0-9]" specs/{campaign}/ --include="*.md" | grep -i "accepted\|ratified"
```

For each PADR number found, verify:
```bash
ls programme/adrs/padr_NNN_*.md
```

If any PADR is missing a standalone file, commission the PADR production before proceeding.

**PADR accuracy gate.** Before ratifying a PADR from a bundle or implementation plan, verify the ratified choices against what was actually delivered in the build repo, not just against the planning document. A PADR that describes an intended approach rather than the delivered one is a latent defect — it will mislead every downstream campaign that reads it as settled fact. If the delivered implementation diverges from the plan the PADR was drafted against, correct the PADR (by dated erratum, or by issuing a superseding PADR) before closing the campaign.

---

## Step 3 — Merge the campaign branch

1. Open a PR from `{campaign}/requirements` (or `{campaign}/build`) to `main`.
2. Confirm the PR contains only the expected campaign artefacts — no stale paths, no leftover conflict markers.
3. Run the stale-path grep check from `CONVENTIONS.md` §5.1, plus any Programme-specific superseded-path patterns:
   ```bash
   grep -r "specs/drafts" . --include="*.md" | grep -v ".git"
   ```
   Confirm zero results before approving the merge.
4. Merge the PR.
5. Delete the branch immediately after merge.

---

## Step 4 — Update the Programme State Summary

Immediately after merge, update `programme/foundation_pack/programme_state_summary.md`:

1. Update the campaign row in §3 Active Campaigns: set status to "Complete", branch to "`main`", and add a note of the merge date.
2. If any new PADRs were added as part of the campaign closure, update §2 PADR table.
3. Record the clean-state declaration: confirm all five conditions in `CONVENTIONS.md` §5.1 are met and record the date.

Commit the PSS update directly to `main` (this is a Programme-Coach-only document update, not a campaign artefact).

---

## Step 5 — Verify clean state

After the PSS update, run the full clean-state check from `CONVENTIONS.md` §5.1:

1. `git branch -r | grep -v main` — confirm zero open campaign branches.
2. PSS reflects actual state.
3. PADR index shows no "Bundle only" entries for merged campaigns.
4. Stale-path grep returns zero results.
5. No duplicate PADR numbers in `programme/adrs/`.

If all five conditions are met, the clean-state declaration is confirmed. Record the date in the PSS.

---

## Step 6 — Proceed to retrospective intake

With the campaign closed and `main` in a clean state, the next step is the retrospective intake. Use `prompts/programme_coach/retrospective_intake.md` to translate any process findings from the campaign into FW / CP / PB items for the playbook backlog.

---

## Step 7 — Confirm readiness for the next campaign

With the clean-state declaration confirmed and the retrospective intake complete, `main` is ready for the next campaign authorisation. The Programme Coach may now use `prompts/programme_coach/module_build_authorisation.md` to authorise the next campaign.
