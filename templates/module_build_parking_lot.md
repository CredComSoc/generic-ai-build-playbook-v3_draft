# Module Build Parking Lot

## Purpose

The Module Build Parking Lot is the Module Build Coach's cross-session state file for items that arose during the Module Build but are out of scope for the current session, deferred for later within this Module Build, or flagged for escalation to the programme parking lot. It is distinct from the Issues file (the Requirements Coaching Agent's within-session working file) and from the programme parking lot (cross-Module-Build scope). Items in the parking lot carry a MoSCoW attribute so they can be prioritised at the next review point. The parking lot prevents good ideas and important concerns from being lost while ensuring they do not derail the current session's focus.

## When to create / When to update

**Create:** At Module Build inception (empty). The Module Build Coach adds entries throughout the Module Build whenever an item arises that cannot or should not be addressed in the current session.

**Update:** After every session in which a new item is parked or an existing item's status changes. Review the lot at the start of each warm-phase session to determine whether any parked item has become relevant. At Module Build close, route each item: resolved here, escalated to programme parking lot, or carried into the retrospective.

## Schema

```yaml
module_build: string             # Module Build name
last_updated: ISO-8601           # date of last update

items:
  - id: string                   # e.g. "MPL-001" — sequential, never reused
    date_raised: ISO-8601        # when the item was parked
    source_session: string       # e.g. "Session 2 — RB-001 requirements" or "Day 3 cold phase"
    description: string          # what the item is; one to three sentences
    moscow: M | S | C | W        # priority within this Module Build
    proposed_action: string      # what should happen: implement here / escalate to programme lot / carry to retro / reject
    status: open | resolved | escalated | rejected
    resolved_at: ISO-8601 | null # when resolved
    resolution_notes: string | null  # how it was resolved or why rejected
```

## Template body

```markdown
# Module Build Parking Lot — {{Module Build Name}}

**Last updated:** {{date}}

---

## Open Items

| ID | Date Raised | Description | MoSCoW | Proposed Action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| {{MPL-001}} | {{date}} | {{Description}} | {{M \| S \| C \| W}} | {{Proposed action}} | open |

---

## Resolved / Escalated Items

| ID | Date Raised | Description | Status | Resolution |
| :--- | :--- | :--- | :--- | :--- |
| {{MPL-002}} | {{date}} | {{Description}} | {{resolved \| escalated \| rejected}} | {{Resolution notes}} |
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Module Build Parking Lot — User Registration and Account Management

**Last updated:** 2026-05-17

---

## Open Items

| ID | Date Raised | Description | MoSCoW | Proposed Action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| MPL-001 | 2026-05-15 | Resend's free tier has a low daily send limit, which is fine for staging but will need investigation before the production build begins. The staging environment is unaffected for this Module Build. | S | Escalate to programme parking lot — the send-limit investigation affects the production deployment decision, which is outside this Module Build's scope. | open |
| MPL-002 | 2026-05-16 | The session-invalidation edge case: when a user resets their password, should sessions on other devices be invalidated or left active? This question arose during RB-001 and was parked pending human team decision. | M | Resolve in Session 4 (warm phase) — requires a decision from Maria and Sam; the answer affects the password-reset scenarios in RB-003. | open |
| MPL-003 | 2026-05-17 | The Coding Agent asked during the pre-handoff Q&A whether password-reset requests should be rate-limited per email address. This was not in the requirements. The team may want to consider this for a later abuse-prevention Module Build. | C | Escalate to programme parking lot — relevant to MB-002 design, not to this Module Build. | open |

---

## Resolved / Escalated Items

| ID | Date Raised | Description | Status | Resolution |
| :--- | :--- | :--- | :--- | :--- |
| MPL-004 | 2026-05-14 | Could registration also accept sign-in via Google OAuth, not just email/password? Arose during Working Brief sign-off discussion. | rejected | Out of scope per Scope Document W-01 (no third-party OAuth providers in this Module Build). Noted for the programme parking lot if the team wants to revisit later. |
```

## Notes for the maintaining agent

1. **Every parked item gets a proposed action.** "To be decided" is not a proposed action. The proposed action must be one of: implement here (with a session reference), escalate to programme parking lot, carry to Module Build retrospective, or reject (with rationale).

2. **MPL IDs are sequential and never reused.** If an item is rejected, keep it in the Resolved/Escalated table with status `rejected` and the rationale. Do not delete entries.

3. **Escalation discipline.** When an item is escalated to the programme parking lot, create the corresponding entry in `programme_parking_lot.md` and set this item's status to `escalated`. Reference the PPL-ID in the resolution notes.

4. **Review at the start of each warm session.** The Module Build Coach checks the parking lot at the start of each warm phase. If an open item has become unblocked (e.g., the human team has since decided the edge case), resolve it rather than leaving it open.

5. **The parking lot is not the Issues file.** The Issues file is the Requirements Coaching Agent's within-session tool for managing live ambiguities during a requirements session. Items that survive beyond the session belong in the Module Build parking lot.
