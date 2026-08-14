# Rolling Plan

## Purpose

The Rolling Plan is the Module Build Coach's live map of what has been done, what is in progress, and what remains. It is updated as part of the end-of-day batch at the close of each working day. It uses T-shirt sizes for effort estimation to avoid false precision. The rolling plan is an S4 (environmental intelligence) VSM artefact: it gives the Module Build Coach and the human team a current-state view of the build without requiring them to reconstruct progress from the commit log. It is not a fixed schedule; it is a rolling forecast updated in light of what has actually happened.

## When to create / When to update

**Create:** At Module Build inception, after the Scope Document is signed off. The initial plan is derived from the MoSCoW Must Haves.

**Update:** As part of the end-of-day batch, every day. Update status of completed items, revise T-shirt size estimates in light of build experience, add newly discovered work items, and update the forecast completion date.

## Schema

```yaml
module_build: string         # Module Build name
last_updated: ISO-8601       # date of last update
updated_by: string           # agent that updated (Module Build Coach)
day: integer                 # current day number within the Module Build
forecast_completion: string  # e.g. "Day 5" or "2026-05-20" — updated daily

items:
  - id: string               # e.g. "RP-01" — sequential within the rolling plan
    description: string      # what this item is
    category: requirements | build | review | infrastructure | other
    moscow: M | S | C        # Won't Haves are not planned
    t_shirt_size: XS | S | M | L | XL  # effort estimate
    status: not-started | in-progress | complete | blocked | deferred
    depends_on: [string]     # RP-IDs that must complete first; or []
    started: ISO-8601 | null
    completed: ISO-8601 | null
    notes: string | null     # any caveats; blockers; revisions

anti_loop_assessment:
  planning_sessions_this_sprint: integer   # sessions spent planning (not building)
  building_sessions_this_sprint: integer   # sessions producing working code
  ratio_flag: yes | no                     # yes if ratio indicates too much planning
  notes: string | null

sessions_log:
  - day: integer
    session_type: warm | cold
    session_charter: string  # one sentence: what the session set out to do
    outcome: string          # one sentence: what was actually produced
```

## Template body

```markdown
# Rolling Plan — {{Module Build Name}}

**Last updated:** {{date}}
**Updated by:** Module Build Coach
**Day:** {{N}} of estimated {{N}}
**Forecast completion:** {{date or day number}}

---

## Plan

| ID | Description | Category | MoSCoW | Size | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| RP-01 | {{Description}} | {{requirements \| build \| review \| infrastructure}} | M | {{S \| M \| L}} | {{not-started \| in-progress \| complete}} | {{notes or —}} |

---

## Anti-Loop Assessment

- **Planning sessions this sprint:** {{N}}
- **Building sessions this sprint:** {{N}}
- **Ratio flag:** {{Yes — too much planning | No — ratio healthy}}
- **Notes:** {{Explanation if flagged, or "—"}}

---

## Sessions Log

| Day | Type | Charter | Outcome |
| :--- | :--- | :--- | :--- |
| {{1}} | {{warm \| cold}} | {{One-sentence charter}} | {{One-sentence outcome}} |
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Rolling Plan — User Registration and Account Management

**Last updated:** 2026-05-16
**Updated by:** Module Build Coach
**Day:** 3 of estimated 6
**Forecast completion:** 2026-05-21

---

## Plan

| ID | Description | Category | MoSCoW | Size | Status | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| RP-01 | Requirements: session authentication behaviours (RB-001) | requirements | M | M | complete | Closed 2026-05-15; ADR-001 produced |
| RP-02 | Requirements: registration and email verification (RB-002) | requirements | M | M | complete | Closed 2026-05-16; ADR-002 produced |
| RP-03 | Requirements: password reset behaviours (RB-003) | requirements | M | S | in-progress | Session running; expected close 2026-05-17 |
| RP-04 | Three-Document Handoff Package production | infrastructure | M | S | not-started | Depends on RP-03 |
| RP-05 | Coding Agent ticket decomposition review | review | M | XS | not-started | Depends on RP-04 |
| RP-06 | Build: session storage and login/logout (TASKS-01, TASKS-02) | build | M | L | not-started | |
| RP-07 | Build: registration and verification email (TASKS-03, TASKS-04) | build | M | M | not-started | |
| RP-08 | Build: password reset and log-out-everywhere (TASKS-05) | build | M | M | not-started | |
| RP-09 | Post-build code review | review | M | S | not-started | |
| RP-10 | Structured logging (S-01) | build | S | S | not-started | Will begin after all M complete |
| RP-11 | Idempotent registration (S-02) | build | S | S | not-started | |
| RP-12 | Reset-attempt rate limiting (C-01) | build | C | M | not-started | Only if time permits after M and S complete |

---

## Anti-Loop Assessment

- **Planning sessions this sprint:** 3
- **Building sessions this sprint:** 0
- **Ratio flag:** No — requirements sessions are expected at this stage; build sessions begin Day 4
- **Notes:** Three requirements groups in three days is on-plan. Build begins Day 4. If requirements are not closed by end of Day 3, flag for human team review.

---

## Sessions Log

| Day | Type | Charter | Outcome |
| :--- | :--- | :--- | :--- |
| 1 | warm | Preflight confirmation and Session 1: RB-001 brief production | Preflight complete; RB-001 issued to Requirements Coaching Agent |
| 1 | cold | Requirements session: session authentication behaviours | RB-001 artefacts produced; ADR-001 drafted; Module Build Coach sufficiency check pending |
| 2 | warm | Sufficiency check for RB-001; issue RB-002 | RB-001 closed; RB-002 issued |
| 2 | cold | Requirements session: registration and email verification | RB-002 artefacts produced; ADR-002 drafted |
| 3 | warm | Sufficiency check for RB-002; issue RB-003 | RB-002 closed; RB-003 issued; ADR-002 confirmed |
| 3 | cold | Requirements session: password reset behaviours | In progress |
```

## Notes for the maintaining agent

1. **Update every day as part of the end-of-day batch.** The rolling plan is only useful if it is current. A stale rolling plan is worse than no rolling plan, because it creates false confidence.

2. **T-shirt sizes are estimates, not commitments.** Revise them when build experience proves an estimate wrong. When you revise an estimate, add a note explaining why. Do not silently change a size without a note.

3. **Anti-loop assessment is the Module Build Coach's honest self-check.** If the planning-to-building ratio is unhealthy, flag it. The human team must see the flag and decide whether to accept the ratio or change the plan. The Module Build Coach does not suppress this check to avoid an uncomfortable conversation.

4. **Deferred items carry a reason.** When an item is deferred (moved to a later day or sprint), add a note explaining why. "Deferred" without explanation is not acceptable.

5. **The rolling plan is not the Scope Document.** The rolling plan tracks delivery progress against the Scope Document's MoSCoW classification. It does not redefine scope. If a build discovery suggests scope must change, surface it via the handoff note and parking lot.
