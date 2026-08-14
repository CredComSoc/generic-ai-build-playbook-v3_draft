# Module Build Parking Lot — MB-001

**Maintained by:** Module Build Coach
**Last updated:** 18 May 2026

---

## Items parked during this Module Build

| ID | Date | Surfaced by | Description | MoSCoW | Disposition |
|---|---|---|---|---|---|
| MB-001-PL-01 | 13 May | Maria, in NFR session | "Show password" toggle on registration form | Could Have | Parked. Re-evaluate during MB-001 UAT. UAT concluded; Maria did not surface again — keeps Could Have for next applicable Module Build. |
| MB-001-PL-02 | 13 May | Maria, in NFR session | Password strength meter (live feedback as user types) | Could Have | Parked. Same disposition as MB-001-PL-01. |
| MB-001-PL-03 | 14 May | Day 2 Blind Spot Check | Account deletion (the scope document title is "User Registration **and Account Management**" but no scenario covers deletion) | Won't Have for MB-001 | Added to scope as WH-02. Parked for MB-003 (a future Module Build dedicated to extended account-management behaviours). The MB-003 brief should include GDPR considerations for cascade vs anonymise. |
| MB-001-PL-04 | 14 May | Day 2 Minimal Set Check | Auto-focus on email field on registration form (originally a redundant scenario in `user_registration.feature`; removed from spec set) | Could Have | Parked. *Surfaced again by Maria during UAT on 18 May — became post-build bolt-on TASKS-05.* |
| MB-001-PL-05 | 14 May | Day 2 Feasibility Check | Server-rendered email preview before submission (originally proposed as Should Have SH-04) | Won't Have for MB-001 | Re-prioritised to WH-05. Latency cost prohibitive for the registration flow. |
| MB-001-PL-06 | 15 May | Pre-handoff Q&A (Round 1) | The Resend free-tier limit (3,000 emails/month) is comfortable for staging but needs a Programme-level decision before production. | — | Escalated to Programme Coach. Logged in `programme_parking_lot.md` as PROG-PL-01. |
| MB-001-PL-07 | 15 May | Module Build Coach during handoff package authoring | The Tasks Programme has no shared CI baseline yet. The k6 load-test gating issue (ISS-005) is one specific instance of this. | — | Escalated to Programme Coach. Logged in `programme_parking_lot.md` as PROG-PL-02. |
| MB-001-PL-08 | 16 May | Cursor mid-build | bcrypt cost calibration on Vercel hardware should be measured at deployment time and documented; currently approximate. | Should Have | Parked. Trivial to add to MB-002's start; tracked. |
| MB-001-PL-09 | 17 May | Engineer review | The verbose-commit-body discipline made Finding E-1 (`compareSync`) diagnosable. Worth surfacing to the playbook backlog as a positive case study. | — | Escalated to Programme Coach for inclusion in playbook backlog (`playbook_backlog.md`). |
| MB-001-PL-10 | 17 May | Governor review | Traceability Matrix should include an "assertion sufficiency" column to flag tests that exist but under-assert their scenarios. | — | Escalated to Programme Coach for inclusion in playbook backlog. |

---

## Items NOT parked (cleared without parking)

- **Two-factor authentication.** Discussed in NFR session; Maria confirmed it is for MB-009. Recorded as WH-03 in the scope document. Not parked separately.
- **Magic-link login.** Discussed at the Programme level previously; recorded as WH-04. Not parked separately.

---

## Notes

- Five items (MB-001-PL-06, -PL-07, -PL-09, -PL-10, and MB-001-PL-03 in part) are escalation candidates for `programme_parking_lot.md`.
- One item (MB-001-PL-04) parked then resurrected during UAT — became the post-build bolt-on TASKS-05.
- The Module Build Coach reviewed all items at session boundaries per `playbook/04_boundaries.md` MB-Q10 and asked whether any carried Programme implications. Sam confirmed the four escalations above.
