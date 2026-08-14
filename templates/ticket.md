# Ticket

## Purpose

A ticket is the Coding Agent's unit of work decomposition. Before writing any feature code, the Coding Agent must externalise its build plan by creating one ticket per meaningful unit of implementation. Tickets are committed to the Module Build repo as a planning step that the Module Build Coach reviews with the human team before implementation begins. This is the Coding Agent-side equivalent of the requirements sufficiency assessment: a quality gate before substantive work starts. Every subsequent commit that implements a ticket must reference the ticket ID in the commit subject line for traceability.

## When to create / When to update

**Create:** The Coding Agent creates all tickets in a single commit immediately after receiving the Three-Document Handoff Package, before writing any feature code. The commit subject line must be `chore: Decompose build into N tickets`.

**Update:** Status field is updated as the ticket progresses (Not Started → In Progress → Complete). Implementation Plan may be refined if the Coding Agent discovers complexity during implementation — but any refinement that deviates from the specification must be flagged in the commit message, not silently absorbed.

## Schema

```yaml
id: string                   # e.g. "MODULE-01" — prefix from Module Build + sequential number
title: string                # short descriptive title
status: Not Started | In Progress | Complete | Blocked
depends_on: [string]         # list of ticket IDs that must be complete first; or ["None"]
requirements: [string]       # ADR-XXX, feature-file.feature:scenario-name references

implementation_plan: string  # what code will be written, which files created/modified, what requirements delivered
acceptance_criteria: [string] # checkable list derived directly from Gherkin scenarios
```

## Template body

```markdown
# {{MODULE}}-{{XX}}: {{Ticket Title}}

- **Status:** Not Started
- **Depends On:** [{{MODULE}}-YY, {{MODULE}}-ZZ | None]
- **Requirements:** [{{ADR-XXX}}, {{feature-file.feature:scenario-name}}]

---

## Implementation Plan

{{A short, clear description of what code will be written, which files will be created or modified, and what specific parts of the requirements this ticket delivers. Be concrete: name the files, the functions, the test file that will cover this ticket.}}

## Acceptance Criteria

- {{Criterion 1 — derived directly from the relevant Gherkin scenario's "Then" clause}}
- {{Criterion 2}}
- {{Criterion 3}}
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# TASKS-02: Implement Session Login Flow

- **Status:** In Progress
- **Depends On:** TASKS-01
- **Requirements:** [ADR-001, session-auth.feature:successful-login-flow, session-auth.feature:login-error-handling]

---

## Implementation Plan

Create `src/auth/session.ts` with the following exported functions:
- `createSession(userId: string, deviceLabel: string): Promise<string>` — creates a session record via Auth.js's database session strategy, stores it in the `sessions` table, and returns the session token
- `validateCredentials(email: string, password: string): Promise<string | null>` — checks the submitted credentials against the `users` table and returns the `user_id` on success, or `null` on failure
- `getValidSession(sessionToken: string): Promise<Session>` — implements proactive refresh per ADR-001 (checks expiry within 5 minutes; refreshes if needed; returns the current session)

Create `src/__tests__/session.test.ts` covering all three functions with Vitest unit tests using an in-memory test database.

Modify `src/routes/auth.ts` to wire the `/auth/login` and `/auth/session` endpoints to the above functions.

## Acceptance Criteria

- Calling `validateCredentials` with correct credentials returns the matching `user_id`; with incorrect credentials returns `null` without revealing which field was wrong
- Calling `createSession` after successful validation creates a record in `sessions` with a `device_label` and a future `expires_at`
- Calling `createSession` a second time for the same user on a different device creates a second, independent session record
- Calling `getValidSession` when the session expires within 5 minutes rotates the session and updates `sessions` before returning
- Calling `getValidSession` with an unknown or already-expired token throws a `SessionInvalidError`
- All functions are covered by Vitest unit tests; line coverage for `session.ts` is 100%
```

## Notes for the maintaining agent

1. **Ticket IDs must be referenced in commit subject lines.** Every commit that implements a ticket must include the ticket ID in the subject line: `feat(IMDP-02): Implement Xero OAuth connect flow`. This is the traceability mechanism that allows the Module Build Coach to monitor progress from the commit log.

2. **The decomposition commit is reviewed before implementation begins.** The Coding Agent commits all tickets before writing feature code. The Module Build Coach reviews the decomposition with the human team for completeness, sequencing, and alignment with the traceability matrix. Implementation does not begin until the review is complete.

3. **Post-build bolt-ons require a ticket.** If a UAT-surfaced or post-build improvement is to be implemented, it must be ticketed before implementation begins — with a note in the Implementation Plan that it is a post-build bolt-on. Do not implement post-build bolt-ons without a ticket.

4. **Acceptance Criteria are derived from Gherkin scenarios.** Each criterion must be traceable to a specific Gherkin "Then" clause. Generic criteria ("works correctly", "is tested") are not acceptable.

5. **Blocked status.** If a ticket is blocked — the code is not working, a requirement is ambiguous, or an architectural decision is unclear — set status to Blocked and write a commit message explaining what was tried, what was expected, and why it is blocked. Do not spend more than 20–30 minutes on a blocked ticket without producing a working artefact or a clear question.
