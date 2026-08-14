# Handoff Note — Session 1: NFR Elicitation

**Date:** 13 May 2026
**Session:** Session 1 — NFR Requirements Elicitation
**T-shirt size:** M (3 hours)
**Status:** Complete

---

## What Was Decided

1. **Authentication library: Auth.js v5.** This is a Tier 1 architectural decision and binds the entire Tasks Programme. Sam escalated to the Programme Coach during the session. The Programme Coach produced ADR-PROG-001 (committed to the Programme Working Repo); a Module-Build-scope mirror lives at `specs/programme_ADR-001.md`. Decision rationale: open source, no per-user pricing, Next.js integration, active maintenance.

2. **Password hashing: bcrypt cost 12, async, function `hashPassword` at `src/auth/password.ts`.** ADR-001 (the password-hashing ADR) failed the citability gate on first draft — it was too vague to cite against a single function. The Requirements Coaching Agent revised it on Sam's prompt; v2 passed. Both versions retained for traceability at `specs/ADR-001_v1.md` and `specs/ADR-001_v2.md`. Renumbered to ADR-002 on Day 2 during cross-group integrity review.

3. **Email lowercase at storage time.** ADR-005 issued. Initially specified application-level only; revised on Day 2 after the Completeness and Integrity Check found the missing database-level constraint.

4. **Performance NFR target: registration p95 ≤ 200 ms under 100 concurrent users.** Synthetic ceiling, not a UX-derived requirement.

5. **Accessibility target: WCAG 2.1 AA.** Maria confirmed.

6. **Rate limits: 10 registration attempts per minute per IP.** Sam recommended; Maria accepted.

---

## What Was Parked

- "Show password" toggle on registration form (Could Have, MB-001-PL-01)
- Password strength meter (Could Have, MB-001-PL-02)
- The decision on email service / sending architecture was deferred. *(This deferral surfaced again on Day 3 during the Coding Agent pre-handoff Q&A and was resolved by RB-NFR-b and ADR-010.)*

---

## Implications Surfaced

- The NFR session correctly produced the Tier 1 escalation. The Module Build Coach's session-charter prompt ("are there any decisions that bind the Programme?") triggered Sam to recognise the auth library decision as Programme-binding.
- The ADR citability gate was applied as planned and caught a real instance of vague-ADR drift in the first version of ADR-001. The 13-minute revision turnaround validated the gate's cost-effectiveness.
- The Tier 1 NFR list will be the basis for the handoff brief's prerequisite section.

---

## Next Session

Session 2 (Day 2 morning): take RB-001 to a Requirements Coaching Agent session. Target: close RG-001 (User Registration functional behaviours) by end of Day 2.
