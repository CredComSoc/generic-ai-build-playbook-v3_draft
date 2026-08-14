# Handoff Note

## Purpose

The Handoff Note is the human-curated bridge between the warm phase and the cold phase of the warm-cold rhythm. It is produced at the end of a warm-phase conversation and tells the Module Build Coach what was decided, what was parked, and what is needed next. It is intentionally short: three to five concrete items per section is the target. The Module Build Coach reads the handoff note as its first action in the cold phase. A well-written handoff note is the primary mechanism preventing the Module Build Coach from drifting — it anchors the cold phase to the decisions the human team actually made. It is distinct from the Three-Document Handoff Package, which is the set of artefacts given to the Coding Agent.

## When to create / When to update

**Create:** Once per warm-phase session, at the session's close. Authored by the operator or Module Build Coach based on what was discussed. File in `log/handoff_YYYY-MM-DD_session-N.md` in the Module Build repo.

**Update:** Not updated after creation. Each session gets its own handoff note. If a decision made in a prior session is revisited, the new session's handoff note records the update with a reference to the prior note.

## Schema

```yaml
date: ISO-8601                   # date of the session
session_name: string             # e.g. "Session 3 — Requirements: Canonical Schema"
t_shirt_size: XS | S | M | L | XL  # estimated session duration
status: Complete | Incomplete    # Complete = handoff note is ready for cold phase

decided:
  - text: string                 # numbered; concrete decision; one to two sentences each

parked:
  - item: string                 # what was parked
    reasoning: string            # why it was parked; what would trigger revisiting

implications:
  - text: string                 # what the decisions unlock, imply, or block

next_session:
  name: string                   # name of the next session
  description: string            # what it will produce; one to two sentences
```

## Template body

```markdown
# Handoff Note — {{Session Name}}

**Date:** {{date}}
**Session:** {{Session N — Description}}
**T-shirt size:** {{XS | S | M | L}} ({{estimated duration}})
**Status:** Complete

---

## What Was Decided

1. **{{Decision title}}:** {{Concrete statement of the decision. One to two sentences. Specific enough that the Module Build Coach knows exactly what was agreed.}}

2. **{{Decision title}}:** {{Concrete statement.}}

3. **{{Decision title}}:** {{Concrete statement.}}

---

## What Was Parked

- **{{Parked item title}}:** {{What was parked and why. State explicitly what would trigger it being revisited — a future session, a human team decision, or a specific event.}}

---

## Implications Surfaced

- {{What these decisions unblock. What they imply for the next session. What new constraints or considerations they introduce. If a decision has a parking lot or requirements implication, name it here.}}

---

## Next Session

{{Next session name and description — what it will produce, what its T-shirt size is, and what must be ready before it begins.}}
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Handoff Note — Session 4: Open Questions Resolution

**Date:** 2026-05-17
**Session:** Session 4 — Open Questions: Session Invalidation Scope and Schema Sign-Off
**T-shirt size:** S (20–30 min)
**Status:** Complete

---

## What Was Decided

1. **Session invalidation scope confirmed:** When a user resets their password, all of their sessions are invalidated on every device, not just the device the reset was requested from. The `sessions` table records are deleted for that `user_id`; the user must log in again everywhere. This is a deliberate choice: a password reset is often triggered by a suspected compromise, and leaving other devices logged in would defeat the purpose. The password-reset scenario for this behaviour must express it as a positive assertion.

2. **Log-out-everywhere-on-reset is a Must Have:** Maria confirmed that this behaviour is not optional — it is required for the reset flow to be trustworthy. The Requirements Coaching Agent must add a scenario to `password_reset.feature` covering this case before RB-003 can be closed.

3. **ADR-003 password-reset token field set approved:** The five-field schema (`token_hash`, `user_id`, `created_at`, `expires_at`, `used_at`) was reviewed and approved by Maria and Sam. The field set is frozen for this Module Build; any extension requires a new Programme ADR.

---

## What Was Parked

- **Reset-attempt rate limiting:** The question of whether to rate-limit password-reset requests per email address was raised again (originally MPL-003). Parked at Programme level (PPL-002). Will be revisited during MB-002 (Task CRUD) scoping, when the broader abuse-prevention posture is decided. No action in this Module Build.

---

## Implications Surfaced

- Decision 1 (log out everywhere on reset) unblocks RB-003 close. The Requirements Coaching Agent must add one scenario and update ADR-003 with the log-out-everywhere consequence. Once done, RB-003 can be marked Closed.
- Decision 3 (token field set frozen) confirms that the Requirements Map cross-group integrity check can proceed — all three requirements groups are now consistent with the finalised schema.
- The log-out-everywhere behaviour implies that the session-deletion query must be scoped by `user_id`, not by device or session token. The Requirements Coaching Agent must confirm this is reflected in the data dictionary.

---

## Next Session

Session 5 as originally planned: **Requirements close and Three-Document Handoff Package production.** Complete the RB-003 scenario for log-out-everywhere, run the Requirements Map cross-group integrity check, and begin producing the Three-Document Handoff Package. T-shirt size: M (40–60 min).
```

## Notes for the maintaining agent

1. **"What Was Decided" entries are concrete, not aspirational.** "We agreed to think about the disconnect behaviour" is not a decision. "When a Xero organisation is disconnected, invoices are retained and the connection record is marked disconnected" is a decision. The Module Build Coach reads the handoff note as its primary input; vague entries produce vague cold-phase outputs.

2. **"What Was Parked" entries always include a reasoning and a revisit trigger.** "Parked for later" is not sufficient. "Parked because the human team does not yet have enough information; revisit when Paul returns the auth research findings" is sufficient.

3. **"Implications Surfaced" is the Module Build Coach's cue.** This section tells the Coach what to do in the cold phase. It should name the specific artefacts that need updating, the parking lot entries that need creating, and the sessions that are now unblocked.

4. **"Next Session" names the session explicitly.** The Module Build Coach uses this to set the session charter for the next warm phase. "TBD" is not an acceptable next session. If the next step is genuinely unclear, that uncertainty is itself the implication to surface.

5. **One handoff note per session.** Do not combine two sessions into one note. If a session is short and produces few decisions, the note is short. The four-section structure is always present, even if some sections have only one entry.
