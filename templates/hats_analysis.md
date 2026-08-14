# Six Thinking Hats Analysis

## Purpose

The Hats Analysis is the Stage 3 output of Programme bootstrapping. The Programme Coach guides the operator and founder through De Bono's Six Thinking Hats applied to the Programme as it has emerged from the Stage 1 and Stage 2 outputs. The Hats structure forces the team to examine the Programme from six distinct perspectives — facts, intuition, risks, benefits, creativity, and process — in sequence, preventing the conversation from being dominated by any single perspective. The output is a deliberation document, not a list of observations: every risk is acknowledged with a named mitigation, and the Blue Hat produces both reframings and concrete next steps. The Hats analysis is a precursor to the Stage 4 Foundation Pack assembly; it is not a terminal artefact.

## When to create / When to update

**Create:** Once, after the Stage 2 thematic analysis paper has been reviewed and discussed by the human team. File at `programme/bootstrap/hats_analysis.md`.

**Update:** Not updated after Stage 4 begins. If the Programme is re-bootstrapped, a new Hats analysis is produced for the re-bootstrapping scope.

## Schema

```yaml
title: string                    # e.g. "Six Thinking Hats: Local Loop Insight Membership Programme"
question_under_consideration: string  # the framed question the Hats analysis addresses
hats_used: six | four-subset     # six = all hats; four-subset = operator's discretion
participants: [string]           # who participated in the deliberation
date: ISO-8601
hat_summary:                     # one-line summary of each hat's main observation
  white: string
  red: string
  black: string
  yellow: string
  green: string
  blue: string
next_step_offered: string        # the closing offer to take the analysis into a concrete proposal
```

## Template body

The body follows the structure of the operational exemplar verbatim. One section per hat, in order White → Red → Black → Yellow → Green → Blue. Black Hat concerns receive embedded responses. Blue Hat produces both reframings and explicit next steps.

```markdown
# {{Title}}

**Question under consideration:** {{The framed question this Hats analysis addresses}}
**Date:** {{date}}
**Participants:** {{Names}}
**Hats used:** {{Six | Four-subset (White / Black / Yellow / Blue)}}

---

## White Hat — Facts and Information

*What we know; what we do not know; what data informs the decision.*

- {{Fact or known constraint 1}}
- {{Fact or known constraint 2}}
- {{What we do not yet know that we need to know}}

---

## Red Hat — Intuition and Feelings

*Gut reactions; emotional resonance; unease. No justification required.*

- {{Positive intuition or excitement about the Programme}}
- {{Unease or concern — stated honestly, without argument}}
  - {{If a mitigation exists for the unease, note it as an embedded response}}
- {{Fear or risk that is more felt than proven}}
  - {{Concrete mitigation or reframe, if available}}

---

## Black Hat — Caution, Risks, and Constraints

*Risks, downsides, failure modes, what could go wrong.*

- {{Risk 1 — specific and grounded}}
  - *{{Embedded response: acknowledgement of the risk + named mitigation or reframe. Every Black Hat concern must receive a response. The response may be "this risk is real and we accept it" — but it must be named.}}*
- {{Risk 2}}
  - *{{Embedded response}}*
- {{Risk 3}}
  - *{{Embedded response}}*

---

## Yellow Hat — Optimism, Benefits, and Upside

*What could go right; the case for proceeding; opportunities.*

- {{Benefit 1 — grounded in the Programme's actual position, not wishful thinking}}
- {{Benefit 2}}
- {{Opportunity that the Programme is well-placed to capture}}

---

## Green Hat — Creativity, Alternatives, and Ideas

*Variations, creative extensions, alternative framings, on-ramp approaches.*

- {{Creative idea or alternative approach 1}}
- {{Creative idea 2}}
- {{Alternative framing of the problem or product}}

---

## Blue Hat — Process, Big Picture, and Next Steps

*Sequencing, governance, success metrics, what to do next. Reframings of the question.*

- **Reframing:** {{A reframing of the Programme's core question or strategy that emerges from the Hats analysis — e.g., "this is not a technology decision; it is a trust-building decision"}}
- **Success metrics:** {{Specific, measurable criteria by which the Programme will know it is working}}
- **Prioritisation:** {{What to do first; what to defer}}
- **Governance:** {{Who owns which decisions; when to review}}
- **Next steps:**
  1. {{Concrete next action}}
  2. {{Concrete next action}}

---

{{Closing offer: offer to take the analysis further into a concrete proposal — e.g., a first-module package with specific features, success metrics, and sequencing. The Hats analysis is a precursor to definite action, not a terminal artefact.}}
```

## Example

```markdown
# Six Thinking Hats: Local Loop Insight Membership Programme

**Question under consideration:** Given what we know about the Programme's direction, scope, and constraints, what is the right way to sequence the build, and what risks must we actively manage?
**Date:** 2026-04-30
**Participants:** Tom, Dil, Paul, Yani
**Hats used:** Six

---

## White Hat — Facts and Information

*What we know; what we do not know; what data informs the decision.*

- Yani has demonstrated a working Xero OAuth connector in Codex: connect, disconnect, reconnect, and multi-organisation handling, achieved in three or four prompts.
- Xero has changed its API, pricing, and permissions model since the previous build. AI agents do not have the latest Xero documentation; manual intervention is required to interpret error logs and apply current documentation.
- Xero now requires a paid startup plan; the free developer tier (25 connections) no longer exists. Financial services partner status may offer more favourable terms.
- Xero supports webhooks (callback URLs), enabling event-driven ingestion rather than polling.
- The team has experience with Railway and PostgreSQL from prior Module Builds.
- The auth build-vs-borrow decision is open; it has a cross-ecosystem constraint that a per-Module-Build decision would not respect.
- We do not yet know: Xero partner eligibility outcome; how long the first Module Build will take; whether the two-service architecture (pipeline + front end) can be independently deployed and tested.

---

## Red Hat — Intuition and Feelings

*Gut reactions; emotional resonance; unease.*

- There is a strong positive feeling that the Programme is ready to build. The period of architectural uncertainty feels resolved; the mood is readiness.
- There is excitement about Yani's Xero demo — it de-risked a piece of the build that previously felt risky.
- There is a mild unease about the auth decision being open. Starting to build without a committed auth strategy feels uncomfortable, even if auth is not in the first Module Build.
  - The team agreed to address auth before any Module Build with a user-facing login flow is authorised. This mitigates the unease.
- There is a deeper unease about the API dependency risk: if Xero changes its API again during the build, it could invalidate significant work. This is not theoretical — it has happened before.
  - The agreed mitigation is to have a developer (Yani or Paul) present during any Xero integration work, not just for code review but to interpret current documentation.

---

## Black Hat — Caution, Risks, and Constraints

*Risks, downsides, failure modes.*

- **Xero API drift:** Xero's API, pricing, and permissions model has already changed significantly since the previous build. AI agents cannot be expected to know the current state of a third-party service.
  - *Mitigation: Yani or Paul present during all Xero integration work; dedicated monitoring mailbox for Xero API announcements; treat Xero API changes as a cost-of-sales line item, not a one-off overhead.*
- **Auth strategy deferred too long:** If the auth decision is not made before a Module Build requires user-facing login, the Module Build will be forced to make a per-module auth choice that may not work cross-ecosystem.
  - *Mitigation: Programme ADR on auth strategy is a Must Have before MB-03 (Member Insights Front End) is authorised. Paul's research is the input to that ADR.*
- **Scope creep in the first Module Build:** The data pipeline Module Build is well-scoped, but the team has a history of expanding scope once a Module Build is underway.
  - *Mitigation: The Scope Document's Won't Have list explicitly names graph construction, front end, and QuickBooks connector. The Module Build Coach enforces the MoSCoW boundary.*
- **Xero pricing makes production deployment expensive:** Without financial services partner status, the paid startup plan may be cost-prohibitive at scale.
  - *This risk is real and unresolved. Dil to investigate partner eligibility before the production deployment decision is made. If partner status is unavailable, the commercial model may need to change.*

---

## Yellow Hat — Optimism, Benefits, and Upside

*What could go right; the case for proceeding.*

- The two-service architecture (headless pipeline + query front end) means the first Module Build can be validated in isolation — no dependency on the front end being ready.
- The requirements-first methodology means the first Module Build's scope is locked and testable. A Coding Agent with a complete Three-Document Handoff Package can produce a working pipeline in a single build sprint.
- The canonical schema design (platform-agnostic from the outset) means that adding a QuickBooks connector in a future Module Build will not require schema changes. This is a meaningful long-term risk reduction.
- Yani's Xero demo confirmed that multi-organisation support — previously a known-hard problem — is solvable. This de-risks a key piece of the product-market fit story.
- The team is cohesive, motivated, and has shared context from the bootstrapping sessions. This is a strong starting position.

---

## Green Hat — Creativity, Alternatives, and Ideas

*Variations, creative extensions, alternative framings.*

- Consider a "canary Module Build" for the Xero integration — a small, lower-stakes module (perhaps a simple Xero connection test or a read-only invoice fetch) to validate the coding agent workflow and the Railway deployment before committing to the full pipeline Module Build.
- Design the data pipeline's internal API contract (the interface between the ingestion module and the graph construction module) before the first Module Build is finalised, so that MB-02 can start with a clear interface to build against.
- The "requirements as reusable assets" idea (Dil's NPM-for-requirements concept) is worth exploring as a playbook extension — a library of requirement sets for common patterns (OAuth, webhook receipt, canonical schema) that can be composed and reused across Module Builds.
- Consider a lightweight "onboarding module" for Paul and Yani — a written summary of the requirements coaching process and the Module Build method — so they can contribute meaningfully during build sessions without needing to attend all requirements sessions.

---

## Blue Hat — Process, Big Picture, and Next Steps

*Sequencing, governance, success metrics.*

- **Reframing:** The Hats analysis confirms that the first Module Build (Xero data pipeline) is the right place to start, but the team should treat it as a learning cycle as much as a delivery cycle. The first build's primary output is a working pipeline; its secondary output is a refined understanding of how long a Module Build takes and what the coaching process looks like for Paul and Yani.
- **Success metrics for the first Module Build:**
  - A deployable TypeScript pipeline service that passes all Gherkin scenarios
  - Vitest line coverage greater than 80%
  - Railway staging deployment working
  - Paul and Yani can describe the module's behaviour from the requirements artefacts alone
- **Prioritisation:** Module Build 1 (Xero pipeline) is authorised immediately after Foundation Pack sign-off. Module Build 2 (graph construction) is authorised after MB-01 retrospective and after the auth Programme ADR is produced.
- **Governance:** Auth strategy decision owned by Paul (research) and Tom/Dil (sign-off). Xero partner eligibility owned by Dil. Module Build authorisation owned by Programme Coach.
- **Next steps:**
  1. Tom and Dil: complete Programme Foundation Pack (Working Brief, Scope Document, Domain Glossary, Initial Module Decomposition, VSM Instantiation)
  2. Paul: research auth build-vs-borrow options with cross-ecosystem framing
  3. Dil: investigate Xero financial services partner eligibility
  4. All four: sign off Foundation Pack and authorise Module Build 1

---

If the team would like, the Programme Coach can take this analysis further and produce a concrete Module Build 1 scoping proposal — a draft Working Brief and Scope Document for the Xero data pipeline — ready for the Foundation Pack review session.
```

## Notes for the maintaining agent

1. **Embedded responses to Black Hat concerns are mandatory.** Every risk listed under the Black Hat must have an embedded response — an indented or italicised follow-up that acknowledges the risk and names the mitigation (or accepts it with eyes open). A list of risks with no responses is not a deliberation; it is a complaint list.

2. **Blue Hat produces both reframings and concrete next steps.** It is not sufficient for the Blue Hat to comment on the process. It must (a) reframe the question in a way that emerges from the analysis, (b) name success metrics, and (c) produce an ordered list of next steps with owners.

3. **Close with an offer.** The final sentence or paragraph must offer to take the analysis further into a concrete proposal. The Hats analysis is a precursor to definite action. The offer names what the next artefact would be (e.g., a draft Working Brief, a Module Build 1 scoping proposal).

4. **Domain reminder for Programme bootstrapping.** The operational exemplar (`_INPUTS/example_hats_analysis_local_loop_addons.md`) is about Local Loop business strategy. The structure of that exemplar governs this template; its content does not. A Hats analysis produced from this template will be about the Programme being bootstrapped, not about business strategy.

5. **Four-hat subset is permitted.** If the operator elects to use a four-hat subset (typically Black / Yellow / Green / Blue), omit the White and Red sections. The embedded-response pattern and Blue Hat requirements still apply to the subset.
