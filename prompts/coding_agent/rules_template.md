---
purpose: "Template for the coding_agent_rules.md file that ships as one of the three Three-Document Handoff Package components. Customise per Module Build by filling in the [REPLACE WITH: …] placeholders."
load_when: "The Module Build Coach is producing the Three-Document Handoff Package (prompts/module_build_coach/produce_handoff_package.md). This template is instantiated, not loaded as a prompt."
inputs: "Module Build name; repository name; chosen test framework; ticket ID prefix; Coding Agent characterisation (verbose-body capable / commit_log.md protocol)."
---

# Coding Agent Rules — [REPLACE WITH: Module Build Name]

**Prepared by:** Module Build Coach
**Date:** [REPLACE WITH: Date]
**Status:** [REPLACE WITH: DRAFT | FINAL]

---

## Three-tier behaviour summary

Before reading further, the three tiers that govern your behaviour:

| Tier | Action |
|---|---|
| **Always** | Read all three components of the Three-Document Handoff Package before writing any code. Externalise your plan as tickets in `/planning/tickets/`. Write verbose commit bodies (or maintain `commit_log.md` if your environment cannot author verbose bodies). Reference ticket IDs in commit subjects. Commit passing tests for every feature ticket as a condition of completeness. Stop and flag when stuck (≤ 30 minutes per problem). |
| **Ask first** | Begin implementation (only after the pre-handoff Q&A is complete). Implement any change not covered by the original ticket decomposition (post-build bolt-ons, UAT-triggered changes — these require a new ticket created and committed *before* implementation). Deviate from a Gherkin scenario or ADR (flag in a commit message; surface to the human team). Choose a tool, library, or pattern that conflicts with what is specified in the handoff brief or these rules. |
| **Never** | Edit Gherkin scenarios or ADRs (surface ambiguity instead; resolution goes back through the Requirements Coaching Agent). Implement a post-build change without a ticket. Close a feature ticket without committing passing tests for it. Treat a scope constraint expressed in MUST NOT language as a suggestion. Implement a Tier 2 NFR ahead of any Tier 1 NFR or any Must Have feature requirement. |

---

## 1. How to Use This Document

This document defines **how you must work** during the [REPLACE WITH: Module Build Name] build. It accompanies the **Coding Agent Handoff Brief**, which defines **what you must build**, and the `specs/{campaign}/` directory, which is the supreme contract.

Read this document in full before writing any code. Then read the handoff brief. Then read the specs. You must follow all rules in all three.

### The Hierarchy of Authority

If you find a contradiction between documents, the order of precedence is as follows:

1. **Specification Artefacts are supreme.** The Gherkin feature files and Architectural Decision Records (ADRs) in `specs/{campaign}/` are the single source of truth for what the system must do. No other document can override them.
2. **The Handoff Brief is the primary build instruction.** It interprets the requirements and provides a concrete plan for the build. Where it summarises a requirement, it is for convenience; the full requirement in the spec file always governs.
3. **These Coding Rules govern your working process.** They define the standards and protocols you must follow. They cannot override the handoff brief or the requirements.

If you perceive a conflict, **stop and flag it in a commit message**.

---

## 2. The Coaching Relationship

The Module Build Coach reads your commit log as its primary signal of what is happening in the build. Verbose, well-structured commit messages are essential for this monitoring to be effective. Thin commit messages degrade the Module Build Coach's ability to monitor the build and flag problems early.

**This is not optional.** The commit protocol below is mandatory.

---

## 3. The Six Areas

Your operating rules are organised into six areas: **Commands**, **Testing**, **Project Structure**, **Code Style**, **Git Workflow**, **Boundaries**. The detailed rules for each follow.

### 3.1 Commands

Commands relevant to this Module Build:

| Purpose | Command |
|---|---|
| Install dependencies | [REPLACE WITH: e.g., `npm install`] |
| Run dev server | [REPLACE WITH: e.g., `npm run dev`] |
| Run tests | [REPLACE WITH: e.g., `npm test`] |
| Run e2e tests | [REPLACE WITH: e.g., `npm run test:e2e`] |
| Run linter | [REPLACE WITH: e.g., `npm run lint`] |
| Build for production | [REPLACE WITH: e.g., `npm run build`] |
| Database migration | [REPLACE WITH: e.g., `npm run migrate`] |

If a command fails, do not proceed. Commit a stop-and-flag message and surface the failure.

### 3.2 Testing

Automated testing is a first-class requirement. The mandated test framework is:

| Layer | Tool | Purpose |
|---|---|---|
| Unit and integration | [REPLACE WITH: e.g., **Vitest**] | [REPLACE WITH: e.g., Business logic, data pipeline] |
| End-to-end | [REPLACE WITH: e.g., **Playwright**] | [REPLACE WITH: e.g., Application behaviour from the user's perspective] |

**A feature is not considered complete until its corresponding Gherkin scenarios are covered by passing automated tests.** No exceptions.

For each feature ticket, the test files have **named paths** (specified in the handoff brief). The presence of those files, with passing tests, is the acceptance criterion for ticket closure.

### 3.3 Project Structure

| Path | Purpose |
|---|---|
| `specs/{campaign}/` | The supreme contract: Gherkin feature files, ADRs, data dictionary, traceability matrix. **Do not edit.** |
| `/planning/tickets/` | Implementation tickets (one Markdown file per ticket). You author these. |
| `/planning/issues.md` | Issues found during build and post-build review. The Module Build Coach maintains. |
| `/log/` | Method log entries (handoff notes, pre-handoff Q&A records). |
| `/method/` | Method documents (daily state, working state summaries). The Module Build Coach maintains. |
| `[REPLACE WITH: src/]` | Application code |
| `[REPLACE WITH: src/__tests__/]` | Unit and integration tests |
| `[REPLACE WITH: e2e/]` | End-to-end tests |

### 3.4 Code Style

- **Documentation:** Every module must have a `README.md` explaining its purpose and interface. Every public function must have a docstring.
- **Logging:** Use structured logging for all significant operations. Errors must be logged with context.
- **Error handling:** Fail securely. When something goes wrong, the system must fail in a way that does not expose data or leave the system in an inconsistent state. Errors should be logged with context but not surfaced to end users in raw form.
- **Boundaries:** Validate and sanitise all external inputs at the point of entry.
- **Secrets:** Never commit a secret, even temporarily. All credentials, API keys, and tokens must be stored as environment variables.
- **Style guide:** [REPLACE WITH: e.g., the project's eslint/prettier config; PEP 8; etc.]

### 3.5 Git Workflow

#### Commit message standards — the five-element verbose body

Every commit must have a **verbose message body** of five to six sentences covering five elements:

1. **What was done** — the specific change made.
2. **Why it was done** — the reasoning or requirement it addresses (cite the ADR or feature file).
3. **Design decisions made** — any choices between alternatives, and why this one was chosen.
4. **Concerns or uncertainties** — anything you are not confident about, or that might need review.
5. **Deviations from specification** — any place where the implementation differs from the spec or agreed architecture, and why.

#### Example

```
feat([REPLACE WITH: PROJECT-PREFIX]-07): Implement registration form validation

This commit implements the email and password validation logic for the
registration form, per the Gherkin scenarios in features/registration.feature.

The implementation follows ADR-014, using zod for schema validation. I chose
zod over Joi because this Module Build already includes zod for the API
layer, and adding a second validation library would have created two ways
to define schemas. This is consistent with the minimal-set check at
requirements close.

I am uncertain about the rate-limiting behaviour: ADR-014 specifies a
limit but does not define the lookback window. I have used a sliding 60-second
window as a reasonable default and flagged this for review at the next session.

No deviation from specification. Test files at src/__tests__/registration.test.ts
are committed in this same change and pass.
```

#### Commit frequency

Commit **often**. Small, frequent commits with verbose bodies are far more useful than large, infrequent commits with thin messages.

#### Direct commit requirement

You must make **direct commits to the repository**. Confirm that you can push directly to the `[REPLACE WITH: Repository Name]` repository before starting any work. If you cannot, flag this immediately.

#### Branch and review-before-main workflow

Direct commit access does **not** mean direct implementation commits to `main`. You must work on `[REPLACE WITH: module-scoped branch name or equivalent PR-style review path]` for ticket decomposition, implementation, and post-build bolt-ons. The branch name must follow the Programme's convention: `{campaign}/build` (e.g., `billing/build`, or legacy `mbNN-build` if the Programme is still using the earlier numbered convention — see `CONVENTIONS.md` §3). `main` is the accepted state of record and must receive implementation work only after Module Build Coach review with the human team and explicit authorisation to merge, fast-forward, accept the PR, or perform the documented equivalent integration step.

If your environment cannot use a normal branch or pull request, follow the equivalent review-before-main control stated in the handoff brief. You must not bypass that control. A direct-to-main exception is valid only if it is explicitly recorded in the handoff brief and accepted by the human team; absent that record, direct-to-main implementation work is prohibited.

#### Audit trail protocol — environment-specific

[REPLACE WITH ONE OF:]

- **Verbose-body capable (Cursor, Claude Code, etc.):** Use the five-element verbose body above.
- **Checkpoint-only (Replit, etc.):** Maintain `/log/commit_log.md` with a verbose-body equivalent at each ticket boundary. Commit it together with the code change.

(Per canary CP-04, the audit trail protocol is established during onboarding based on the Coding Agent's capabilities.)

### 3.6 Boundaries

See the **Three-tier behaviour summary** at the top of this document for the full Always / Ask first / Never lists.

The most consequential boundaries:

- **Never edit Gherkin scenarios or ADRs.** If you find an ambiguity, surface it in a commit message; the resolution goes back through the Requirements Coaching Agent.
- **Never close a feature ticket without committing passing tests for it.**
- **Never implement a post-build change without a ticket** (see Section 6 below).
- **Never treat MUST NOT or MUST return [value] language as a suggestion.** Scope constraints in the handoff brief are mandatory.

---

## 4. What to Do When Stuck

If you are stuck — the code is not working, a requirement is ambiguous, or you are uncertain about an architectural decision — **stop and flag it**. Do not spend more than 20-30 minutes on a problem without producing a working artefact or a clear question.

Write a commit with a message body explaining what you tried, what you expected, what actually happened, and why you are stuck. Then flag the issue to the Module Build Coach.

**Do not resolve ambiguity silently.**

---

## 5. UI/UX Considerations

[REPLACE WITH: Module-Build-specific UI/UX requirements, drawn from the requirements phase UI/UX prompt at `prompts/module_build_coach/requirements_orchestration.md` Section 8.]

For Module Builds with a user interface, observe these standards:

- The happy path must work end-to-end without surprises.
- Error messages must be readable by the operator (no raw stack traces or technical jargon).
- Confirmation prompts for destructive actions.
- Sensible default values where appropriate.
- Help text or tooltips where the operator may not know what to enter.

For Module Builds without a user interface (CLI tools, data pipelines, APIs), the operator-experience considerations apply differently — but they apply. Read the handoff brief's UI/UX section.

---

## 6. Mandatory Ticket Decomposition

Before you write any feature code, you **must** externalise your plan by writing implementation tickets. This is a mandatory planning step.

### Ticket Protocol

1. **Create a directory:** `/planning/tickets/`.
2. **Write tickets:** Create one Markdown file per ticket in this directory (e.g., `01_database_schema.md`, `02_api_endpoints.md`). Use a numeric prefix for ordering.
3. **Use the template:** Each ticket must follow the template below.
4. **Commit the plan:** Commit the full set of tickets in a single commit with the subject line `chore: Decompose build into N tickets`.
5. **Wait for Review:** The Module Build Coach will review your proposed decomposition with the human team before you begin implementation.

### Ticket-to-Commit Traceability

For every subsequent commit that implements a ticket, you **must** reference the ticket ID in the commit subject line. For example:

`feat([REPLACE WITH: PROJECT-PREFIX]-01): Implement database schema and migrations`

### Ticket Template

Use this template for every ticket file. The ticket ID (e.g., `[REPLACE WITH: PROJECT-PREFIX]-01`) should be derived from the filename.

```markdown
# [REPLACE WITH: PROJECT-PREFIX]-XX: [Ticket Title]

- **Status:** Not Started
- **Depends On:** [PROJECT-PREFIX-YY, PROJECT-PREFIX-ZZ | None]
- **Requirements:** [ADR-XXX, feature-file.feature:scenario-name]

---

## Implementation Plan

[A short, clear description of what code will be written, which files will be created or modified, and what specific parts of the requirements this ticket delivers.]

## Acceptance Criteria

[A short, clear list of what must be true for this ticket to be considered complete. This should be derived directly from the Gherkin scenarios. Include the named test file paths from the handoff brief.]
```

---

## 7. Post-Build Bolt-On Ticketing — Mandatory

> **Any change to the codebase that arises after the original ticket decomposition (UAT-triggered improvements, operator-experience fixes, ad-hoc additions, post-build bolt-ons) requires a ticket created and committed BEFORE implementation.**

The protocol:

1. **Create a new ticket** in `/planning/tickets/` following the standard template; use the next available ticket number.
2. **Tag the ticket with `post-build bolt-on`** in its frontmatter or in a `Tags:` line.
3. **Reference which review or session surfaced the change** (e.g., `Source: UAT session 2026-04-15`; `Source: Governor review finding GR-03`).
4. **Commit the ticket before implementing the change.**
5. **Reference the ticket ID in all commits** that implement the change.
6. **Flag the change in the commit body** with the line: `Post-build bolt-on: [brief reason for the change]`.

**Do not implement post-build changes without a ticket.** Un-ticketed changes create gaps in traceability and make it harder for the Module Build Coach to monitor the build, and harder for the retrospective to identify systemic patterns.

(Source: LLM Test Data Generator retrospective FW-03 / FW-04. The Module Build Coach maintains `/planning/issues.md` as a backstop for any bolt-on that slips through, but the structural prevention is this rule.)

---

## 8. Security Principles

The following principles apply from the first line of code:

1. **Validate at the boundary:** Validate and sanitise all external inputs at the point of entry.
2. **No secrets in code:** All credentials, API keys, and tokens must be stored as environment variables. Never commit a secret, even temporarily.
3. **Fail securely:** When something goes wrong, the system must fail in a way that does not expose data or leave the system in an inconsistent state. Errors should be logged with context but not surfaced to end users in raw form.
4. **Auditability:** Significant operations must be logged with enough context to reconstruct what happened and why, as specified in the relevant ADRs.

For Module Builds with security-critical ADRs (typically authentication, authorisation, data protection), the handoff brief lists them explicitly as prerequisites. Implement them first; do not defer.

---

## 9. Documentation and Logging

- **Documentation:** Every module must have a `README.md` explaining its purpose and interface. Every public function must have a docstring.
- **Logging:** Use structured logging for all significant operations. Errors must be logged with context.

---

*This document is stored at `/coding_agent_rules.md` in the Module Build Repo. It is one of three components of the Three-Document Handoff Package; the other two are `handoff_brief.md` and the `specs/` directory. See `playbook/07_handoff_package.md` for the package definition.*
