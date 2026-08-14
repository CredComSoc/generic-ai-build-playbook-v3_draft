# Retrospective Intake Report

## Purpose

The Retrospective Intake Report is the output of the retrospective intake protocol. The Programme Coach reads an incoming retrospective report (from a Module Build or Programme retrospective) and translates its findings into MoSCoW-classified, numbered improvements that flow into the playbook backlog. Without this protocol, retrospective findings are referenced informally rather than systematically translated into playbook changes. The intake report is the traceability link between a specific retrospective finding and a specific playbook change. It is committed to `programme/intake/INTAKE-XXX.md` and is the basis for appending entries to `playbook_backlog.md`.

## When to create / When to update

**Create:** Once per retrospective consumed. File at `programme/intake/INTAKE-XXX.md` where XXX is the next sequential intake number.

**Update:** Not updated after sign-off. If the retrospective produces additional items discovered after the initial intake, produce a supplementary intake report (INTAKE-XXX-supplement) and reference the original.

## Schema

```yaml
intake_id: string                # e.g. "INTAKE-001"
source_retrospective: string     # path to the retro report being consumed
intake_date: ISO-8601
prepared_by: string              # Programme Coach
source_retro_standard: Confirmed | Supplemented to standard  # does the retro have explicit verdicts, numbering, coverage review?

summary: string                  # one paragraph: what the retro covered; how many items intaken; MoSCoW breakdown

items_triaged:
  - id: string                   # FW-XXX | CP-XXX | PB-XXX
    title: string
    category: failure-mode-driven | coaching-prompt-driven | programme-bootstrapping-driven
    moscow: M | S | C | W
    source_retro_items: [string] # e.g. ["F-03", "CP-06"]
    target_playbook_files: [string]
    rationale: string            # why this addresses the retro finding
    proposed_change: string      # specific change to the target file
    added_to_backlog: yes | no
    backlog_id: string | null    # PB-XXX entry in playbook_backlog.md

items_not_taken:
  - description: string          # what the item was
    reason: string               # why it was not taken as a playbook change candidate

items_rejected:
  - fw_id: string                # optional: FW/CP/PB ID if one was provisionally assigned
    description: string
    reason: string               # why rejected with rationale

retro_signed_off_as_consumed: yes | no
consumed_note: string | null     # note added to the source retro file confirming consumption
```

## Template body

```markdown
# INTAKE-{{XXX}}: Retrospective Intake — {{Source Retro Name}}

**Date:** {{date}}
**Source retro:** `{{path/to/retro-report.md}}`
**Source retro standard:** {{Confirmed | Supplemented to standard — explain if supplemented}}
**Prepared by:** Programme Coach

---

## Summary

{{One paragraph: what the source retrospective covered; how many items were intaken; the breakdown by MoSCoW (e.g., "3 Must Have, 2 Should Have, 1 Could Have, 1 rejected"). Note if the retrospective was supplemented to meet standard and what the supplement involved.}}

---

## Triaged Items

| ID | Title | MoSCoW | Category | Target | Source Retro Items |
|---|---|---|---|---|---|
| {{FW-XXX}} | {{Title}} | {{Must Have}} | {{failure-mode-driven}} | `{{path/to/file.md}}` | {{F-XX, CP-XX}} |
| {{CP-XXX}} | {{Title}} | {{Should Have}} | {{coaching-prompt-driven}} | `{{path/to/prompt.md}}` | {{F-XX}} |

---

## Per-Item Detail

### {{FW-XXX}}: {{Title}}

**Source retro item(s):** {{W-XX / F-XX / CP-XX — brief description of the retro finding}}
**Category:** {{failure-mode-driven | coaching-prompt-driven | programme-bootstrapping-driven}}
**MoSCoW:** {{Must Have | Should Have | Could Have | Won't Have}}
**Target files:** `{{path/to/file.md}}`
**Rationale:** {{Why this change addresses the retro finding. Reference the retro item numbers.}}
**Proposed change:** {{Specific change to the target file — specific enough that a future refactor cycle knows exactly what to do.}}
**Added to backlog:** {{Yes (PB-XXX) | No — explain why}}

---

{{Repeat for each triaged item.}}

---

## Items Not Taken

{{Items from the retro that did not produce a playbook change candidate, with a one-line note on why — e.g., "F-02: Already addressed by FW-007 in INTAKE-001"; "CP-04: Specific to this Module Build's tool configuration, not a playbook issue"; "D-01: Routed to programme parking lot PPL-003 instead."}}

| Retro Item | Reason Not Taken |
|---|---|
| {{F-XX: description}} | {{Reason}} |

---

## Items Rejected

{{Items that were considered for playbook change but explicitly rejected, with rationale.}}

| Item | Reason |
|---|---|
| {{Description}} | {{Rationale for rejection}} |

---

## Sign-Off

**Retro signed off as consumed:** {{Yes | No — pending operator confirmation}}
**Operator confirmation:** {{Name, date | Pending}}
**Consumed note added to source retro:** {{Yes — see `{{path/to/retro.md}}` line N | No — pending}}
```

## Example

```markdown
# INTAKE-001: Retrospective Intake — LLM Test Data Generator Retrospective

**Date:** 2026-05-03
**Source retro:** `_INPUTS/RetrospectiveReport_LLMTestDataGenerator.md`
**Source retro standard:** Confirmed — the retro contains explicit verdicts (Keep / Qualify / Discard), numbered items (W-, F-, CP-, D-), and a coverage review.
**Prepared by:** Programme Coach

---

## Summary

The LLM Test Data Generator retrospective (April 2026) covered a single Module Build (Test Data Generation) conducted over one day using Replit as the Coding Agent. Seven items were intaken as playbook change candidates: 3 Must Have (structural failures requiring immediate playbook fixes), 2 Should Have (important prompt improvements), 1 Could Have (a nice-to-have template addition), and 1 rejected (operational concern outside playbook scope). Two items from the retro were not taken because they were already addressed by existing framework improvements or were Module-Build-specific with no generalisation potential.

---

## Triaged Items

| ID | Title | MoSCoW | Category | Target | Source Retro Items |
|---|---|---|---|---|---|
| FW-011 | Add pre-handoff gate to prevent Three-Document conflation | Must Have | failure-mode-driven | `playbook/07_handoff_package.md`, `prompts/module_build_coach/produce_handoff_package.md` | F-05, CP-03 |
| FW-012 | Strengthen anti-loop check cadence — daily, not weekly | Must Have | failure-mode-driven | `playbook/02_warm_cold_rhythm.md`, `prompts/module_build_coach/end_of_day_batch.md` | F-02 |
| FW-013 | Add formal checks to requirements close gate | Must Have | failure-mode-driven | `playbook/06_requirements_method.md`, `prompts/module_build_coach/requirements_orchestration.md` | F-03, F-04 |
| CP-005 | Add CP-01 (test files as named deliverables) to handoff brief authoring discipline | Should Have | coaching-prompt-driven | `prompts/module_build_coach/produce_handoff_package.md` | F-07, CP-01 |
| CP-006 | Add NFR sequencing gate: NFRs must be the first requirements group | Should Have | coaching-prompt-driven | `prompts/module_build_coach/requirements_orchestration.md` | CP-02 |
| PB-003 | Produce `preflight_report.md` template with Preflight Status consistency note | Could Have | coaching-prompt-driven | `templates/preflight_report.md` | D-03 |

---

## Per-Item Detail

### FW-011: Add pre-handoff gate to prevent Three-Document conflation

**Source retro item(s):** F-05 ("The Module Build Coach combined the handoff brief, coding agent rules, and specs into a single document"); CP-03 ("Add a structural mechanism to prevent conflation of the three handoff package components")
**Category:** failure-mode-driven
**MoSCoW:** Must Have
**Target files:** `playbook/07_handoff_package.md`, `prompts/module_build_coach/produce_handoff_package.md`
**Rationale:** The conflation failure was the single most significant process failure in the LLM TDG Module Build. The Coding Agent received a single combined document instead of three distinct files, which collapsed the Hierarchy of Authority. This is a Must Have because the failure is likely to recur in any Module Build where the pre-handoff Q&A produces a unified response from the Coding Agent.
**Proposed change:** Add a four-item pre-handoff gate checklist to `playbook/07_handoff_package.md`. In `produce_handoff_package.md`, make the anti-conflation rule the single most important rule in the module, with explicit "three distinct Write actions" instruction and a named pattern-4 verifier check.
**Added to backlog:** Yes (PB-XXX — to be assigned on backlog append)

---

### FW-012: Strengthen anti-loop check cadence — daily, not weekly

**Source retro item(s):** F-02 ("The planning-to-building ratio was not checked until the Module Build was over; by then it was too late to correct")
**Category:** failure-mode-driven
**MoSCoW:** Must Have
**Target files:** `playbook/02_warm_cold_rhythm.md`, `prompts/module_build_coach/end_of_day_batch.md`
**Rationale:** The anti-loop check existed in the source methodology but was applied inconsistently. A daily check as part of the end-of-day batch would have surfaced the imbalanced ratio on Day 2 rather than in the retrospective. This is a Must Have because planning-to-building ratio imbalance is a known failure mode across Module Builds, not specific to this one.
**Proposed change:** Add the anti-loop check as Step 3 of the end-of-day batch (not optional); update `playbook/02_warm_cold_rhythm.md` to state the check is daily and that a flagged ratio requires human team review before the next session begins.
**Added to backlog:** Yes (PB-XXX — to be assigned on backlog append)

---

### CP-005: Add CP-01 (test files as named deliverables) to handoff brief authoring discipline

**Source retro item(s):** F-07 ("The Coding Agent produced no test files in the first build session because tests were mentioned at the end of the handoff brief and not named explicitly"); CP-01 ("Name expected test files in the opening section of the handoff brief")
**Category:** coaching-prompt-driven
**MoSCoW:** Should Have
**Target files:** `prompts/module_build_coach/produce_handoff_package.md`
**Rationale:** Placing test requirements at the end of a prompt is a known deprioritisation pattern. Naming test files explicitly (e.g., `src/__tests__/ingestion.test.ts`) treats them as first-class deliverables. This is a Should Have rather than Must Have because some Module Builds may not require named test files in the brief if the Coding Agent is characterised as reliable on test scaffolding.
**Proposed change:** Add CP-01 as a named authoring discipline step in `produce_handoff_package.md` Step 4. Require: test file names stated explicitly in the opening section; testing libraries specified before feature descriptions; TDD framing considered for business-critical modules.
**Added to backlog:** Yes (PB-XXX — to be assigned on backlog append)

---

## Items Not Taken

| Retro Item | Reason Not Taken |
|---|---|
| W-03: The team praised the warm-cold rhythm structure | Win — no playbook change implied; already documented |
| D-01: Use a dedicated Linear workspace for each Module Build | Module-Build-specific operational decision; not a playbook methodology issue; routed to programme parking lot PPL-005 |

---

## Items Rejected

| Item | Reason |
|---|---|
| F-09: Add automated daily dependency scanning as a Module Build requirement | Dependency monitoring is an operational concern, not a Module Build Coach responsibility. Adding it to Module Build requirements would over-constrain Module Builds with no external dependencies. The programme operator owns dependency monitoring. |

---

## Sign-Off

**Retro signed off as consumed:** Yes
**Operator confirmation:** Sam, 2026-05-03
**Consumed note added to source retro:** Yes — note added to `_INPUTS/RetrospectiveReport_LLMTestDataGenerator.md` header: "Consumed by INTAKE-001, 2026-05-03."
```

## Notes for the maintaining agent

1. **The Programme Coach expects the input retro to follow the operational standard exemplified by `_INPUTS/retro_canary_coaching_2026-03-17.md` — explicit verdicts on every win and failure, numbered items (W-/F-/CP-/D-), a coverage review at the end.** If the incoming retro lacks this structure, ask the operator to confirm or supplement before triaging. Do not invent verdicts or classifications the original retro did not contain.

2. **Do not invent items not in the retro.** If the retro does not surface an issue, it does not produce a playbook change candidate in this intake. You may flag a coverage gap during a Programme retrospective (a separate step), but not here.

3. **Do not make the playbook change yourself.** The intake produces backlog items. The actual playbook revision happens in a future refactor cycle. Your job is to triage, classify, and record — not to implement.

4. **ID numbering is global and permanent.** FW-XXX numbers continue from wherever the playbook backlog's `next_fw_id` field stands. Check before assigning. Do not reuse numbers.

5. **Mark the source retro as consumed.** After sign-off, add a note to the source retro file confirming consumption (INTAKE-XXX, date). This prevents the same retro from being intaken twice. If you cannot edit the source retro (e.g., it is in a read-only location), record the note in the `consumed_note` field of this report.
