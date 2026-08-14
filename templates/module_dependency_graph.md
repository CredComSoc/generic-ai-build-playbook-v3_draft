# Module Dependency Graph

## Purpose

The Module Dependency Graph is the Programme Coach's authoritative map of every Module Build in the Programme: what has been built, what is in progress, what is planned, and how Module Builds depend on one another. It is a Programme-level state document — one per Programme, maintained across all Module Builds. The graph makes sequencing decisions visible and allows the Programme Coach to detect when a Module Build cannot begin because its upstream dependencies are not yet complete. It is also the document that flags cross-module interface contracts so that downstream Module Builds inherit the right assumptions.

## When to create / When to update

**Create:** When the Programme Foundation Pack is signed off and the first Module Build is authorised. The initial graph is derived from the Initial Module Decomposition component of the Foundation Pack.

**Update:** At every Module Build boundary: when a Module Build is authorised (add to planned), when it begins (move to in-progress), when it completes (move to complete), and when its retrospective identifies a new Module Build to add.

## Schema

```yaml
programme: string            # Programme name
last_updated: ISO-8601       # date of last update
updated_by: string           # agent or operator who updated

modules:
  - id: string               # e.g. "MB-01" — sequential, never reused
    name: string             # short human-readable name
    status: planned | in-progress | complete | paused | cancelled
    description: string      # one sentence: what this Module Build produces
    depends_on: [string]     # list of module IDs that must be complete before this one starts
    repo: string | null      # repo path when created
    started: ISO-8601 | null
    completed: ISO-8601 | null
    retrospective_path: string | null  # path to the retro report, when available
    interface_contracts:
      - description: string  # what this module exposes that downstream modules depend on
        consumed_by: [string] # module IDs that consume this contract

interface_registry:
  - contract_id: string      # e.g. "IC-01"
    produced_by: string      # module ID
    consumed_by: [string]    # module IDs
    description: string      # what the interface is; e.g. "canonical invoice schema in PostgreSQL"
    spec_path: string | null # path to the spec document that defines it

authorisation_gate: |
  A Module Build with depends_on entries may not be authorised until every
  dependency has status: complete. The Programme Coach enforces this gate.
```

## Template body

```markdown
# Module Dependency Graph — {{Programme Name}}

**Last updated:** {{date}}
**Updated by:** {{agent or operator name}}

---

## Module Status

| ID | Name | Status | Depends On | Repo | Completed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| {{MB-01}} | {{Module Build name}} | {{planned \| in-progress \| complete}} | {{MB-XX or None}} | {{repo path or TBD}} | {{date or —}} |

---

## Module Detail

### {{MB-01}} — {{Module Build Name}}

**Status:** {{planned | in-progress | complete | paused | cancelled}}
**Description:** {{One sentence: what this Module Build produces.}}
**Depends on:** {{MB-XX, MB-YY | None}}
**Repo:** {{org/repo-name | TBD}}
**Started:** {{date | —}}
**Completed:** {{date | —}}
**Retrospective:** {{path | —}}

**Interface contracts produced:**
- {{IC-01}} — {{Description of what this module exposes for downstream use}}

---

## Interface Registry

| ID | Produced By | Consumed By | Description | Spec |
| :--- | :--- | :--- | :--- | :--- |
| {{IC-01}} | {{MB-01}} | {{MB-02, MB-03}} | {{What the interface is}} | {{path or TBD}} |

---

## Authorisation Gate

A Module Build with `depends_on` entries may not be authorised until every dependency has status `complete`. The Programme Coach enforces this gate and must confirm dependency status before issuing a Module Build authorisation.
```

## Example

```markdown
# Module Dependency Graph — Local Loop: Insight Membership

**Last updated:** 2026-05-14
**Updated by:** Programme Coach

---

## Module Status

| ID | Name | Status | Depends On | Repo | Completed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| MB-01 | Data Pipeline (Xero Ingestion) | in-progress | None | mcsadmin/insight-membership-data-pipeline | — |
| MB-02 | Obligation Graph Construction | planned | MB-01 | TBD | — |
| MB-03 | Member Insights Front End | planned | MB-02 | TBD | — |
| MB-04 | Clearing Engine | planned | MB-02 | TBD | — |

---

## Module Detail

### MB-01 — Data Pipeline (Xero Ingestion)

**Status:** in-progress
**Description:** Headless TypeScript service that authenticates with Xero, ingests invoice data via webhook, normalises it to a canonical internal schema, and persists it to PostgreSQL.
**Depends on:** None
**Repo:** mcsadmin/insight-membership-data-pipeline
**Started:** 2026-05-14
**Completed:** —
**Retrospective:** —

**Interface contracts produced:**
- IC-01 — Canonical invoice schema in PostgreSQL (normalised, platform-agnostic; all downstream modules read from this schema)

---

### MB-02 — Obligation Graph Construction

**Status:** planned
**Description:** Service that reads the canonical invoice table and constructs an obligation graph (invoices as edges, entities as nodes) in PostgreSQL using recursive SQL.
**Depends on:** MB-01 (canonical invoice schema must be in place)
**Repo:** TBD
**Started:** —
**Completed:** —
**Retrospective:** —

**Interface contracts produced:**
- IC-02 — Obligation graph tables in PostgreSQL (entity nodes, invoice edges, graph metadata)

---

### MB-03 — Member Insights Front End

**Status:** planned
**Description:** Member-facing web application that queries the obligation graph and presents payment timing insights and network visualisations.
**Depends on:** MB-02 (obligation graph must be queryable)
**Repo:** TBD

---

### MB-04 — Clearing Engine

**Status:** planned
**Description:** Service that identifies clearing cycles in the obligation graph and proposes multilateral offsets.
**Depends on:** MB-02 (obligation graph must be queryable)
**Repo:** TBD

---

## Interface Registry

| ID | Produced By | Consumed By | Description | Spec |
| :--- | :--- | :--- | :--- | :--- |
| IC-01 | MB-01 | MB-02 | Canonical invoice schema in PostgreSQL | programme/adrs/PADR-001.md |
| IC-02 | MB-02 | MB-03, MB-04 | Obligation graph tables in PostgreSQL | TBD |

---

## Authorisation Gate

A Module Build with `depends_on` entries may not be authorised until every dependency has status `complete`. The Programme Coach enforces this gate and must confirm dependency status before issuing a Module Build authorisation.
```

## Notes for the maintaining agent

1. **Update at every Module Build boundary.** Move modules between statuses (planned → in-progress → complete) as they progress. Do not leave the graph stale.

2. **Enforce the authorisation gate.** Before authorising any Module Build that has `depends_on` entries, confirm every dependency has status `complete`. Do not waive this gate without explicit human team agreement.

3. **Interface contracts are load-bearing.** When a module completes, record its interface contracts in the Interface Registry. Downstream Module Builds will inherit these contracts; if a contract changes, escalate to the Programme Coach for a programme ADR.

4. **ID numbering is sequential and permanent.** MB-01, MB-02, etc. are never reused. If a Module Build is cancelled, record it with status `cancelled` and the reason; do not remove the row or renumber.

5. **Retrospective paths.** When a Module Build retrospective is produced, record its path here. The Programme Coach uses retrospective paths during the retrospective intake protocol.
