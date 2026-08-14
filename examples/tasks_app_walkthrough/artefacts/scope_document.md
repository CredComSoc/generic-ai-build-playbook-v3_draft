# Scope Document — MB-001 User Registration and Account Management

**Date:** 11 May 2026
**Version:** 1.1 (revised after Day 2 NFR-driven re-scoping)
**Status:** Approved

---

## Module Build Scope

This Module Build covers the behaviours required for a user to create an account on Tasks, prove they own the email address they registered with, log in and log out, and recover access if they forget their password.

---

## MoSCoW Classification

### Must Have

| # | Behaviour | Notes |
|---|---|---|
| MH-01 | A user can register a new account with an email and password | Happy path |
| MH-02 | A user attempting to register with an already-registered email receives a structured error response | Added on Day 2 after sufficiency assessment of RB-001 — see RB-001-b |
| MH-03 | A newly registered user receives a verification email | Sent asynchronously via Resend; see ADR-010 |
| MH-04 | A user can verify their email by clicking a one-time link | Link valid for 24 hours |
| MH-05 | A user can log in with email + password and receive a session token | Session duration 30 minutes (see Day 2 Gap Analysis finding) |
| MH-06 | A user can log out, invalidating the session | Server-side session record removed |
| MH-07 | A user can request a password reset via email | Reset link valid for 60 minutes |
| MH-08 | A user can reset their password using the link, then log in | Old password no longer accepted |
| MH-09 | All passwords are stored hashed (never plaintext) | See ADR-002 |
| MH-10 | Email field stored lowercase at both application and database level | See ADR-005 |

### Should Have

| # | Behaviour | Notes |
|---|---|---|
| SH-01 | Registration response p95 latency ≤ 200 ms under 100 concurrent users | NFR — see RB-NFR |
| SH-02 | All forms meet WCAG 2.1 AA on keyboard navigation and contrast | NFR |
| SH-03 | Rate-limit registration attempts per IP (10/min) | NFR |

### Could Have

| # | Behaviour | Notes |
|---|---|---|
| CH-01 | Auto-focus the email field on the registration form | Surfaced during UAT — see TASKS-05 (post-build bolt-on) |
| CH-02 | "Show password" toggle on registration form | Parked |
| CH-03 | Password strength meter | Parked |

### Won't Have (in this Module Build)

| # | Behaviour | Why |
|---|---|---|
| WH-01 | Social login (Google, Apple) | Deferred to MB-008 |
| WH-02 | Account deletion | Surfaced by Blind Spot Check on Day 2; Maria confirmed defer; parked for MB-003 |
| WH-03 | Two-factor authentication | Deferred to MB-009 |
| WH-04 | Magic-link login | Parked at programme level |
| WH-05 | Server-rendered email preview before submission | Originally proposed as Should Have; downgraded to Won't Have during Day 2 Feasibility Check due to MX-check latency |

---

## Session Timeout

Session timeout is **30 minutes** of inactivity (see Day 2 Gap Analysis — value pinned during requirements close, originally left vague as "session timeout" without a duration).

---

## Acceptance Criteria

This Module Build is complete when:

1. All Must Have items are implemented and have passing automated tests.
2. All Tier 1 NFRs are implemented (see `specs/programme_ADR-001.md` and ADR-010).
3. The post-build Governor review and Engineer review have both been conducted and surfaced findings have been triaged.
4. UAT has been conducted with Maria and the build is signed off behind the feature flag.

---

## Revision History

- **v1.0** — 11 May 2026 — Initial draft after working brief sign-off.
- **v1.1** — 14 May 2026 — Added MH-02 (duplicate email error) following RB-001 sufficiency failure. Added MH-10 (database-level lowercase constraint) following integrity check finding. Added SH-01..SH-03 from NFR session. Added WH-02 (account deletion) and WH-05 (email preview, downgraded) following Day 2 formal checks.
