# Rolling Plan — MB-001

**Maintained by:** Module Build Coach
**Last updated:** 18 May 2026 (after UAT and post-build review)

---

## Plan vs Actual

| Day | Date | Planned | Actual | T-shirt | Notes |
|---|---|---|---|---|---|
| 1 | 13 May | NFR session, RB-001 brief issuance | NFR session ran. Tier 1 escalation to Programme Coach (auth library decision) — produced ADR-PROG-001 same evening. ADR-001 (password hashing) failed citability gate; revised same session. RB-001 issued. | M (3 hrs) | Citability gate revision was the only unplanned event. |
| 2 | 14 May | Receive RB-001 artefacts; close all functional groups; EOD formal checks | RB-001 sufficiency failed (no duplicate-email coverage); RB-001-b sub-brief issued and re-closed same day. RB-002 amendment issued (session timeout pinned at 30 min, found by Gap Analysis). RB-003 closed. EOD eight-step formal checks ran in full; produced WH-02 (account deletion deferred), WH-05 (email preview re-prioritised), ADR-005 revision (DB constraint added), one removed scenario (auto-focus, parked). | L (5 hrs) | Day 2 was longer than planned because of the sub-brief turnaround. |
| 3 | 15 May | Produce Three-Document Handoff Package; pre-handoff Q&A; Cursor ticket decomposition reviewed | Handoff brief, coding rules, and `specs/` directory all produced as three distinct files. Pre-handoff Q&A surfaced ambiguity in email-sending behaviour; RG-NFR reopened, RB-NFR-b issued, ADR-010 produced, RG-NFR re-closed. Round 2 Q&A clean. Cursor ticket decomposition reviewed and approved. | M (3 hrs) | The Q&A turnaround took 45 minutes total including the sub-brief. |
| 4 | 16 May | Cursor build (TASKS-00 .. TASKS-04) | TASKS-00..TASKS-04 completed. Cursor's commit log shows verbose bodies throughout. Two questions raised mid-build: (a) bcrypt cost calibration (deferred to deployment), (b) Resend sandbox key configuration (resolved via env var). | L (6 hrs of Cursor session time) | Came in under the L budget. |
| 5 | 17 May | Post-build code review (Governor + Engineer) | Both reviews ran. Governor found 2 open issues (G-1 spec-compliance, G-2 missing test) + 1 medium escalation (G-4 k6 in CI). Engineer found 1 critical security issue (E-2 SQL injection), 1 high (E-1 sync bcrypt), 1 low (E-4 stack traces in staging). Issues consolidated into `issues.md`. Fix tickets created. | M (4 hrs) | Two reviewers, run in parallel. |
| 6 | 18 May | UAT with Maria; Module Build retrospective | UAT happy path passed. Maria surfaced one UX request (auto-focus on email field) → ticketed as TASKS-05 (post-build bolt-on) BEFORE implementation. SQL-injection fix (TASKS-09, blocking) merged. Module Build retrospective held in afternoon. | M (3 hrs) | Tight day. |

---

## What's open at end of MB-001

- **ISS-001, ISS-002, ISS-003, ISS-006** — open issues carried forward to MB-002 with explicit handoff in the retrospective.
- **ISS-005 (k6 in CI)** — escalated to Programme Coach; logged in `programme_parking_lot.md`.
- **WH-02 (account deletion)** — parked for MB-003.
- **WH-05 (email preview)** — Won't Have, retained in scope document for traceability.
- **CH-02, CH-03 (show password toggle, password strength meter)** — parked.

---

## T-shirt size summary

Total active session time across the Module Build: 24 hours over six days. Original plan was 18 hours over five days. Slip is attributable to: (a) sub-brief turnaround on Day 2, (b) sub-brief turnaround on Day 3 from the pre-handoff Q&A, (c) tight Day 6.

The slips were each +2 to +4 hours and were caught by the formal-checks discipline rather than by surprises. That trade-off was accepted by Sam and Maria.
