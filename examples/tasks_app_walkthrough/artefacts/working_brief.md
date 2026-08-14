# Working Brief — User Registration and Account Management

**Module Build:** MB-001
**Programme:** Tasks v1 build-out
**Version:** 1.2
**Date:** 11 May 2026
**Status:** Approved

---

## 1. Critical: Current Unit of Work

*This section is mandatory. It prevents the Module Build Coach from conflating the immediate task with the wider Programme Direction (Failure Mode 2).*

**The current unit of work is the User Registration and Account Management Module Build.** It is one bounded module within the Tasks v1 Programme. It is not the full Tasks application.

| Attribute | Current Unit of Work | Full Programme Vision |
| :--- | :--- | :--- |
| **Scope** | Build the user registration, login, and password reset behaviours for Tasks. End at a working account-management module deployable behind a feature flag. | A personal task tracker that small-team founders can use to manage their day, with weekly review, light project structure, and integration with a calendar. |
| **Deployment target** | Module deployed to staging behind a feature flag; not yet exposed to end users. | Production at `tasks.app` (domain reserved). |
| **Success criteria** | A user can register, verify their email, log in, log out, and reset their password. All happy-path Gherkin scenarios pass. All Tier 1 NFRs implemented. Post-build code review surfaces no critical issues. | A founder uses Tasks daily for their own work without falling back to a notes app. |
| **Duration** | Six working days (11–18 May 2026). | Six months of Module Builds (May–November 2026). |

**Module Build Repository:** `maria-tasks/tasks-mb-001-user-registration`
**Programme Working Repo:** `maria-tasks/tasks-programme`

---

## 2. Direction (The Programme Vision)

The Tasks Programme exists to build a personal task tracker that respects the working rhythm of a small-team founder. The long-term Direction is *a tool the founder reaches for first thing in the morning and last thing at night, instead of the notes app*. The Programme will produce, over six months, a sequence of Module Builds delivering: account management (this Module Build), task CRUD, weekly review, light project structure, and calendar integration.

This Module Build sits at the start of the Programme. Without account management, no other Module Build can be exposed to a real user.

---

## 3. The Agent Roster

| Agent Role | Tool/Model | Responsibilities |
| :--- | :--- | :--- |
| **Programme Coach** | Claude (separate session, programme repo) | Governs the Programme; authorised this Module Build on 11 May 2026. Owns programme-level ADRs and the programme parking lot. Does not get involved in Module Build execution. |
| **Module Build Coach** | Claude (this session) | Orchestrates requirements, maintains the rolling plan, enforces the working method, produces the Three-Document Handoff Package, runs the EOD batch. Never writes code or requirements artefacts. |
| **Requirements Coaching Agent** | Claude (separate session per requirements brief) | Authors Gherkin scenarios, ADRs, and the data dictionary under the Integrity Mandate. |
| **Coding Agent** | Cursor Pro | Writes application code, test harnesses, and infrastructure configuration based on the Three-Document Handoff Package. |

**Coding Agent Characterisation:** Cursor Pro is a desktop IDE-integrated AI coding environment. It supports verbose commit bodies, direct GitHub commits, and plan-mode (read-only) inspection of a handoff package before implementation. The pre-handoff Q&A protocol (`playbook/07_handoff_package.md` Section 10) is supported natively.

---

## 4. Confirmed Technical Decisions

The following technical choices are confirmed at the Programme level (see `programme_parking_lot.md` and the programme ADRs in the Programme Working Repo). They are not open for debate by the Module Build Coach unless explicitly requested by the human team.

| Category | Confirmed Choice | Source |
| :--- | :--- | :--- |
| **Language** | TypeScript | Programme ADR (Tasks Programme `programme/adrs/`) |
| **Backend framework** | Next.js 14 (App Router) | Programme ADR |
| **Database** | PostgreSQL via Prisma | Programme ADR-PROG-001 |
| **Authentication** | Auth.js v5 | Programme ADR-PROG-001 (this Module Build) — see `specs/programme_ADR-001.md` |
| **Email service** | Resend (decided during this Module Build's NFR session — see ADR-010) | Programme decision pending; recorded as Module-Build-scope ADR with Programme escalation flag |
| **Testing framework** | Vitest (unit/integration) + Playwright (e2e) | Programme ADR |
| **Coding tool** | Cursor Pro | Programme ADR |
| **Deployment** | Vercel (Programme), feature-flagged behind LaunchDarkly for this Module Build | Programme ADR |
| **Version control** | GitHub (`maria-tasks/tasks-mb-001-user-registration`) | Programme convention |

---

## 5. Infrastructure State (Preflight)

- **Preflight Status:** Complete (see `preflight_report.md`)
- **Repository:** `maria-tasks/tasks-mb-001-user-registration` exists; Cursor confirmed direct commit access on 11 May 2026
- **Database:** PostgreSQL provisioned on Neon (staging branch); migrations directory present
- **Email service:** Resend account provisioned; sandbox API key committed to `.env.staging.example`
- **Feature flag:** LaunchDarkly key for `mb-001-registration` provisioned

---

## 6. Key Constraints

1. **MoSCoW is the policy boundary.** The Scope Document (`scope_document.md`) defines what is Must, Should, Could, and Won't for this Module Build. The Module Build Coach enforces this boundary.
2. **The Integrity Mandate.** The requirements artefact set (Gherkin, ADRs, data dictionary) must be internally consistent at all times.
3. **No PII in logs.** Plaintext passwords, raw email addresses (other than for verification flows), and session tokens MUST NOT be written to logs.
4. **Programme ADRs cannot be overridden at Module Build level.** Any conflict escalates to the Programme Coach.

---

## 7. Decision Authority (RACI)

| Role | Person(s) | Authority |
| :--- | :--- | :--- |
| **Approval** | Maria (founder) | Final sign-off on plan and deliverables |
| **Responsible** | Sam (programme operator) | Runs the playbook; instantiates and steers agents |
| **Consulted** | None for this Module Build | — |
| **Informed** | Programme Coach | Receives Module Build retrospective output via the retrospective intake protocol |

---

## Source Material

- Programme Foundation Pack (in the Programme Working Repo `maria-tasks/tasks-programme`, dated 8 May 2026)
- Maria's intake conversation, 10 May 2026 (transcript in the Programme Working Repo)
- Module Build authorisation note from the Programme Coach, 11 May 2026
