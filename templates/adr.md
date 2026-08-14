# ADR (Architecture Decision Record)

## Purpose

An ADR records a single architectural decision within a Module Build: its context, the options considered, the decision taken, and its consequences. ADRs are first-class artefacts — Gherkin scenarios cite them, and the Module Build Coach cannot override them without triggering a requirements reopening. They provide the Coding Agent with the rationale behind the specification: a Gherkin scenario tells the agent what to build; an ADR tells the agent why the system works this way and what constraints must be respected. The citability test governs: an ADR must be specific enough to be cited against an individual function, algorithm, or parameter.

## When to create / When to update

**Create:** During a requirements session, when the Requirements Coaching Agent identifies an architectural decision that the Coding Agent would otherwise make silently by assumption. At minimum, one ADR per requirements group. The Requirements Coaching Agent authors ADRs; the Module Build Coach does not create them.

**Update:** If the decision is superseded during a later requirements session, update the status to "Superseded by ADR-XXX" and create a new ADR. Never delete a superseded ADR. If additional consequences are discovered during the build, the Module Build Coach may log them in the Consequences section with a "Build-phase note" label, but must not change the Decision or Rationale without reopening the requirements group.

## Schema

```yaml
id: string                   # e.g. "ADR-001" — sequential per Module Build
title: string                # short title of the decision
date: ISO-8601               # date the decision was taken
status: Accepted | Superseded by ADR-XXX | Deprecated
module_build: string         # which Module Build this ADR belongs to
supersedes: string | null    # ADR-ID this supersedes, if any

context: string              # 1–3 paragraphs: situation requiring a decision
decision: string             # 1–3 paragraphs: what was decided; specific enough to cite
rationale: string            # 1–3 paragraphs: why this choice over alternatives
consequences: string         # 1–3 paragraphs: what follows from this decision
review_trigger: string       # one sentence: condition under which to revisit
```

## Template body

```markdown
# ADR-{{number}}: {{Decision Title}}

**Date:** {{date}}
**Status:** Accepted
**Module Build:** {{Module Build Name}}

---

## Context

{{One to three paragraphs describing the situation that requires a decision. What is the problem? What are the constraints? What design alternatives were considered? Reference the relevant Gherkin scenarios or Must Have items that surface this decision.}}

## Decision

{{One to three paragraphs stating the decision clearly and unambiguously. Be specific enough that a developer could identify the specific function, algorithm, or parameter this governs. "Use JWT" fails the citability test; "The `authenticate()` function must use RS256-signed JWTs with a 1-hour expiry, stored in an HttpOnly cookie" passes.}}

## Rationale

{{One to three paragraphs explaining why this decision was made over the alternatives. What tradeoffs were accepted? Why is this approach correct for this Module Build? If the decision was made by the human team, state that.}}

## Consequences

{{One to three paragraphs describing what follows from this decision. What becomes easier? What becomes harder? What new constraints does this impose on the Coding Agent? What other requirements or ADRs are affected?}}

## Review Trigger

{{One sentence: the condition under which this decision should be revisited. Be concrete — name the event or metric that would trigger a review.}}
```

## Example

```markdown
# ADR-001: OAuth Token Storage in PostgreSQL with Proactive Refresh

**Date:** 2026-05-16
**Status:** Accepted
**Module Build:** Insight Membership Data Pipeline

---

## Context

The Insight Membership Data Pipeline service must maintain a live OAuth 2.0 connection to one or more Xero organisations per user. This requires storing access tokens and refresh tokens persistently and refreshing them before they expire. Two storage options were considered: (1) PostgreSQL (the existing data store for this Module Build), and (2) an external secrets manager such as AWS Secrets Manager or HashiCorp Vault.

Two refresh trigger strategies were also considered: (1) proactive refresh — check token expiry on each API call and refresh if less than 5 minutes remain; (2) reactive refresh — attempt the API call, catch a 401 Unauthorized response, and then refresh.

This decision must be captured as an ADR because the Coding Agent's implementation of the `getValidAccessToken()` function depends on knowing both the storage location and the refresh trigger, and the two choices interact.

## Decision

OAuth tokens (access token, refresh token, token expiry timestamp) are stored in the `xero_connections` table in PostgreSQL. The `getValidAccessToken(organisationId: string)` function in `src/auth/xeroAuth.ts` must implement proactive refresh: before returning the access token, it checks whether the token will expire within 5 minutes (`token_expiry - now() < 5 minutes`). If so, it calls the Xero token refresh endpoint, updates the `xero_connections` record, and returns the new access token. The 5-minute proactive window is not configurable at runtime.

## Rationale

PostgreSQL is the only persistent storage layer in scope for this Module Build (Working Brief, Section 4; Scope Document W-01 excludes additional infrastructure). Using an external secrets manager would require provisioning out-of-scope infrastructure on Railway.

Proactive refresh was chosen over reactive refresh because the Xero integration module is event-driven: a webhook event triggers invoice retrieval, and a reactive 401 during retrieval would require an additional round-trip that adds latency and complexity. Proactive refresh ensures a valid token is always available at the point of use. The 5-minute window provides margin for network latency without being so long that it causes unnecessary refresh calls.

## Consequences

1. The `xero_connections` table must include the fields `access_token` (encrypted), `refresh_token` (encrypted), `token_expiry` (timestamp), and `organisation_id` (foreign key to the organisations table). See data dictionary for field specifications.
2. Tokens are stored encrypted at rest; the encryption key is an environment variable (`XERO_TOKEN_ENCRYPTION_KEY`). This is a Must Have security constraint.
3. The `getValidAccessToken()` function is the single point of access for Xero API calls. No other function in the codebase may read tokens directly from the database.
4. If the Xero refresh endpoint returns an error (e.g., the user has revoked access), the `xero_connections` record must be marked as `disconnected` and the error must be logged with the `organisation_id` and timestamp.

## Review Trigger

Revisit if Xero changes its token expiry policy to less than 10 minutes, making the 5-minute proactive window insufficient, or if a secrets manager becomes a confirmed Module Build requirement.
```

## Notes for the maintaining agent

1. **The citability test governs.** Before finalising an ADR, ask: could a developer cite this ADR against a specific function, class, or parameter? If the ADR is too vague to cite — "use PostgreSQL for storage" without naming the table or function — it fails the test and must be revised by the Requirements Coaching Agent.

2. **The Module Build Coach does not create ADRs.** ADRs are produced by the Requirements Coaching Agent during requirements sessions. The Module Build Coach may request an ADR be produced, but does not author it.

3. **Status field discipline.** When an ADR is superseded, update its status to "Superseded by ADR-XXX" immediately. The new ADR's Context section must reference the superseded ADR. Never delete superseded ADRs.

4. **Build-phase notes are permitted.** If the Coding Agent discovers a consequence the ADR did not anticipate, the Module Build Coach may add a "Build-phase note" to the Consequences section. This does not change the Decision or Rationale. If the build-phase discovery suggests the Decision was wrong, trigger the requirements reopening protocol.

5. **Sequential numbering within the Module Build.** ADR-001, ADR-002, etc. Do not reuse numbers. Programme-level decisions use PADR-XXX (see `templates/programme_adr.md`).
