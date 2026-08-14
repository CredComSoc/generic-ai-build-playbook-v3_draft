# Scope Document

## Purpose

The Scope Document is the single source of truth for what is being built in a Module Build and what is explicitly excluded. It is separate from the Working Brief: the Working Brief captures who, when, and how; the Scope Document captures what. All agents that need to understand scope point to this document rather than embedding scope definitions inline. A scope change — a terminology correction, a boundary adjustment, a Must Have addition — requires updating exactly one file. The Module Build Coach enforces this document as the MoSCoW policy boundary.

## When to create / When to update

**Create:** Once, at Module Build inception, alongside the Working Brief and before any requirements sessions begin.

**Update:** When the human team explicitly changes scope. Each update requires a new version entry and a sign-off record. The Module Build Coach cannot reclassify items or expand scope unilaterally.

## Schema

```yaml
version: string              # e.g. "1.0"
date: ISO-8601               # date of current version
module_build: string         # name of the Module Build this scope document covers
status: Draft | Approved     # Approved = human-team sign-off obtained

unit_of_work:
  name: string               # short name
  description: string        # one to two sentences: what is being built
  scope_test: string         # one question to apply to any proposed requirement

in_scope:
  - item: string             # concrete in-scope statement

out_of_scope:
  - item: string             # explicit exclusion; prevents scope creep

moscow:
  must_have:
    - id: string             # e.g. "M-01"
      description: string    # what must be true for the module to be viable
  should_have:
    - id: string             # e.g. "S-01"
      description: string    # important but deferrable within this Module Build
  could_have:
    - id: string             # e.g. "C-01"
      description: string    # desirable if time permits
  wont_have:
    - id: string             # e.g. "W-01"
      description: string    # explicitly out of scope; named to prevent scope creep

terminology:
  - term: string             # domain term where precision matters
    definition: string       # definition as used in this Module Build

sign_off_history:
  - version: string
    date: ISO-8601
    signed_off_by: [string]  # names
    notes: string | null
```

## Template body

```markdown
# Scope Document — {{Module Build Name}}

**Version:** {{version}}
**Date:** {{date}}
**Status:** {{Draft | Approved}}

---

## Unit of Work

**Name:** {{Module Build Name}}

**Description:** {{One to two sentences describing what is being built.}}

**Scope Test:** {{A single question that can be applied to any proposed requirement to determine whether it belongs in this Module Build.}}

---

## In Scope

The following are explicitly within the scope of this Module Build:

- {{In-scope item 1}}
- {{In-scope item 2}}

---

## Out of Scope

The following are explicitly excluded from this Module Build:

- {{Out-of-scope item 1 — be specific; name the thing being excluded}}
- {{Out-of-scope item 2}}

---

## MoSCoW Classification

### Must Have (M)

*Required for the Module Build to be considered viable. Non-negotiable.*

| ID | Description |
| :--- | :--- |
| M-01 | {{Must Have 1}} |
| M-02 | {{Must Have 2}} |

### Should Have (S)

*Important but deferrable within this Module Build if time is constrained.*

| ID | Description |
| :--- | :--- |
| S-01 | {{Should Have 1}} |

### Could Have (C)

*Desirable if time permits; will not be implemented before all Must Haves are done.*

| ID | Description |
| :--- | :--- |
| C-01 | {{Could Have 1}} |

### Won't Have (W)

*Explicitly out of scope for this Module Build. Named here to prevent scope creep.*

| ID | Description |
| :--- | :--- |
| W-01 | {{Won't Have 1}} |

---

## Terminology

| Term | Definition |
| :--- | :--- |
| {{Term 1}} | {{Definition}} |
| {{Term 2}} | {{Definition}} |

---

## Sign-Off History

| Version | Date | Signed Off By | Notes |
| :--- | :--- | :--- | :--- |
| {{version}} | {{date}} | {{names}} | Initial sign-off |
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Scope Document — User Registration and Account Management

**Version:** 1.0
**Date:** 2026-05-14
**Status:** Approved

---

## Unit of Work

**Name:** User Registration and Account Management

**Description:** Build a Next.js module that registers new users, verifies their email, authenticates them via Auth.js, and lets them manage their account, including password reset and multi-device session handling. The module is deployed behind a feature flag ahead of any user-facing module that depends on it.

**Scope Test:** "Does this requirement belong to account creation and session management, as opposed to task management, weekly review, or a future collaboration feature?"

---

## In Scope

- Registration: email/password signup with email verification
- Session authentication via Auth.js: login, logout, and session refresh
- Multi-device session support (a user may be logged in on multiple devices)
- Password reset with log-out-everywhere on reset
- Persistence of accounts and sessions to PostgreSQL
- A provider-agnostic session schema containing no third-party-OAuth-specific fields
- Vitest and Playwright test suite with greater than 80% line coverage
- Vercel staging deployment, behind a LaunchDarkly feature flag

---

## Out of Scope

- Task creation, editing, or querying — covered in a future Module Build
- Weekly review or project-structure UI
- Third-party OAuth login (Google, GitHub) — future Module Build; schema must accommodate it but the provider is not built here
- Team/collaboration accounts — only single-user accounts are in scope
- Production Vercel deployment — staging only for this Module Build
- Native mobile client — future Module Build

---

## MoSCoW Classification

### Must Have (M)

| ID | Description |
| :--- | :--- |
| M-01 | Session authentication: login, logout, and session-refresh flows |
| M-02 | Multi-device support: a single user account may have multiple active sessions |
| M-03 | Registration: accept and verify new account signups |
| M-04 | Email verification: send and confirm a verification link for the account indicated by registration |
| M-05 | Password reset: request and confirm a reset token, invalidating sessions everywhere |
| M-06 | Persistence: save account and session records to PostgreSQL without duplicates |
| M-07 | Session schema is provider-agnostic: no third-party-OAuth-specific field names in the persisted schema |
| M-08 | Vitest and Playwright test suite covering all Must Have scenarios; line coverage greater than 80% |

### Should Have (S)

| ID | Description |
| :--- | :--- |
| S-01 | Structured logging for all significant auth events |
| S-02 | Idempotent registration: re-submitting the same signup produces no duplicate records |

### Could Have (C)

| ID | Description |
| :--- | :--- |
| C-01 | Reset-attempt rate limiting per email address |

### Won't Have (W)

| ID | Description |
| :--- | :--- |
| W-01 | Task management or query capability |
| W-02 | Weekly-review or project-structure UI |
| W-03 | Third-party OAuth login providers |
| W-04 | Production deployment |

---

## Terminology

| Term | Definition |
| :--- | :--- |
| **Task** | A single trackable unit of work owned by one user. "Item" must not appear in any artefact. |
| **Canonical schema** | The internal session data format agnostic to any future third-party auth provider. Defined in the data dictionary. |
| **Session** | An authenticated device connection. One user may have multiple sessions. |

---

## Sign-Off History

| Version | Date | Signed Off By | Notes |
| :--- | :--- | :--- | :--- |
| 1.0 | 2026-05-14 | Maria, Sam | Initial sign-off |
```

## Notes for the maintaining agent

1. **This document is the MoSCoW policy boundary.** No Could Have item may be implemented before all Must Haves are done. No Won't Have item may be implemented at all without a scope change and new sign-off.

2. **Scope changes require human sign-off.** Do not reclassify items, expand In Scope, or shrink Out of Scope without explicit instruction from the human team. Record every sign-off in the Sign-Off History table.

3. **Apply the Scope Test to any proposed requirement** before adding it. If the answer is "no", the item belongs elsewhere: a future Module Build, the programme parking lot, or the Won't Have list.

4. **Terminology section is authoritative.** If a term is defined here, use it consistently throughout all artefacts. Name forbidden alternatives explicitly when relevant.

5. **Keep separate from the Working Brief.** Prompts reference this document for what; they reference the Working Brief for who, when, and how. Do not merge them.
