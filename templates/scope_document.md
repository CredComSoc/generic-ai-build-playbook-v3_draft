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

```markdown
# Scope Document — Insight Membership Data Pipeline

**Version:** 1.0
**Date:** 2026-05-14
**Status:** Approved

---

## Unit of Work

**Name:** Insight Membership Data Pipeline

**Description:** Build a headless TypeScript backend service that authenticates with Xero via OAuth 2.0, retrieves invoice data for connected organisations, normalises it to a canonical internal schema, and persists it to PostgreSQL. The service is triggered by Xero webhooks and supports multiple Xero organisations per user account.

**Scope Test:** "Does this requirement belong to the Xero ingestion and normalisation pipeline, as opposed to the graph construction layer, the member-facing front end, or a future data-source connector?"

---

## In Scope

- OAuth 2.0 authentication with Xero: connect, disconnect, and reconnect flows
- Multi-organisation Xero account support (a user may connect multiple Xero organisations)
- Webhook receiver for Xero invoice change events
- Invoice retrieval and normalisation to the canonical internal schema
- Persistence of normalised invoices to PostgreSQL
- A platform-agnostic canonical invoice schema containing no Xero-specific fields
- Vitest unit and integration test suite with greater than 80% line coverage
- Railway staging deployment

---

## Out of Scope

- Graph construction, traversal, or query — covered in a future Module Build
- Member-facing front end or API endpoints beyond webhook receipt
- QuickBooks connector — future Module Build; schema must accommodate it but the connector is not built here
- Cron-based polling — only webhook-driven ingestion is in scope
- Production Railway deployment — staging only for this Module Build
- Geographic or entity enrichment — future Module Build

---

## MoSCoW Classification

### Must Have (M)

| ID | Description |
| :--- | :--- |
| M-01 | OAuth 2.0 connection to Xero: connect, disconnect, and reconnect flows |
| M-02 | Multi-organisation support: a single user account may be associated with multiple Xero organisations |
| M-03 | Webhook receiver: accept and verify Xero webhook payloads |
| M-04 | Invoice retrieval: fetch invoice details for the organisation indicated by the webhook event |
| M-05 | Normalisation: map Xero invoice fields to the canonical internal schema |
| M-06 | Persistence: save normalised invoices to PostgreSQL without duplicates |
| M-07 | Canonical schema is platform-agnostic: no Xero-specific field names in the persisted schema |
| M-08 | Vitest test suite covering all Must Have scenarios; line coverage greater than 80% |

### Should Have (S)

| ID | Description |
| :--- | :--- |
| S-01 | Structured logging for all significant pipeline events |
| S-02 | Idempotent ingestion: re-processing the same webhook event produces no duplicate records |

### Could Have (C)

| ID | Description |
| :--- | :--- |
| C-01 | Configurable retry logic for failed Xero API calls with exponential backoff |

### Won't Have (W)

| ID | Description |
| :--- | :--- |
| W-01 | Graph construction or query capability |
| W-02 | Member-facing UI or API endpoints beyond webhook receipt |
| W-03 | QuickBooks connector |
| W-04 | Production deployment |

---

## Terminology

| Term | Definition |
| :--- | :--- |
| **Entity** | A business or individual appearing as creditor or debtor in the invoice dataset. "Business" must not appear in any artefact. |
| **Canonical schema** | The internal invoice data format agnostic to the source accounting system. Defined in the data dictionary. |
| **Organisation** | A Xero account connected by a user. One user may have multiple organisations. |

---

## Sign-Off History

| Version | Date | Signed Off By | Notes |
| :--- | :--- | :--- | :--- |
| 1.0 | 2026-05-14 | Dil, Tom | Initial sign-off |
```

## Notes for the maintaining agent

1. **This document is the MoSCoW policy boundary.** No Could Have item may be implemented before all Must Haves are done. No Won't Have item may be implemented at all without a scope change and new sign-off.

2. **Scope changes require human sign-off.** Do not reclassify items, expand In Scope, or shrink Out of Scope without explicit instruction from the human team. Record every sign-off in the Sign-Off History table.

3. **Apply the Scope Test to any proposed requirement** before adding it. If the answer is "no", the item belongs elsewhere: a future Module Build, the programme parking lot, or the Won't Have list.

4. **Terminology section is authoritative.** If a term is defined here, use it consistently throughout all artefacts. Name forbidden alternatives explicitly when relevant.

5. **Keep separate from the Working Brief.** Prompts reference this document for what; they reference the Working Brief for who, when, and how. Do not merge them.
