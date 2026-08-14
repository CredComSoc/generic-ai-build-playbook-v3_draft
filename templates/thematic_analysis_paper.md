# Thematic Analysis Paper

## Purpose

The Thematic Analysis Paper is the Stage 2 output of Programme bootstrapping. The Programme Coach reads the Stage 1 conversation transcripts and capture documents, then produces this paper: a substantive thematic synthesis identifying the recurring themes, tensions, confirmed decisions, and unresolved questions from the bootstrapping conversations. The paper is material for the human team to read and react to — not a proposal, not a recommendation. It surfaces patterns the humans may not have noticed and names claims and tensions that deserve deliberate attention. Its value is in being read against: the team uses it to confirm, correct, and extend what the analysis says. It feeds the Stage 3 Hats analysis.

## When to create / When to update

**Create:** Once, after all Stage 1 sessions are complete and their transcripts and capture documents are available. File at `programme/bootstrap/thematic_analysis.md`.

**Update:** Not updated after Stage 3 begins. If the human team identifies a significant error in the thematic analysis during review, produce a corrected version with a version note before proceeding to Stage 3.

## Schema

```yaml
title: string                    # e.g. "Local Loop Insight Membership: Combined Thematic Summary"
subtitle: string                 # e.g. "Bootstrapping sessions of 27 and 28 April 2026 — Tom, Dil, Paul, Yani"
input_sources:
  - path: string                 # path to capture document or transcript
    description: string          # one sentence: what it covers
    date: ISO-8601
analysis_date: ISO-8601          # date the paper was produced
produced_by: string              # "Programme Coach"
themes:
  - number: integer
    title: string                # evocative, substantive title — not generic
    one_line_summary: string     # one sentence capturing the theme's core finding
unresolved_questions: [string]   # list of questions not yet resolved
open_actions:
  - action: string               # concrete next action
    owner: string                # who is responsible
    notes: string | null
```

## Template body

The body of the Thematic Analysis Paper follows the structure of the operational exemplar verbatim. The schema captures metadata; the body is predominantly free-form prose. Sections must appear in this order.

```markdown
# {{Title}}

### {{Subtitle}}

---

## Preface

*This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define.*

{{One paragraph framing what these sessions were about and what has changed as a result of them. Place the sessions in the arc of the Programme: were they exploratory, transitional, or decision-making in character? What was the dominant mood? What is the primary remaining gate before the Programme can move to Stage 3?}}

{{Note the inversion: this analysis was produced by the Programme Coach from the transcripts and capture documents. Its value is as a synthesis for the team to react to. If the analysis mischaracterises something, say so — that reaction is the point.}}

---

## Theme {{N}}: {{Evocative Title — Not Generic}}

{{One to two paragraphs of synthesis. What is the theme? What is its significance? Name claims and tensions where they exist and trace them to the quoted material. Interpretive claims are permitted if they are grounded in what participants said.}}

{{Where the theme has a confirmed-vs-still-open structure, use a table.}}

**Confirmed:**

| Decision | Outcome |
|---|---|
| {{Decision}} | {{Confirmed outcome}} |

**Still open:**

{{Named open question, with the participant quote that surfaces it.}}

> *"{{Direct quotation from the transcript, attributed to the speaker by name.}}"* — {{Speaker}}

---

{{Repeat for each theme. Aim for 5–10 themes for a full bootstrapping series; fewer for a focused re-bootstrap.}}

---

## Summary of Open Questions and Agreed Next Actions

| # | Action | Owner | Notes |
|---|---|---|---|
| 1 | {{Concrete next action}} | {{Owner name}} | {{Any relevant context or deadline}} |
| 2 | {{Concrete next action}} | {{Owner name}} | {{Notes}} |
```

## Example

*This example continues the Tasks Programme worked example used throughout this repository (see `examples/tasks_app_walkthrough/` and `templates/working_brief.md`).*

```markdown
# Tasks Programme: Combined Thematic Summary

### Bootstrapping sessions of 27 and 28 April 2026 — Sam, Maria, Priya

---

## Preface

*This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define.*

These two sessions mark a significant shift in the Programme's character. The earlier conversations were exploratory and de-risking in nature; these sessions are transitional. The team has resolved or substantially narrowed the majority of the open architectural questions, and the dominant mood is readiness to begin building. The primary remaining gate is the completion of the module decomposition and the resolution of two open questions: the auth strategy and the calendar-provider sequencing. Sam has explicitly asked the team to commit to a start-build date by the end of Session 2.

This analysis was produced by the Programme Coach from the session transcripts and capture documents. It synthesises themes across both sessions and names claims and tensions that deserve deliberate attention before Stage 3. If the analysis mischaracterises a decision or overstates a tension, say so — that reaction is the point.

---

## Theme 1: Architectural Decisions — Closing the Open Questions

The most significant outcome of Session 1 is that the team worked systematically through the backlog of open architectural questions and reached consensus on the majority of them. This is worth recording as a milestone: the Programme is no longer in a state of architectural uncertainty on its core technology choices.

**Confirmed:**

| Decision | Outcome |
|---|---|
| Hosting platform | Vercel — confirmed, decision closed |
| Primary database | PostgreSQL via Neon — confirmed, decision closed |
| Repository structure | One repo per Module Build; shared Programme Working Repo for cross-cutting state |
| Testing framework | Vitest as primary; Playwright for the login/registration e2e flow |
| Coding patterns | Deferred to the Coding Agent — agreed not to pre-specify |
| Data schema | Emerges from requirements coaching; ADR-style constraints are the pre-specification artefact |

**Still open:**

The auth build-vs-borrow decision remains unresolved. Maria raised a constraint that changes the nature of the question: the session-handling solution should be designed to work across every future client (web, and eventually mobile), not optimised for the first Module Build alone.

> *"Do we build session handling that's going to work across every client we ever ship, or do we build it module by module? ... that argues slightly against asking the agent for its opinion at build time, because it'll be skewed towards, well, I've got to build this one screen, and the best answer for that is X. Whereas the actual requirement might be, well, we've got a mobile app planned, and that changes the shape of the answer."* — Maria

---

## Theme 2: The Modular Architecture

Maria articulated a clean architectural framing that the team accepted: the product is a sequence of bounded modules, each independently buildable and testable, rather than one monolithic build. Account management comes first because nothing else can be exposed to a real user without it; task management, weekly review, and calendar integration follow as separate, sequenced Module Builds.

> *"I keep thinking of it as: get the account layer rock solid and boring, and then everything else is just features that sit on top of a user who's already logged in."* — Maria

This framing has a practical implication for the build sequence: account management can be built and validated without knowing exactly what task management will look like. If a later module imposes new session requirements, account management can be revisited by updating the NFRs and re-running the requirements coaching process, without rewriting the functional requirements.

> *"With the process we've got, you can just revisit the requirements coach, change the NFRs, not touch the functional requirements, and get a fresh build of just that one module in a day."* — Maria

---

## Theme 3: The Requirements as the Durable Asset

A theme that ran through both sessions is the team's growing confidence in the requirements-first methodology as a fundamentally different relationship with software. The key insight, articulated most clearly by Maria and Priya, is that the requirements document is the durable asset, not the codebase.

> *"That's our asset. It doesn't degrade over time, it doesn't have bitrot, it doesn't have dependencies... the dependencies it has are product decisions, things you change on purpose, not because a library broke."* — Maria

Priya added the corollary: any change made to the codebase that is not reflected back in the requirements is a debt that will be paid when the codebase is next rebuilt. The team accepted this as the maintenance model.

---

## Theme 4: External Dependency Drift as an Ongoing Operational Risk

Priya's live demonstration of a working Auth.js integration — built in a short prototype — had a secondary implication that the team had not previously addressed formally. Auth.js has changed its API and session semantics across recent major versions. AI coding agents cannot be expected to track these changes reliably.

> *"If we lean on documentation from a version or two back, it just won't match what's actually shipped — Auth.js has moved fast, and the agents don't always know that."* — Priya

The team agreed that dependency monitoring must be systematic and treated as a planned cost, not an ad hoc overhead.

---

## Summary of Open Questions and Agreed Next Actions

| # | Action | Owner | Notes |
|---|---|---|---|
| 1 | Complete programme coach and requirements coach upgrade | Sam and Maria | Critical path; must complete before requirements sessions begin |
| 2 | Finalise module decomposition | All three | Depends on working brief sign-off |
| 3 | Research session-handling build-vs-borrow options (cross-client framing) | Maria | Present options before first Module Build with a user-facing login |
| 4 | Estimate expected early user count for production deployment planning | Maria | Before production deployment decision |
| 5 | Set up dependency monitoring process | Priya | Minimum: weekly AI-assisted check; dedicated alert mailbox |
| 6 | Commit to start-build date | All three | Sam asked for this to be agreed by end of Session 2 |
```

## Notes for the maintaining agent

1. **The inversion principle is mandatory.** The Preface must include the sentence: "This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define." This is non-negotiable. The Programme Coach inverts the usual "AI proposes, human confirms" pattern in Stage 2; the disclaimer makes this inversion explicit and prevents drift into recommendation mode.

2. **Themes must have evocative, substantive titles.** "Theme 1: Decisions" is not acceptable. "Theme 1: Architectural Decisions — Closing the Open Questions" is. The title should capture what the theme is actually about, not just name a category.

3. **Interpretive claims are permitted, but must be grounded.** The synthesis can name claims and tensions — "the requirements document is the durable asset, not the codebase" is an interpretive claim, not just a description. But every interpretive claim must be traceable to specific quoted material. If you cannot find a direct quote that grounds the claim, do not make the claim.

4. **Direct quotations are attributed by speaker name.** Format: `> *"quotation"* — Speaker`. Do not attribute quotes to "a participant" or "the team"; name the speaker.

5. **The closing actions table operationalises the synthesis.** Every open question identified in the themes must appear in the Summary of Open Questions table with an owner and notes. If a question has no clear owner, flag it explicitly.
