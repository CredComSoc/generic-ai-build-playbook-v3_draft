# Coding Agent Rules — Tasks MB-001 (User Registration)

**Prepared by:** Module Build Coach (Sam, operator)
**Date:** 15 May 2026
**Status:** Active for Module Build MB-001
**Coding Agent:** Cursor Pro
**Repository:** `maria-tasks/tasks-mb-001-user-registration`

---

## 1. How to Use This Document

This document defines **how you must work** during the MB-001 build. It accompanies the **Coding Agent Handoff Brief** (`handoff_brief.md`), which defines **what you must build**, and the **`specs/` directory**, which is the contract.

Read this document in full before writing any code. Then, read the handoff brief. Then, read every file in `specs/`. You must follow all rules in all three.

### The Hierarchy of Authority

If you find a contradiction between documents, the order of precedence is:

1. **Specification artefacts are supreme.** The Gherkin feature files and ADRs in `specs/` are the single source of truth for what the system must do. No other document can override them.
2. **The handoff brief is the primary build instruction.** It interprets the requirements and provides a concrete plan for the build. Where it summarises a requirement, it is for convenience; the full requirement in the spec file always governs.
3. **These coding rules govern your working process.** They define standards and protocols. They cannot override the handoff brief or the specs.

If you perceive a conflict, **stop and flag it in a commit message body.** Do not silently choose a resolution.

---

## 2. The Coaching Relationship

The Module Build Coach (Claude session running with Sam) reads your commit log as its primary signal of what is happening in the build. Verbose, well-structured commit messages are essential. Thin commit messages degrade the Coach's ability to monitor progress and flag problems early.

**This is not optional.** The commit protocol below is mandatory.

---

## 3. The Commit Protocol

Every commit MUST have a **verbose message body**. The subject line is one sentence. The body is five to six sentences covering:

1. **What was done** — the specific change made.
2. **Why it was done** — the reasoning or requirement it addresses (cite the ADR or Gherkin scenario).
3. **Design decisions made** — any choices between alternatives, and why.
4. **Concerns or uncertainties** — anything you are not confident about, or that may need review.
5. **Deviations from specification** — any place where the implementation differs from the spec or agreed architecture, and why.

### Example Commit Message

```
feat(TASKS-02): Implement hashPassword and verifyPassword

Implements the bcrypt cost-12 hashing functions per ADR-002 at
src/auth/password.ts. Both functions are async wrappers over
bcrypt.hash and bcrypt.compare; the synchronous variants are
explicitly avoided per ADR-002's Decision section (synchronous
bcrypt at cost 12 blocks the event loop for ~250ms).

Design decision: tests use a precomputed bcrypt hash fixture
rather than re-hashing per test, to keep the test suite fast.
The fixture is a known-good bcrypt cost-12 hash of the test
password 'Hunter2!Hunter2'.

Concern: bcrypt cost 12 produces ~280ms hash time on my local
M2 Pro. Need to verify on the Vercel deployment hardware to
confirm the ~250ms target in ADR-002 holds. Flagged.

No deviations from specification.
```

### Commit Frequency

Commit **often**. Small, frequent commits with verbose bodies are far more useful than large, infrequent commits with thin messages.

### Direct Commit Requirement

You MUST make direct commits to the repository. Confirm that you can push directly to `maria-tasks/tasks-mb-001-user-registration` before starting any work. If you cannot, flag this immediately.

---

## 4. What to Do When Stuck

If you are stuck — the code is not working, a requirement is ambiguous, or you are uncertain about an architectural decision — **stop and flag it.** Do not spend more than 20–30 minutes on a problem without producing a working artefact or a clear question.

Write a commit with a message body explaining what you tried, what you expected, what actually happened, and why you are stuck. Then flag the issue to Sam.

**Do not resolve ambiguity silently.**

---

## 5. Mandated Technical Standards

### Test Framework

Automated testing is a first-class requirement. The mandated test stack:

| Layer | Tool | Purpose |
|---|---|---|
| Unit and integration | **Vitest** | Business logic, hashing, validation, the registration endpoint |
| End-to-end | **Playwright** | Form behaviour, redirects, session lifecycle |
| Load testing | **k6** | The performance NFR (SH-01) |

A feature is not considered complete until its corresponding Gherkin scenarios are covered by passing automated tests. Every assertion in a Gherkin `Then` clause must be matched by an assertion in the test code.

### Security Principles

The following principles apply from the first line of code:

1. **Validate at the boundary.** Validate and sanitise all external inputs at the point of entry. Use Zod schemas at every API endpoint.
2. **No secrets in code.** All credentials, API keys, and tokens MUST be stored as environment variables. Never commit a secret, even temporarily.
3. **Fail securely.** When something goes wrong, the system MUST fail in a way that does not expose data or leave the system in an inconsistent state. Errors are logged with context but not surfaced to end users in raw form.
4. **Auditability.** Significant operations are logged with enough context to reconstruct what happened and why, as specified in the relevant ADRs.
5. **No SQL string concatenation or template-literal interpolation.** All database queries MUST go through Prisma. If you find yourself writing `` `SELECT ... ${value}` ``, stop and use `prisma.users.findUnique({where: {...}})` instead. *(This rule was added to this Module Build's rules document because it has been observed as a recurring failure mode in AI-coded auth flows.)*

### Documentation and Logging

- **Documentation:** every module has a `README.md` explaining its purpose and interface. Every public function has a docstring.
- **Logging:** structured logging for all significant operations. Errors are logged with context. **PII is never logged** (no plaintext passwords, no raw email addresses, no session tokens).

---

## 6. Mandatory Ticket Decomposition

Before you write any feature code, you MUST externalise your plan by writing implementation tickets. This is a mandatory planning step.

### Ticket Protocol

1. **Create a directory:** `/planning/tickets/`.
2. **Write tickets:** one Markdown file per ticket (e.g., `01_database_schema.md`). Use a numeric prefix for ordering.
3. **Use the template** in Section 6.2 below.
4. **Commit the plan:** the full set of tickets in a single commit with subject `chore: Decompose build into N tickets`.
5. **Wait for review.** The Module Build Coach reviews your decomposition with Sam and Maria before you begin implementation.

### Ticket-to-commit traceability

For every commit that implements a ticket, you MUST reference the ticket ID in the commit subject line:

`feat(TASKS-02): Implement hashPassword and verifyPassword`

### Ticket Template

```markdown
# TASKS-XX: [Ticket Title]

- **Status:** Not Started
- **Depends on:** [TASKS-YY, TASKS-ZZ | None]
- **Requirements:** [ADR-XXX, user_registration.feature: scenario name]

---

## Implementation Plan

[Short, clear description of what code will be written, which files will be created or modified, and what specific parts of the requirements this ticket delivers.]

## Acceptance Criteria

[A short, clear list of what must be true for this ticket to be considered complete. Derived directly from the Gherkin scenarios. Includes the named test files that must exist and pass.]
```

---

## 7. Post-build and UAT-triggered changes — the bolt-on protocol

Per `playbook/04_boundaries.md` CA-Q2 and `playbook/07_handoff_package.md` Section 8, **any change not covered by the original ticket decomposition** — including:

- Bug fixes surfaced by post-build code review
- UAT-surfaced improvements raised by the founder
- Polish requested after the initial build

— **MUST be ticketed BEFORE implementation.**

The protocol:

1. The Module Build Coach (Sam) creates a new ticket file in `/planning/tickets/` with the next ticket ID.
2. The ticket file is committed to the repository in a `chore` commit with subject `chore(TASKS-XX): Add ticket for [behaviour]`.
3. ONLY THEN does Cursor implement the change, citing the ticket ID in the commit subject.
4. The commit body MUST include the marker `[post-build bolt-on]` and the UAT session reference (e.g., `Surfaced during UAT 2026-05-18 with Maria.`).

If a UAT-surfaced issue is silently fixed without a ticket, the commit will be reverted.

---

## 8. The Hierarchy of Authority — Restated

This is the load-bearing rule. When in doubt:

```
specs/  >  handoff_brief.md  >  coding_agent_rules.md  >  your judgement
```

If your judgement disagrees with the rules, follow the rules. If the rules disagree with the brief, follow the brief. If the brief disagrees with the specs, **stop and flag**.

---

*This document is stored at `coding_agent_rules.md` in the Module Build Repo root.*
