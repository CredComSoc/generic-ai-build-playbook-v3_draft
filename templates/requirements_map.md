# Requirements Map (Traceability Matrix)

## Purpose

The Requirements Map is the traceability matrix for a Module Build. It maps every Must Have requirement from the Scope Document to: (1) the Gherkin scenarios that cover it, and (2) the ADRs that govern the relevant decisions. It is produced by the Requirements Coaching Agent at requirements close, as part of the pre-handoff gate. Its function is to verify that every Must Have is covered — no orphaned requirements, no scenarios without a home in the MoSCoW classification. The Module Build Coach uses it to confirm the artefact set is complete before producing the Three-Document Handoff Package.

## When to create / When to update

**Create:** At requirements close, after all requirements groups have been marked Closed and the cross-group integrity check is complete. The Requirements Coaching Agent produces the initial version.

**Update:** If a requirements group is reopened (e.g., after the pre-handoff Q&A surfaces an ambiguity), update the map to reflect the revised scenarios or ADRs. The map must be consistent with the current state of the `specs/` directory at all times.

## Schema

```yaml
module_build: string             # Module Build name
produced_date: ISO-8601          # date the map was produced
produced_by: string              # "Requirements Coaching Agent"
version: string                  # e.g. "1.0"

must_have_coverage:
  - requirement_id: string       # e.g. "M-01" from Scope Document
    requirement_description: string
    covered_by_scenarios:
      - feature_file: string     # path to .feature file
        scenario_name: string    # scenario title as it appears in the feature file
    governed_by_adrs:
      - adr_id: string           # e.g. "ADR-001"
        relevance: string        # one sentence: how this ADR constrains or informs this requirement
    coverage_status: covered | partial | missing  # partial = some scenarios present but gaps identified

should_have_coverage:
  - requirement_id: string       # e.g. "S-01"
    requirement_description: string
    covered_by_scenarios: [...]
    governed_by_adrs: [...]
    coverage_status: covered | partial | missing | deferred

orphaned_scenarios:
  - feature_file: string         # feature file containing the scenario
    scenario_name: string        # name of the orphaned scenario
    notes: string                # why it is orphaned; what to do with it

orphaned_adrs:
  - adr_id: string
    notes: string

integrity_status: complete | incomplete  # complete = no missing coverage, no orphans
cross_group_integrity_confirmed: yes | no
```

## Template body

```markdown
# Requirements Map — {{Module Build Name}}

**Produced:** {{date}}
**Produced by:** Requirements Coaching Agent
**Version:** {{version}}
**Integrity status:** {{complete | incomplete}}

---

## Must Have Coverage

| Req ID | Description | Scenarios | ADRs | Status |
| :--- | :--- | :--- | :--- | :--- |
| {{M-01}} | {{Description}} | `{{feature-file.feature:scenario-name}}` | ADR-{{XXX}} | {{covered \| partial \| missing}} |

---

## Should Have Coverage

| Req ID | Description | Scenarios | ADRs | Status |
| :--- | :--- | :--- | :--- | :--- |
| {{S-01}} | {{Description}} | `{{feature-file.feature:scenario-name}}` | — | {{covered \| deferred}} |

---

## Orphaned Scenarios

*Scenarios with no corresponding Scope Document requirement. These must be resolved before handoff.*

| Feature File | Scenario | Notes |
| :--- | :--- | :--- |
| {{path/to/file.feature}} | {{Scenario name}} | {{Why orphaned; recommended action}} |

---

## Orphaned ADRs

*ADRs not cited by any Gherkin scenario. Review whether they are needed.*

| ADR | Notes |
| :--- | :--- |
| {{ADR-XXX}} | {{Why orphaned; recommended action}} |

---

## Cross-Group Integrity Confirmation

Cross-group integrity check: {{Complete / Incomplete}}

{{One paragraph summarising the cross-group integrity check result. If complete, confirm that all artefacts are consistent across groups. If incomplete, list the remaining issues.}}
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Requirements Map — User Registration and Account Management

**Produced:** 2026-05-18
**Produced by:** Requirements Coaching Agent
**Version:** 1.0
**Integrity status:** complete

---

## Must Have Coverage

| Req ID | Description | Scenarios | ADRs | Status |
| :--- | :--- | :--- | :--- | :--- |
| M-01 | Session authentication: login, logout, and session-refresh flows | `session-auth.feature:successful-login-flow`, `session-auth.feature:logout-flow`, `session-auth.feature:session-refresh-before-expiry` | ADR-001 | covered |
| M-02 | Multi-device support: one user may have multiple active sessions | `session-auth.feature:login-on-second-device`, `session-auth.feature:log-out-everywhere` | ADR-001 | covered |
| M-03 | Registration: accept and verify new account signups | `registration.feature:valid-registration-accepted`, `registration.feature:invalid-email-rejected` | ADR-002 | covered |
| M-04 | Email verification: send and confirm a verification link for the account indicated by registration | `registration.feature:verification-email-sent`, `registration.feature:handle-resend-api-error` | ADR-002 | covered |
| M-05 | Password reset: request and confirm a reset token, invalidating sessions | `password_reset.feature:reset-token-issued`, `password_reset.feature:reused-reset-token-rejected` | ADR-003 | covered |
| M-06 | Persistence: save session and account records to PostgreSQL without duplicates | `session-auth.feature:session-persisted-to-postgres`, `registration.feature:duplicate-account-not-created` | ADR-003 | covered |
| M-07 | Session schema is provider-agnostic: no third-party-OAuth-specific field names in persisted schema | `session-auth.feature:canonical-schema-has-no-oauth-fields` | PADR-001, ADR-003 | covered |
| M-08 | Vitest and Playwright test suite; line coverage greater than 80% | `— (NFR; verified by coverage report)` | — | covered |

---

## Should Have Coverage

| Req ID | Description | Scenarios | ADRs | Status |
| :--- | :--- | :--- | :--- | :--- |
| S-01 | Structured logging for all significant auth events | `logging.feature:login-event-logged`, `logging.feature:reset-request-logged` | — | covered |
| S-02 | Idempotent registration: re-submitting the same signup produces no duplicate records | `registration.feature:duplicate-account-not-created` | — | covered |

---

## Orphaned Scenarios

*No orphaned scenarios.*

---

## Orphaned ADRs

*No orphaned ADRs.*

---

## Cross-Group Integrity Confirmation

Cross-group integrity check: Complete

All artefacts are consistent across the three requirements groups (RB-001, RB-002, RB-003). The `user_id` field referenced in `session-auth.feature` matches the definition in the data dictionary. ADR-001 is cited by the session scenarios in RB-001 and by the registration scenario in RB-002. PADR-001 (programme-level provider-agnostic schema decision) is cited in the session scenarios, confirming the Module Build is bound by the Programme ADR. No cross-group conflicts or orphans were identified.
```

## Notes for the maintaining agent

1. **The Requirements Map gates the Three-Document Handoff Package.** The Module Build Coach must confirm `integrity_status: complete` before producing the handoff package. An incomplete map means the artefact set is not ready.

2. **Orphaned scenarios must be resolved.** A scenario with no corresponding Scope Document requirement is either: (a) a legitimate scenario for a Should Have or Could Have not yet mapped — add it to the map; (b) a scope-creep scenario that should not be in the specs — flag it for the human team; or (c) a requirements gap — a behaviour that should be in the Scope Document but isn't, which triggers a scope review.

3. **Coverage status granularity.** "partial" means some scenarios cover the requirement but edge cases are missing. "missing" means no scenario covers it at all. Missing coverage on a Must Have requirement is a blocker — the requirements group must be reopened.

4. **Programme ADRs appear in the ADR column.** If a requirement is governed by a Programme ADR (PADR-XXX), cite it in the ADR column. This makes the cross-module dependency visible.

5. **Version control.** Increment the version number when the map is updated after a requirements reopening. The version must match the state of the `specs/` directory.
