# Programme Parking Lot — Tasks Programme

**Maintained by:** Programme Coach
**Last updated:** 18 May 2026 (after MB-001 Module Build retrospective)

---

## Items escalated from MB-001 (User Registration)

| ID | Source | Description | Action | Status |
|---|---|---|---|---|
| PROG-PL-01 | MB-001-PL-06 | Resend free-tier limit (3,000 emails/month) needs Programme-level decision before production. The decision binds every Module Build that sends email. | Programme Coach to make a decision before MB-002 begins or, if undecided, defer to a programme retrospective. Recommendation: upgrade Resend to the $20/month tier before public launch. | Open |
| PROG-PL-02 | MB-001-PL-07 | The Tasks Programme has no shared CI baseline. Each Module Build is configuring CI from scratch (k6 not in CI for MB-001 — ISS-005). | Programme Coach to commission a Programme-level CI baseline as a one-day Programme task before MB-002. | Open — scheduled for week of 25 May |
| PROG-PL-03 | MB-001-PL-03 | Account deletion (WH-02 in MB-001) needs to be the focus of a future Module Build. The MB-003 brief should include GDPR considerations for cascade vs anonymise behaviour. | Programme Coach to brief MB-003 (Account Management Extended) once MB-002 (Task CRUD) is complete. | Open |

---

## Items deferred to playbook backlog (escalations to the system layer, not the Programme)

| ID | Source | Description | Routed to |
|---|---|---|---|
| PROG-PL-04 | MB-001-PL-09 | Verbose-commit-body discipline made post-build review findings diagnosable. Worth surfacing as a positive case study in the playbook documentation. | `playbook_backlog.md` PB-NEW (suggested) |
| PROG-PL-05 | MB-001-PL-10 | Traceability Matrix should include an "assertion sufficiency" column. | `playbook_backlog.md` PB-NEW (suggested) |
| PROG-PL-06 | Module Build retrospective | Sam pressed for shortcuts twice during MB-001 (operator-side compression pressure). The Module Build Coach held the line both times. Worth investigating whether the playbook needs an explicit "operator pressure to skip" guardrail in the failure modes catalogue. | `playbook_backlog.md` PB-NEW (suggested) |

---

## Format note

Per `templates/programme_parking_lot.md`, every item carries:
- An ID (PROG-PL-NN)
- A source (the Module Build parking lot ID it came from, OR a Programme retrospective reference)
- A description (one or two sentences, full context)
- An action (the decision or work item)
- A status (Open / In Progress / Closed)

Items are reviewed at the start of every Programme Coach session and at the start of every new Module Build. Items closed are retained for one year for traceability, then archived.
