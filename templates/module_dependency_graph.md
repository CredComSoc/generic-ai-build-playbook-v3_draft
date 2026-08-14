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

*This example continues the Tasks Programme worked example used in `templates/working_brief.md`, `templates/preflight_report.md`, and `examples/tasks_app_walkthrough/`, for consistency with the rest of this repository.*

```markdown
# Module Dependency Graph — Tasks Programme

**Last updated:** 2026-05-14
**Updated by:** Programme Coach

---

## Module Status

| ID | Name | Status | Depends On | Repo | Completed |
| :--- | :--- | :--- | :--- | :--- | :--- |
| MB-001 | User Registration and Account Management | in-progress | None | maria-tasks/tasks-mb-001-user-registration | — |
| MB-002 | Task CRUD | planned | MB-001 | TBD | — |
| MB-003 | Weekly Review | planned | MB-002 | TBD | — |
| MB-004 | Light Project Structure | planned | MB-002 | TBD | — |
| MB-005 | Calendar Integration | planned | MB-002, MB-003 | TBD | — |

---

## Module Detail

### MB-001 — User Registration and Account Management

**Status:** in-progress
**Description:** Registration, login, and password-reset behaviours, deployed behind a feature flag ahead of any user-facing module.
**Depends on:** None
**Repo:** maria-tasks/tasks-mb-001-user-registration
**Started:** 2026-05-11
**Completed:** —
**Retrospective:** —

**Interface contracts produced:**
- IC-01 — Authenticated user session contract (Auth.js session shape); all downstream modules read the current user from this contract

---

### MB-002 — Task CRUD

**Status:** planned
**Description:** Create, read, update, and delete behaviours for a user's tasks, built on the authenticated session from MB-001.
**Depends on:** MB-001 (authenticated session contract must be in place)
**Repo:** TBD
**Started:** —
**Completed:** —
**Retrospective:** —

**Interface contracts produced:**
- IC-02 — Task data model in PostgreSQL (via Prisma); task ownership scoped to the authenticated user

---

### MB-003 — Weekly Review

**Status:** planned
**Description:** A guided weekly review flow that surfaces a user's open and completed tasks for reflection and re-prioritisation.
**Depends on:** MB-002 (task data model must be queryable)
**Repo:** TBD

---

### MB-004 — Light Project Structure

**Status:** planned
**Description:** Lightweight grouping of tasks into projects, without full project-management overhead.
**Depends on:** MB-002 (task data model must be queryable)
**Repo:** TBD

---

### MB-005 — Calendar Integration

**Status:** planned
**Description:** Two-way sync between a user's tasks and their external calendar.
**Depends on:** MB-002 (task data model), MB-003 (weekly review cadence informs sync scheduling)
**Repo:** TBD

---

## Interface Registry

| ID | Produced By | Consumed By | Description | Spec |
| :--- | :--- | :--- | :--- | :--- |
| IC-01 | MB-001 | MB-002, MB-003, MB-004, MB-005 | Authenticated user session contract | specs/programme_ADR-001.md |
| IC-02 | MB-002 | MB-003, MB-004, MB-005 | Task data model in PostgreSQL | TBD |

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
