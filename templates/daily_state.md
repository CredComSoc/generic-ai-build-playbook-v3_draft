# Daily State Document

## Purpose

The Daily State Document is produced by the Module Build Coach at the end of each working day as part of the end-of-day batch. It provides a complete, point-in-time view of the Module Build: artefacts produced, MoSCoW coverage status, rolling plan update, signals raised, and formal checks results. It is the primary S3 (resource management) and S4 (environmental intelligence) artefact within a Module Build. The human team reviews it asynchronously to maintain visibility without needing to attend every cold-phase session. It is also the Module Build Coach's commitment mechanism: by producing a daily state document, the Coach commits to an honest record of what happened, including problems and open questions.

## When to create / When to update

**Create:** One document per working day. Create as part of Step 2 of the end-of-day batch. File in `log/daily_state_YYYY-MM-DD.md` in the Module Build repo.

**Update:** Not updated after creation. Each day gets its own document. The rolling plan (a separate file) is updated daily; the daily state document captures a snapshot.

## Schema

```yaml
date: ISO-8601                   # the day this document covers
module_build: string             # Module Build name
day_number: integer              # day N of the Module Build
produced_by: string              # "Module Build Coach"

sessions_today:
  - session_type: warm | cold
    session_charter: string      # one sentence: what the session set out to do
    duration_tshirt: XS | S | M | L | XL  # estimated session duration
    outcome: string              # one sentence: what was actually produced or decided

artefacts_produced:
  - path: string                 # path to the artefact in the repo
    type: string                 # e.g. "Requirements Brief", "Gherkin feature file", "ADR", "Handoff Note"
    description: string          # one sentence describing what it is

moscow_status:
  must_have:
    total: integer
    complete: integer
    in_progress: integer
    not_started: integer
  should_have:
    total: integer
    complete: integer
    in_progress: integer
    not_started: integer
  could_have:
    total: integer
    complete: integer
    not_started: integer

signals_raised:
  course_correction: yes | no    # true if a course-correction signal was triggered today
  course_correction_reason: string | null
  capture_signals:
    - description: string        # what needed to be made visible

anti_loop_check:
  planning_sessions_to_date: integer
  building_sessions_to_date: integer
  ratio_healthy: yes | no
  human_review_required: yes | no
  notes: string | null

formal_checks_today:
  ran: yes | no
  results:
    - check: string              # e.g. "blind spot check"
      outcome: passed | finding  # "finding" = something was identified
      notes: string | null       # what was found, or "no issues identified"

open_questions:
  - question: string             # specific question requiring human team input
    urgency: blocking | advisory  # blocking = build cannot proceed without answer

plan_for_tomorrow:
  - description: string          # one sentence per planned activity
```

## Template body

```markdown
# Daily State — {{Module Build Name}} — Day {{N}}

**Date:** {{date}}
**Day:** {{N}} of estimated {{N}}
**Produced by:** Module Build Coach

---

## Sessions Today

| Type | Charter | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| {{warm \| cold}} | {{Charter}} | {{XS \| S \| M \| L}} | {{Outcome}} |

---

## Artefacts Produced Today

| Artefact | Type | Description |
| :--- | :--- | :--- |
| `{{path/to/file}}` | {{Type}} | {{Description}} |

---

## MoSCoW Status

| Category | Total | Complete | In Progress | Not Started |
| :--- | :--- | :--- | :--- | :--- |
| Must Have | {{N}} | {{N}} | {{N}} | {{N}} |
| Should Have | {{N}} | {{N}} | {{N}} | {{N}} |
| Could Have | {{N}} | — | — | {{N}} |

---

## Signals Raised

**Course-correction signal triggered:** {{Yes — [reason] | No}}

**Capture signals:**
- {{What needed to be made visible, or "None today"}}

---

## Anti-Loop Check

- **Planning sessions to date:** {{N}}
- **Building sessions to date:** {{N}}
- **Ratio healthy:** {{Yes | No — [explanation]}}
- **Human review required:** {{Yes | No}}

---

## Formal Checks

{{Ran today: Yes | No (reason)}}

| Check | Outcome | Notes |
| :--- | :--- | :--- |
| Blind spot check | {{passed \| finding}} | {{Notes or "No issues identified"}} |
| Gap analysis | {{passed \| finding}} | {{Notes}} |
| Completeness and integrity check | {{passed \| finding}} | {{Notes}} |
| Conflict check | {{passed \| finding}} | {{Notes}} |
| Dependency ordering check | {{passed \| finding}} | {{Notes}} |
| Feasibility check | {{passed \| finding}} | {{Notes}} |
| Testability check | {{passed \| finding}} | {{Notes}} |
| Minimal set check | {{passed \| finding}} | {{Notes}} |

---

## Open Questions for Human Team

| Question | Urgency |
| :--- | :--- |
| {{Question}} | {{blocking \| advisory}} |

---

## Plan for Tomorrow

- {{Activity 1}}
- {{Activity 2}}
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Daily State — User Registration and Account Management — Day 3

**Date:** 2026-05-16
**Day:** 3 of estimated 6
**Produced by:** Module Build Coach

---

## Sessions Today

| Type | Charter | Duration | Outcome |
| :--- | :--- | :--- | :--- |
| warm | Sufficiency check for RB-002; issue RB-003 | S | RB-002 closed; ADR-002 confirmed; RB-003 issued to Requirements Coaching Agent |
| cold | Requirements session: password reset behaviours (RB-003) | M | Gherkin scenarios for M-05, M-06, M-07 produced; ADR-003 drafted; one open question surfaced (see below) |

---

## Artefacts Produced Today

| Artefact | Type | Description |
| :--- | :--- | :--- |
| `specs/features/password_reset.feature` | Gherkin feature file | Covers Must Have items M-05 (reset request), M-06 (reset confirmation), M-07 (session invalidation on reset) |
| `specs/decisions/ADR-003.md` | ADR | Password reset token design: expiry, single-use enforcement, storage |
| `planning/requirements_briefs/RB-003_password-reset.md` | Requirements Brief | Issued; status set to In Progress |
| `log/session_3_handoff.md` | Handoff Note | Records today's decisions and the open question on session invalidation scope |

---

## MoSCoW Status

| Category | Total | Complete | In Progress | Not Started |
| :--- | :--- | :--- | :--- | :--- |
| Must Have | 8 | 5 | 1 | 2 |
| Should Have | 2 | 0 | 0 | 2 |
| Could Have | 1 | 0 | — | 1 |

---

## Signals Raised

**Course-correction signal triggered:** No

**Capture signals:**
- RB-003 surfaced an open question on session invalidation scope (whether a password reset should log the user out on all devices, or only require re-authentication on the current one). This was parked in MPL-002 during Day 2 but has not been resolved by the human team. It must be resolved before the password-reset scenarios can be finalised. Capture signal: this item is now blocking M-05 scenario sign-off.

---

## Anti-Loop Check

- **Planning sessions to date:** 4 (2 warm sessions producing requirements briefs; 2 cold requirements sessions)
- **Building sessions to date:** 0
- **Ratio healthy:** Yes — all requirements sessions are expected at this stage; build begins Day 4
- **Human review required:** No — ratio is within expected parameters for Day 3 of a requirements-first Module Build

---

## Formal Checks

Ran today: Yes (applied to RB-003 artefacts at end of cold phase)

| Check | Outcome | Notes |
| :--- | :--- | :--- |
| Blind spot check | finding | The RB-003 scenarios do not cover the behaviour when a reset link is used twice. Added scenario: `password_reset.feature:reused-reset-token-rejected`. |
| Gap analysis | passed | All field definitions in the data dictionary specify type, format, and constraints. |
| Completeness and integrity check | passed | All scenario `Given` clauses reference entities defined in the data dictionary. `user_id` field matches RB-001 definition. |
| Conflict check | passed | No conflicts identified between password-reset requirements and session requirements. |
| Dependency ordering check | passed | Password reset depends on the session model (M-01); dependency correctly expressed in scenario preconditions. |
| Feasibility check | passed | No infeasible requirements identified. |
| Testability check | finding | Scenario `password_reset.feature:token-expires` used the qualifier "expires after a short time" without a measurable criterion. Rewritten to: "the reset token is rejected exactly 3600 seconds after issuance". |
| Minimal set check | passed | No redundant scenarios identified. |

---

## Open Questions for Human Team

| Question | Urgency |
| :--- | :--- |
| Should a password reset invalidate sessions on all devices, or only require re-authentication on the current one? (MPL-002 — unresolved) | blocking |

---

## Plan for Tomorrow

- Human team to resolve the session-invalidation-scope question (MPL-002) in the warm session
- Close RB-003 once the question is resolved and the reused-token scenario is confirmed
- Produce the Requirements Map (traceability matrix) across RB-001, RB-002, RB-003
- Begin producing the Three-Document Handoff Package (pending Requirements Map completion)
```

## Notes for the maintaining agent

1. **Produce one document per day, every day.** Do not skip a day because "nothing happened". A day with no artefacts produced is itself informative — the daily state document explains why and what is planned.

2. **Formal checks are run at end of every requirements session.** The eight-step sequence (Blind Spot → Gap Analysis → Completeness and Integrity → Conflict → Dependency Ordering → Feasibility → Testability → Minimal Set) is run on the artefacts produced that day. Every step must be visible; "no issues identified" is a valid outcome for a step, but it must still be run and recorded.

3. **Open questions for the human team are explicit and urgency-rated.** Blocking questions prevent the build from proceeding. Advisory questions are informational. The Module Build Coach does not resolve blocking questions unilaterally.

4. **The anti-loop check is honest.** If the Module Build is spending too many sessions planning and not building, flag it. The human team must see the flag. Suppressing an unhealthy ratio to avoid an uncomfortable conversation is a violation of the Module Build Coach's role.

5. **Capture signals are specific.** A capture signal names the specific thing that needs to be visible and why it matters. "General concerns about pace" is not a valid capture signal. "RB-003 open question MPL-002 is now blocking M-05 sign-off — the build cannot proceed to Day 4 without a human team decision" is valid.
