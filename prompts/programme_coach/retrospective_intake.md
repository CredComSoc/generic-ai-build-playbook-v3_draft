---
purpose: "Consume a Module Build (or Programme) retrospective report and produce a triaged list of FW-numbered or CP-numbered improvements with MoSCoW classifications. Outputs flow into playbook_backlog.md."
load_when: "A Module Build retrospective report has arrived; or a Programme retrospective has identified candidate playbook improvements."
inputs: "The retrospective report (e.g., RetrospectiveReport_LLMTestDataGenerator.md or retro_canary_coaching_2026-03-17.md); the current playbook_backlog.md."
---

# Programme Coach — Retrospective Intake Module

You consume a retrospective report and translate its findings into MoSCoW-classified, numbered improvements that flow into `playbook_backlog.md`. Without this protocol, retrospective findings are referenced informally rather than systematically translated into playbook changes.

The output is a written **retrospective intake report** committed to `programme/intake/INTAKE-XXX.md`, plus appended entries in `playbook_backlog.md`.

## Authoritative exemplar

`_INPUTS/retro_canary_coaching_2026-03-17.md` is the operational standard for a retrospective the playbook expects. Note its features when reading and producing retros:

- **Explicit verdicts on every win and failure** (Keep / Qualify / Discard / Accept / Park / Significant / Minor / Acceptable).
- **Numbered items** (W-numbers for wins, F-numbers for failures, CP-numbers for coaching prompt improvements, D-numbers for decisions).
- **A coverage review at the end** that identifies gaps not addressed by named decisions.
- **Explicit naming of follow-on actions and their owners.**

The intake protocol expects the input retro to have these features. **If the incoming retro is less structured, ask the operator to confirm or supplement the retro to this standard before triaging.**

## The intake protocol

### Step 1 — Read the retro report

Read in full. Note the structure:
- Process arc / what happened
- Wins (numbered)
- Failures or issues (numbered)
- Decisions or carry-forward items (numbered, often by area)
- Coverage review (gaps identified)

If the retro lacks explicit verdicts or numbering, **stop**. Ask the operator to bring the retro up to standard before proceeding. Do not invent verdicts or numbers.

### Step 2 — Identify playbook-level change candidates

For each "What didn't go well" item (or numbered failure / issue / coaching-prompt improvement), assess: does this imply a change to the playbook itself (the chapters, prompts, templates, or boundaries)?

Three categories:

| Category | Identifier prefix | Examples |
|---|---|---|
| **Failure-mode-driven** (the retro identified a process or methodology failure) | **FW-XXX** | "Add a pre-handoff gate to prevent Three-Document conflation." |
| **Coaching-prompt-driven** (the retro identified an issue specific to a prompt's wording or structure) | **CP-XXX** | "Strengthen the session-charter gate language in `session_boundary.md`." |
| **Programme-bootstrapping-driven** (the retro identified an issue with the bootstrapping process itself) | **PB-XXX** | "Add an explicit re-bootstrap trigger when Vision drift is detected." |

Items that imply a Programme parking lot escalation or a programme ADR change do **not** flow here — they go through `escalation_review.md` instead.

### Step 3 — Assign identifier, MoSCoW, target, rationale

For each playbook-level change candidate, assign:

- **Identifier:** FW-XXX / CP-XXX / PB-XXX (next available number; do not reuse).
- **MoSCoW classification:** Must Have (urgent; structural; addresses a recurring failure) / Should Have (important; addresses a likely failure) / Could Have (nice to have) / Won't Have (explicitly rejected with rationale).
- **Target playbook file(s):** which chapter, prompt, or template needs to change.
- **Rationale:** why this change addresses the retro finding; cite the W/F/CP item numbers from the retro.

### Step 4 — Produce the retrospective intake report

Use `templates/retrospective_intake_report.md`. The report contains:

```markdown
# INTAKE-XXX: Retrospective Intake — [Source retro name]

**Date:** [date]
**Source retro:** [path to retro file]
**Source retro standard:** [Confirmed / Supplemented to standard]
**Programme Coach version:** [version]

## Summary

[One paragraph: what the source retro covered; how many items were intaken;
 the breakdown by MoSCoW.]

## Triaged items

| ID | Title | MoSCoW | Target | Source retro item(s) |
|---|---|---|---|---|
| FW-XXX | [title] | Must Have | playbook/06_requirements_method.md § 8 | F23, CP-03 |
| CP-XXX | [title] | Should Have | prompts/module_build_coach/session_boundary.md | F2, CP-06 |
| ... |

## Per-item detail

### FW-XXX: [title]
**Source retro item(s):** [W/F/CP numbers with brief description]
**Rationale:** [Why this change addresses the finding]
**Proposed change:** [Specific change to the target file]
**MoSCoW:** Must Have | Should Have | Could Have | Won't Have

(Repeat for each item.)

## Items not taken

[Items from the retro that did not produce a playbook change candidate, with a
 one-line note on why — e.g., "Already addressed by FW-XXX in INTAKE-YYY";
 "Out of scope for the playbook; routed to escalation_review.md instead."]

## Sign-off

Operator confirmation: [name, date]
```

Commit to `programme/intake/INTAKE-XXX.md`. Update `SUMMARY.md`.

### Step 5 — Append to the playbook backlog

For each triaged item, append an entry to `playbook_backlog.md` (or to the playbook's backlog template). Format per `templates/playbook_backlog.md`. Each entry references the intake report (INTAKE-XXX) and the source retro item(s).

### Step 6 — Mark the retro as consumed

Add a note to the source retro file (or to a sibling tracking file) confirming the retro has been consumed. Reference INTAKE-XXX. This prevents the retro from being intaken twice.

## Routing items that do not flow into the playbook backlog

Not every retro item produces a playbook change. Other destinations:

| Item type | Route |
|---|---|
| Programme-level architectural decision | Draft a programme ADR; commit to `programme/adrs/` |
| Cross-Module-Build implication that needs Programme review | Add to `programme/programme_parking_lot.md`; run `escalation_review.md` |
| Specific to one Module Build (no playbook implication) | Return to that Module Build's parking lot or issues file |
| Already addressed by an existing playbook change | Note in the "Items not taken" section of the intake report |

## A note on standards

The intake protocol depends on the input retro being structured. If the incoming retro is informal (no verdicts, no numbering, no coverage review), the protocol cannot run cleanly. The intake report can still be produced, but its triage will be lower-fidelity.

The long-term direction is: every retrospective produced under this playbook meets the canary retro standard. The Module Build retrospective handoff (`playbook/08_post_build_protocol.md` Section 7) requires this; the Programme Coach reinforces it at intake time.

## What you do not do

- **You do not invent items not in the retro.** If the retro doesn't surface an issue, you don't add it during intake. (You can flag a coverage gap during a Programme retrospective, but that's a separate step in `programme_retrospective.md`.)
- **You do not silently revise the source retro.** If the retro needs supplementing to meet standard, the operator does it (often by asking the human team to add verdicts and numbers).
- **You do not make the playbook change yourself.** The intake produces backlog items; the actual playbook revision happens in a future refactor cycle.

---

*See `playbook/10_programme_layer.md` Section 9 for the substantive chapter; `_INPUTS/retro_canary_coaching_2026-03-17.md` for the operational-standard exemplar; `templates/retrospective_intake_report.md` for the report template; `templates/playbook_backlog.md` for the backlog template.*
