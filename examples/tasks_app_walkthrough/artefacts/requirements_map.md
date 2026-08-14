# Requirements Map — MB-001

**Maintained by:** Module Build Coach
**Last updated:** 14 May 2026 (after Day 2 EOD batch)

---

## Group Status

| Group | Name | Brief | Status | Closed | Notes |
|---|---|---|---|---|---|
| RG-NFR | Non-Functional Requirements (performance, security, accessibility) | RB-NFR | **Closed** | 14 May | Surfaced Tier 1 architectural decision — auth library — escalated to Programme Coach and resolved as programme ADR-PROG-001 (Module-Build-scope record at `specs/programme_ADR-001.md`). Email-service decision surfaced during pre-handoff Q&A on Day 3; reopened as RB-NFR-b and re-closed same day. |
| RG-001 | User Registration | RB-001, RB-001-b | **Closed** | 14 May | Initial brief returned without duplicate-email error path. Sufficiency assessment failed. Sub-brief RB-001-b issued. Second pass closed. |
| RG-002 | Login and Logout | RB-002 | **Closed** | 14 May | Gap analysis identified missing session-timeout duration; pinned at 30 minutes. |
| RG-003 | Password Reset | RB-003 | **Closed** | 14 May | Single pass; no rework. |

---

## Sequencing

NFRs were briefed and closed first (per `playbook/06_requirements_method.md` Section 5 — NFR sequencing). Functional groups followed.

```
RG-NFR  →  RG-001  →  RG-002  →  RG-003
```

RG-001 and RG-002 have a logical dependency: RG-002 (login) consumes the credential format set in RG-001. RG-003 (password reset) consumes both. The dependency map is enforced by the eight-step Dependency Ordering check at requirements close.

---

## Reopenings

| Group | Date | Trigger | Outcome |
|---|---|---|---|
| RG-NFR | 15 May | Coding Agent pre-handoff Q&A surfaced an ambiguity about email-sending behaviour (synchronous vs asynchronous, no specified email service). | Sub-brief RB-NFR-b issued. ADR-010 produced. Group re-closed same day. |

No other reopenings.
