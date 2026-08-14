---
purpose: "Template for a Module Build Coach to request a Programme Coach assessment of a complete requirements package before human sign-off and handoff package production. Demonstrates the inline [REPO - branch] source-tagging convention for prompts that cite files across more than one repository or branch."
load_when: "A campaign's requirements phase has closed all groups and needs a Programme-level coherence check before sign-off."
inputs: "The campaign's complete requirements package; the programme parking lot; the campaign's module/requirements-group parking lot."
---

# Programme Coach Assessment Prompt — [Campaign] Requirements Package

**Issued by:** Module Build Coach
**Date:** [YYYY-MM-DD]
**Checklist step:** [reference this Programme's module_build_checklist.md step, if one is in use — e.g. "5.4 — Programme Coach assessment gate"]
**Branch:** `[WORKING - {campaign}/requirements]`

---

## Context

The [Campaign] campaign has completed all requirements groups and the requirements-close steps in `playbook/06_requirements_method.md`. The Module Build Coach is now requesting a Programme Coach assessment of the complete requirements package before the human team sign-off gate and before the handoff package is produced.

---

## What you are being asked to do

Please read the complete [Campaign] requirements package (file list below) and produce a written assessment covering the following four questions:

### 1. Programme coherence

Does the [Campaign] requirements package cohere with the Programme-level scope, the Working Brief, and the adjacent campaign artefacts as you understand them? Are there any cross-campaign boundary conflicts, scope overlaps, or missing handoffs that the Module Build Coach has not already identified?

### 2. Parking lot completeness

Reviewing the programme parking lot (`[WORKING - MAIN] programme/programme_parking_lot.md`) and the campaign parking lot (`[WORKING - {campaign}/requirements] specs/{campaign}/module_parking_lot.md`): are there any items that should have been parked but were not, or any items that appear to be misrouted?

### 3. Downstream readiness

Are there any decisions made in the [Campaign] requirements that will constrain later campaigns in ways that should be explicitly flagged now?

### 4. Sign-off recommendation

Based on your assessment, do you recommend that the human team proceed to sign-off and handoff package production, or are there items that should be resolved first?

---

## Files to read

All files are on `[WORKING - {campaign}/requirements]` branch unless noted.

### Core specification artefacts
- `specs/{campaign}/features/*.feature`
- `specs/{campaign}/adrs/*.md`
- `specs/{campaign}/data_dictionary.md`

### Requirements-close artefacts
- `specs/{campaign}/traceability_matrix.md`
- `specs/{campaign}/cross_group_integrity_report.md`
- `specs/{campaign}/requirements_map.md`

### Parking lots
- `specs/{campaign}/module_parking_lot.md`
- `programme/programme_parking_lot.md` (`[WORKING - MAIN]` branch)

### Programme context (read as needed)
- `specs/{campaign}/orientation_synthesis.md` (if produced)
- `programme/foundation_pack/working_brief.md` (`[WORKING - MAIN]` branch)

---

## Output format

Please produce a written assessment structured under the four headings above. For each finding, state:
- **(a)** the finding
- **(b)** the artefact(s) it relates to
- **(c)** your recommended action: **resolve before sign-off** / **park for later** / **no action required**

Conclude with your sign-off recommendation.
