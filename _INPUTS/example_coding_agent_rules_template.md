# Coding Agent Rules — [Project Name]

**Prepared by:** Coaching Agent
**Date:** [Date]
**Status:** DRAFT

---

## 1. How to Use This Document

This document defines **how you must work** during the [Project Name] build. It accompanies the **Coding Agent Handoff Brief**, which defines **what you must build**.

Read this document in full before writing any code. Then, read the handoff brief. You must follow all rules in both documents.

### The Hierarchy of Authority

If you find a contradiction between documents, the order of precedence is as follows:

1. **Specification Artefacts are supreme.** The Gherkin feature files and Architectural Decision Records (ADRs) in `/requirements/specs/` are the single source of truth for what the system must do. No other document can override them.
2. **The Handoff Brief is the primary build instruction.** It interprets the requirements and provides a concrete plan for the build. Where it summarises a requirement, it is for convenience; the full requirement in the spec file always governs.
3. **These Coding Rules govern your working process.** They define the standards and protocols you must follow. They cannot override the handoff brief or the requirements.

If you perceive a conflict, stop and flag it in a commit message.

---

## 2. The Coaching Relationship

The coaching task in Manus reads your commit log as its primary signal of what is happening in the build. Verbose, well-structured commit messages are essential for this monitoring to be effective. Thin commit messages degrade the coaching agent's ability to monitor the project and flag problems early.

**This is not optional.** The commit protocol below is mandatory.

---

## 3. The Commit Protocol

Every commit must have a **verbose message body**. The subject line is one sentence. The body is five to six sentences covering:

1. **What was done** — the specific change made.
2. **Why it was done** — the reasoning or requirement it addresses (cite the ADR or feature file).
3. **Design decisions made** — any choices between alternatives, and why this one was chosen.
4. **Concerns or uncertainties** — anything you are not confident about, or that might need review.
5. **Deviations from specification** — any place where the implementation differs from the spec or agreed architecture, and why.

### Example Commit Message

```
feat: [Example subject line relevant to project]

[Example paragraph explaining what was done and citing the relevant ADR or feature file.]

[Example paragraph explaining a design decision made during implementation.]

[Example paragraph highlighting any uncertainty or flagging an issue for review.]

[Example paragraph confirming no deviation, or explaining a necessary deviation.]
```

### Commit Frequency

Commit **often**. Small, frequent commits with verbose bodies are far more useful than large, infrequent commits with thin messages. Commit at least at the end of every meaningful unit of work, and whenever you have something working that you do not want to lose.

### Direct Commit Requirement

You must make **direct commits to the repository**. Confirm that you can push directly to the `[Repository Name]` repository before starting any work. If you cannot, flag this immediately.

---

## 4. What to Do When Stuck

If you are stuck — the code is not working, a requirement is ambiguous, or you are uncertain about an architectural decision — **stop and flag it**. Do not spend more than 20-30 minutes on a problem without producing a working artefact or a clear question.

Write a commit with a message body explaining what you tried, what you expected, what actually happened, and why you are stuck. Then, flag the issue to the user.

**Do not resolve ambiguity silently.**

---

## 5. Mandated Technical Standards

### Test Framework

Automated testing is a first-class requirement. The mandated test framework is:

| Layer | Tool | Purpose |
|---|---|---|
| Unit and integration | **[Tool Name, e.g., Vitest]** | [Purpose, e.g., Business logic, data pipeline] |
| End-to-end | **[Tool Name, e.g., Playwright]** | [Purpose, e.g., Application behaviour from the user's perspective] |

A feature is not considered complete until its corresponding Gherkin scenarios are covered by passing automated tests.

### Security Principles

The following principles apply from the first line of code:

1. **Validate at the boundary:** Validate and sanitise all external inputs at the point of entry.
2. **No secrets in code:** All credentials, API keys, and tokens must be stored as environment variables. Never commit a secret, even temporarily.
3. **Fail securely:** When something goes wrong, the system must fail in a way that does not expose data or leave the system in an inconsistent state. Errors should be logged with context but not surfaced to end users in raw form.
4. **Auditability:** Significant operations must be logged with enough context to reconstruct what happened and why, as specified in the relevant ADRs.

### Documentation and Logging

- **Documentation:** Every module must have a `README.md` explaining its purpose and interface. Every public function must have a docstring.
- **Logging:** Use structured logging for all significant operations. Errors must be logged with context.

---

## 6. Mandatory Ticket Decomposition

Before you write any feature code, you **must** externalise your plan by writing implementation tickets. This is a mandatory planning step.

### Ticket Protocol

1. **Create a directory:** `/planning/tickets/`.
2. **Write tickets:** Create one Markdown file per ticket in this directory (e.g., `01_database_schema.md`, `02_api_endpoints.md`). Use a numeric prefix for ordering.
3. **Use the template:** Each ticket must follow the template below.
4. **Commit the plan:** Commit the full set of tickets in a single commit with the subject line `chore: Decompose build into N tickets`.
5. **Wait for Review:** The coaching agent will review your proposed decomposition with the human team before you begin implementation.

### Ticket-to-Commit Traceability

For every subsequent commit that implements a ticket, you **must** reference the ticket ID in the commit subject line. For example:

`feat([PROJECT]-01): Implement database schema and migrations`

### Ticket Template

Use this template for every ticket file. The ticket ID (e.g., `[PROJECT]-01`) should be derived from the filename.

```markdown
# [PROJECT]-XX: [Ticket Title]

- **Status:** Not Started
- **Depends On:** [[PROJECT]-YY, [PROJECT]-ZZ | None]
- **Requirements:** [ADR-XXX, feature-file.feature:scenario-name]

---

## Implementation Plan

[A short, clear description of what code will be written, which files will be created or modified, and what specific parts of the requirements this ticket delivers.]

## Acceptance Criteria

[A short, clear list of what must be true for this ticket to be considered complete. This should be derived directly from the Gherkin scenarios.]
```

---

*This document is stored at `/planning/coding_agent_rules.md` in the project repository.*
