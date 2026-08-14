---
purpose: "Template for a Module Build Coach to request a Programme Coach integration review before UAT begins. Companion to programme_coach_assessment_prompt.md — this one runs after the build, that one runs before it."
load_when: "A campaign build has passed post-build code review and needs a Programme-level integration check before UAT."
inputs: "The campaign's build artefacts; the Programme State Summary; the programme parking lot; the campaign's gate contract, if one exists."
---

# Programme Coach Integration Review Prompt — [Campaign] Build

**Issued by:** Module Build Coach
**Date:** [YYYY-MM-DD]
**Checklist step:** [reference this Programme's module_build_checklist.md step, if one is in use — e.g. "10.1 — Programme Coach integration review gate"]
**Branch:** `[WORKING - {campaign}/requirements]` and `[BUILD REPO - {campaign}/build]`

---

## Context

The [Campaign] campaign has completed post-build code review (see `playbook/08_post_build_protocol.md`). The Module Build Coach is now requesting a Programme Coach integration review before UAT can begin.

---

## What you are being asked to do

Please read the [Campaign] build artefacts and the associated Programme context, and produce a written integration review verdict addressing the five criteria below.

### (a) Programme ADR compliance

Are all programme ADRs relevant to this campaign implemented as specified?

### (b) Success criteria

Do the build outputs meet the campaign success criteria stated in the Working Brief and Handoff Brief?

### (c) Gate contracts and downstream artefacts

Are any gate contracts or downstream dependency artefacts required by subsequent campaigns present and correct?

### (d) Programme State Summary

Has the Programme State Summary (`[WORKING - MAIN] programme/foundation_pack/programme_state_summary.md`) been updated to reflect build completion?

### (e) Programme parking lot

Have all programme parking lot items deferred to this campaign's build phase been resolved or explicitly carried forward?

---

## Files to read

### Build artefacts
- `[BUILD REPO - {campaign}/build]` [list key build outputs to review, e.g., migration files, core domain logic, specific tests]

### Programme context
- `[WORKING - MAIN] programme/foundation_pack/working_brief.md`
- `[WORKING - MAIN] programme/foundation_pack/programme_state_summary.md`
- `[WORKING - MAIN] programme/programme_parking_lot.md`
- `[WORKING - {campaign}/requirements] specs/{campaign}/handoff_brief.md`
- `[WORKING - {campaign}/requirements] specs/{campaign}/gate_contract.md` (if applicable)

---

## Output format

Please produce a written assessment structured under the five headings above. Conclude with a clear verdict: **CLEARED for UAT** or **BLOCKED** with a list of required fixes.
