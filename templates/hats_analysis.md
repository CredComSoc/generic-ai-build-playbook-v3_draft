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

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Six Thinking Hats: Tasks Programme

**Question under consideration:** Given what we know about the Programme's direction, scope, and constraints, what is the right way to sequence the build, and what risks must we actively manage?
**Date:** 2026-04-30
**Participants:** Sam, Maria, Priya
**Hats used:** Six

---

## White Hat — Facts and Information

*What we know; what we do not know; what data informs the decision.*

- Priya has demonstrated a working Auth.js integration in a prior project: login, logout, session refresh, and multi-device handling, achieved in a short prototype.
- Auth.js has moved through several major-version changes recently. AI agents do not always have the latest migration guidance; manual intervention is required to interpret error logs and apply current documentation.
- The free tiers of Vercel and Neon are sufficient for staging; a paid plan will be needed once real users are on the production database.
- Resend supports webhooks for delivery events, enabling event-driven bounce/complaint handling rather than polling.
- The team has experience with Vercel and PostgreSQL from prior projects.
- The calendar-provider build-vs-borrow decision is open; it has a cross-module constraint that a per-Module-Build decision would not respect.
- We do not yet know: how long the first Module Build will take; whether Auth.js's database session strategy will need revisiting once a mobile client exists.

---

## Red Hat — Intuition and Feelings

*Gut reactions; emotional resonance; unease.*

- There is a strong positive feeling that the Programme is ready to build. The period of architectural uncertainty feels resolved; the mood is readiness.
- There is excitement about Priya's Auth.js demo — it de-risked a piece of the build that previously felt risky.
- There is a mild unease about the calendar-provider decision being open. Starting to build without a committed provider sequence feels uncomfortable, even if calendar integration is not in the first Module Build.
  - The team agreed to address provider sequencing before any Module Build with calendar sync is authorised. This mitigates the unease.
- There is a deeper unease about the dependency-drift risk: if Auth.js changes its session API again during the build, it could invalidate significant work. This is not theoretical — it has happened before, on a prior project.
  - The agreed mitigation is to have a developer (Priya) present during any auth integration work, not just for code review but to interpret current documentation.

---

## Black Hat — Caution, Risks, and Constraints

*Risks, downsides, failure modes.*

- **Auth.js version drift:** Auth.js's API and session semantics have changed across major versions. AI agents cannot be expected to know the current state of a fast-moving open-source dependency.
  - *Mitigation: Priya present during all auth integration work; dedicated monitoring mailbox for Auth.js release announcements; treat major-version upgrades as a planned line item, not a one-off overhead.*
- **Calendar-provider decision deferred too long:** If the provider decision is not made before a Module Build requires calendar sync, the Module Build will be forced to make a per-module choice that may not generalise to a second provider.
  - *Mitigation: Programme ADR on the sync schema is a Must Have before MB-005 (Calendar Integration) is authorised. Maria's research is the input to that ADR.*
- **Scope creep in the first Module Build:** The account-management Module Build is well-scoped, but the team has a history of expanding scope once a Module Build is underway.
  - *Mitigation: The Scope Document's Won't Have list explicitly names task CRUD, weekly review, and calendar sync. The Module Build Coach enforces the MoSCoW boundary.*
- **Neon/Vercel free-tier limits make production deployment cost uncertain:** Without a clearer sense of expected user count, the point at which a paid plan becomes necessary is unknown.
  - *This risk is real and unresolved. Maria to estimate expected early user count before the production deployment decision is made. If usage is higher than expected, the commercial model may need to change.*

---

## Yellow Hat — Optimism, Benefits, and Upside

*What could go right; the case for proceeding.*

- The modular architecture (account management as its own bounded module) means the first Module Build can be validated in isolation — no dependency on task CRUD being ready.
- The requirements-first methodology means the first Module Build's scope is locked and testable. A Coding Agent with a complete Three-Document Handoff Package can produce a working module in a single build sprint.
- The session schema design (provider-agnostic from the outset for future SSO options) means that adding a Google or GitHub OAuth login in a future Module Build will not require schema changes. This is a meaningful long-term risk reduction.
- Priya's Auth.js demo confirmed that multi-device session handling — previously a known-hard problem — is solvable. This de-risks a key piece of the product experience.
- The team is cohesive, motivated, and has shared context from the bootstrapping sessions. This is a strong starting position.

---

## Green Hat — Creativity, Alternatives, and Ideas

*Variations, creative extensions, alternative framings.*

- Consider a "canary Module Build" for the auth integration — a small, lower-stakes module (perhaps a simple login-only prototype) to validate the coding agent workflow and the Vercel deployment before committing to the full account-management Module Build.
- Design the internal contract between account management and task CRUD (what a "current user" object exposes) before the first Module Build is finalised, so that MB-002 can start with a clear interface to build against.
- The "requirements as reusable assets" idea (Maria's library-of-requirements concept) is worth exploring as a playbook extension — a library of requirement sets for common patterns (session handling, webhook receipt, provider-agnostic schema) that can be composed and reused across Module Builds.
- Consider a lightweight "onboarding module" for Priya — a written summary of the requirements coaching process and the Module Build method — so she can contribute meaningfully during build sessions without needing to attend all requirements sessions.

---

## Blue Hat — Process, Big Picture, and Next Steps

*Sequencing, governance, success metrics.*

- **Reframing:** The Hats analysis confirms that the first Module Build (account management) is the right place to start, but the team should treat it as a learning cycle as much as a delivery cycle. The first build's primary output is a working module; its secondary output is a refined understanding of how long a Module Build takes and what the coaching process looks like for Priya.
- **Success metrics for the first Module Build:**
  - A deployable Next.js module that passes all Gherkin scenarios
  - Vitest line coverage greater than 80%
  - Vercel staging deployment working
  - Priya can describe the module's behaviour from the requirements artefacts alone
- **Prioritisation:** Module Build 1 (account management) is authorised immediately after Foundation Pack sign-off. Module Build 2 (task CRUD) is authorised after MB-001's retrospective and after the session-model Programme ADR is produced.
- **Governance:** Calendar-provider decision owned by Maria (research) and Maria/Sam (sign-off). Expected-usage estimation owned by Maria. Module Build authorisation owned by Programme Coach.
- **Next steps:**
  1. Sam and Maria: complete Programme Foundation Pack (Working Brief, Scope Document, Domain Glossary, Initial Module Decomposition, VSM Instantiation)
  2. Maria: research calendar-provider sequencing with a provider-agnostic framing
  3. Maria: estimate expected early user count for the production deployment decision
  4. All three: sign off Foundation Pack and authorise Module Build 1

---

If the team would like, the Programme Coach can take this analysis further and produce a concrete Module Build 1 scoping proposal — a draft Working Brief and Scope Document for account management — ready for the Foundation Pack review session.
```

## Notes for the maintaining agent

1. **Embedded responses to Black Hat concerns are mandatory.** Every risk listed under the Black Hat must have an embedded response — an indented or italicised follow-up that acknowledges the risk and names the mitigation (or accepts it with eyes open). A list of risks with no responses is not a deliberation; it is a complaint list.

2. **Blue Hat produces both reframings and concrete next steps.** It is not sufficient for the Blue Hat to comment on the process. It must (a) reframe the question in a way that emerges from the analysis, (b) name success metrics, and (c) produce an ordered list of next steps with owners.

3. **Close with an offer.** The final sentence or paragraph must offer to take the analysis further into a concrete proposal. The Hats analysis is a precursor to definite action. The offer names what the next artefact would be (e.g., a draft Working Brief, a Module Build 1 scoping proposal).

4. **Domain reminder for Programme bootstrapping.** The operational exemplar (`_INPUTS/example_hats_analysis_local_loop_addons.md`) is about Local Loop business strategy. The structure of that exemplar governs this template; its content does not. A Hats analysis produced from this template will be about the Programme being bootstrapped, not about business strategy.

5. **Four-hat subset is permitted.** If the operator elects to use a four-hat subset (typically Black / Yellow / Green / Blue), omit the White and Red sections. The embedded-response pattern and Blue Hat requirements still apply to the subset.
