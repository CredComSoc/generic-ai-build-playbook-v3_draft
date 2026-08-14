# Programme Parking Lot

## Purpose

The Programme Parking Lot is the Programme Coach's cross-Module-Build state file. It holds items escalated from Module Build parking lots that have Programme-level implications — decisions that affect more than one Module Build, involve a programme ADR change, or require the human team to decide a direction before a future Module Build can be scoped. The Programme Coach reviews the lot at Module Build boundaries and decides for each open item: trigger a new Module Build, produce or revise a programme ADR, keep parked pending more information, or reject with rationale. The parking lot is not a backlog of work; it is a holding space for decisions that are not yet ready to be made.

## When to create / When to update

**Create:** When the first Module Build parking lot entry is escalated to Programme level. Typically first populated during the first Module Build.

**Update:** When a new item is escalated from a Module Build parking lot; when the Programme Coach reviews items at a Module Build boundary; when an item is resolved, rejected, or escalated further to the playbook backlog.

## Schema

```yaml
programme: string                # Programme name
last_updated: ISO-8601           # date of last update
last_reviewed_at: string         # e.g. "MB-01 close, 2026-05-22"

items:
  - id: string                   # e.g. "PPL-001" — sequential, never reused
    date_raised: ISO-8601        # when the item was created in this lot
    source_module_build: string  # e.g. "MB-01 (MPL-001)" — which Module Build and parking lot entry escalated it
    description: string          # what the item is; one to three sentences
    moscow: M | S | C | W        # Programme-level priority
    proposed_action: string      # what the Programme Coach proposes: new Module Build / programme ADR / keep parked / reject / playbook backlog
    status: open | resolved | escalated-to-playbook-backlog | rejected
    resolved_at: ISO-8601 | null
    resolved_by: string | null   # who made the decision
    resolution_notes: string | null  # how it was resolved, what was decided, or why rejected
```

## Template body

```markdown
# Programme Parking Lot — {{Programme Name}}

**Last updated:** {{date}}
**Last reviewed:** {{e.g. MB-01 close, date | not yet reviewed}}

---

## Open Items

| ID | Date Raised | Source | Description | MoSCoW | Proposed Action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| {{PPL-001}} | {{date}} | {{MB-XX (MPL-XXX)}} | {{Description}} | {{M \| S \| C \| W}} | {{Proposed action}} | open |

---

## Resolved / Escalated Items

| ID | Date Raised | Source | Description | Status | Resolved By | Resolution |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| {{PPL-002}} | {{date}} | {{MB-XX (MPL-XXX)}} | {{Description}} | {{resolved \| escalated-to-playbook-backlog \| rejected}} | {{Name or agent}} | {{Resolution notes}} |
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Programme Parking Lot — Tasks Programme

**Last updated:** 2026-05-22
**Last reviewed:** MB-001 close, 2026-05-22

---

## Open Items

| ID | Date Raised | Source | Description | MoSCoW | Proposed Action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PPL-001 | 2026-05-15 | MB-001 (MPL-001) | Resend's free tier send limit is fine for staging but may not cover production volume. This affects the production deployment decision and potentially the product's commercial model. Maria flagged the possibility of a paid Resend plan. | M | Programme Coach to surface for Maria's decision before MB-002 is scoped. Maria to estimate expected production email volume. Outcome may affect the production deployment scope of MB-002. | open |
| PPL-002 | 2026-05-16 | MB-001 (MPL-003) | Password-reset requests may benefit from rate limiting per email address. This was not in MB-001 scope; it is relevant to MB-002 (Task CRUD), where the broader abuse-prevention posture is decided. | C | Review during MB-002 scoping session. If the task-CRUD module requires broader rate-limiting infrastructure, add it to MB-002's Scope Document. Otherwise park indefinitely. | open |
| PPL-003 | 2026-05-22 | MB-001 close retro | Calendar-provider strategy: the team agreed in the Foundation Pack sessions that the sync schema should work across multiple providers rather than being optimised for Google Calendar alone. The MB-001 retro surfaced the need to make a concrete decision before any Module Build introduces calendar sync. | M | Programme Coach to commission a programme ADR (PADR-002) on the provider-agnostic sync schema before MB-005 (Calendar Integration) is scoped. Maria to research options. | open |

---

## Resolved / Escalated Items

| ID | Date Raised | Source | Description | Status | Resolved By | Resolution |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PPL-004 | 2026-05-17 | MB-001 (MPL-004) | Could registration also accept sign-in via Google OAuth? Arose during MB-001 Working Brief sign-off. | rejected | Programme Coach | Confirmed out of scope for the Programme's current phase. The Programme's MoSCoW W-01 explicitly excludes third-party OAuth providers. If the team's direction changes, re-raise via the Foundation Pack re-bootstrapping process. |
```

## Notes for the maintaining agent

1. **Programme parking lot items are reviewed at every Module Build boundary.** The Programme Coach reviews all open items when a Module Build closes. For each open item, the review must produce an explicit decision: resolve, keep parked with a reason, or escalate to the playbook backlog. "Still open — no decision" is not an acceptable outcome for a Must Have item at a Module Build boundary.

2. **Each entry has a PPL-ID that is sequential and permanent.** PPL-001, PPL-002, etc. Never reuse. If an item is rejected, keep it in the Resolved table with `rejected` status and the rationale.

3. **Source field is mandatory.** Every item must name the Module Build and Module Build parking lot entry (MPL-ID) that escalated it. This enables traceability back to the original context.

4. **Must Have items at Programme level block Module Build authorisation.** If a Must Have PPL item has not been resolved, the Programme Coach may not authorise a Module Build that depends on its resolution. State this explicitly when reviewing.

5. **Escalation to playbook backlog.** If a parked item reveals a systemic improvement needed in the playbook itself, escalate it to `playbook_backlog.md` via the retrospective intake protocol and set the item's status to `escalated-to-playbook-backlog`.
