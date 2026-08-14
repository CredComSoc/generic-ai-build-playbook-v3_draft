# Handoff Note — Session 1: Open Questions Resolution

**Date:** 13 April 2026
**Session:** Session 1 — Requirements Elicitation: Open Questions
**T-shirt size:** S (20–30 min)
**Status:** Complete

---

## What Was Decided

1. **`issuance_status` enumerated values confirmed:** Two valid values — `draft` and `authorised`. These are the only permitted values for this field. All other values are invalid.

2. **`voided_status` enumerated values confirmed:** Two valid values — `not_voided` and `voided`. These are the only permitted values for this field.

3. **Transactional connectivity threshold confirmed:** At least **40%** of `debtor_name` values in any generated dataset must correspond to a `creditor_name` value present elsewhere in the same dataset. This is a testable constraint and must be verified by the Vitest suite.

---

## What Was Parked

- **Additional possible values for `issuance_status`:** The possibility of extending the `issuance_status` enumeration beyond `draft` / `authorised` (e.g., to include a disputed or rejected state) has been parked. The current two-value set is sufficient for this phase. This item should be revisited if the downstream Local Loop platform requires richer issuance state tracking.

---

## Implications Surfaced

- The three decisions above unblock all requirements writing. No further open questions remain in the domain glossary or scope document that would prevent briefs from being issued.
- The 40% connectivity threshold is a **minimum floor**, not a target distribution. The requirements brief must make this explicit so the Vitest test is written as a lower-bound check, not an exact-match check.
- The parking of additional `issuance_status` values is a candidate for the programme-level parking lot if the Local Loop platform's data model requires richer issuance state tracking in a future phase.

---

## Next Session

Session 2 as originally proposed: **Requirements Brief — Invoice Generation Behaviours.** Produce a requirements brief covering core invoice generation (field definitions, monetary constraints, entity name generation, uniqueness rules, and the connectivity requirement). Issue to the Requirements Coaching Agent.
