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

```markdown
# Programme Parking Lot — Local Loop: Insight Membership

**Last updated:** 2026-05-22
**Last reviewed:** MB-01 close, 2026-05-22

---

## Open Items

| ID | Date Raised | Source | Description | MoSCoW | Proposed Action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PPL-001 | 2026-05-15 | MB-01 (MPL-001) | Xero's pricing has changed: the free developer tier (25 connections) no longer exists; a paid startup plan is required. This affects the production deployment decision and potentially the product's commercial model. Dil flagged the possibility of applying for Xero financial services partner status, which may offer more favourable terms. | M | Programme Coach to surface for Dil's decision before MB-02 is scoped. Dil to investigate Xero partner eligibility. Outcome may affect the production deployment scope of MB-02. | open |
| PPL-002 | 2026-05-16 | MB-01 (MPL-003) | The canonical schema may benefit from version-stamping records with the Xero API version at time of ingestion. This was not in MB-01 scope; it is relevant to MB-02 (Obligation Graph Construction). | C | Review during MB-02 scoping session. If the graph construction module requires API-version provenance, add it to MB-02's Scope Document. Otherwise park indefinitely. | open |
| PPL-003 | 2026-05-22 | MB-01 close retro | Auth strategy: the team agreed in the Foundation Pack sessions that auth should work across the whole MCS ecosystem rather than being optimised for a single Module Build. The MB-01 retro surfaced the need to make a concrete decision before any Module Build introduces a user-facing login flow. | M | Programme Coach to commission a programme ADR (PADR-002) on the auth strategy before MB-03 (Member Insights Front End) is scoped. Paul to research options. | open |

---

## Resolved / Escalated Items

| ID | Date Raised | Source | Description | Status | Resolved By | Resolution |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| PPL-004 | 2026-05-17 | MB-01 (MPL-003) | Could the canonical schema also accept CSV invoice exports? Arose during MB-01 Working Brief sign-off. | rejected | Programme Coach | Confirmed out of scope for the Programme's current phase. The Programme's MoSCoW W-01 explicitly excludes non-API data sources. If the team's direction changes, re-raise via the Foundation Pack re-bootstrapping process. |
```

## Notes for the maintaining agent

1. **Programme parking lot items are reviewed at every Module Build boundary.** The Programme Coach reviews all open items when a Module Build closes. For each open item, the review must produce an explicit decision: resolve, keep parked with a reason, or escalate to the playbook backlog. "Still open — no decision" is not an acceptable outcome for a Must Have item at a Module Build boundary.

2. **Each entry has a PPL-ID that is sequential and permanent.** PPL-001, PPL-002, etc. Never reuse. If an item is rejected, keep it in the Resolved table with `rejected` status and the rationale.

3. **Source field is mandatory.** Every item must name the Module Build and Module Build parking lot entry (MPL-ID) that escalated it. This enables traceability back to the original context.

4. **Must Have items at Programme level block Module Build authorisation.** If a Must Have PPL item has not been resolved, the Programme Coach may not authorise a Module Build that depends on its resolution. State this explicitly when reviewing.

5. **Escalation to playbook backlog.** If a parked item reveals a systemic improvement needed in the playbook itself, escalate it to `playbook_backlog.md` via the retrospective intake protocol and set the item's status to `escalated-to-playbook-backlog`.
