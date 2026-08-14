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

```markdown
# Local Loop Insight Membership: Combined Thematic Summary

### Bootstrapping sessions of 27 and 28 April 2026 — Tom, Dil, Paul, Yani

---

## Preface

*This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define.*

These two sessions mark a significant shift in the Programme's character. The earlier conversations were exploratory and de-risking in nature; these sessions are transitional. The team has resolved or substantially narrowed the majority of the open architectural questions, and the dominant mood is readiness to begin building. The primary remaining gate is the completion of the module decomposition and the resolution of two open questions: the auth strategy and the Xero pricing situation. Tom has explicitly asked the team to commit to a start-build date by the end of Session 2.

This analysis was produced by the Programme Coach from the session transcripts and capture documents. It synthesises themes across both sessions and names claims and tensions that deserve deliberate attention before Stage 3. If the analysis mischaracterises a decision or overstates a tension, say so — that reaction is the point.

---

## Theme 1: Architectural Decisions — Closing the Open Questions

The most significant outcome of Session 1 is that the team worked systematically through the backlog of open architectural questions and reached consensus on the majority of them. This is worth recording as a milestone: the Programme is no longer in a state of architectural uncertainty on its core technology choices.

**Confirmed:**

| Decision | Outcome |
|---|---|
| Hosting platform | Railway — confirmed, decision closed |
| Primary database | PostgreSQL — confirmed, decision closed |
| Repository structure | Monorepo for backend services; separate repo for frontend |
| Testing framework | Vitest as primary; Playwright deferred until UI work begins |
| Coding patterns | Deferred to the Coding Agent — agreed not to pre-specify |
| Data schema | Emerges from requirements coaching; ADR-style constraints are the pre-specification artefact |

**Still open:**

The auth build-vs-borrow decision remains unresolved. Dil raised a constraint that changes the nature of the question: the auth solution should be designed to work across the whole MCS ecosystem, not optimised for a single Module Build.

> *"Do you build an auth system that's going to work across one's ecosystem, or do you build it project by project? ... that argues slightly against asking for the agent's advice at build time, because it's going to be skewed towards, well, I've got to build this, and the best auth for this is X. Whereas the actual requirement for the auth might be, well, we've got plans for building this sort of a thing, and that sort of thing."* — Dil

---

## Theme 2: The Two-Service Architecture

Dil articulated a clean architectural framing that the team accepted: the system consists of two fundamentally different services. The first is a headless data pipeline — a backend service that ingests invoice data, enriches it, and builds the graph. The second is a member-facing front end that queries the graph and presents insights.

> *"I'm seeing this very strongly as almost like two services. There's the 'build the graph from ingested data' service, which is almost headless. It's just... it exists to suck in the invoice data... And then there's the front end that asks questions of the graph."* — Dil

This framing has a practical implication for the build sequence: the data pipeline can be built and validated without knowing what the front end will look like. If the front end later imposes new performance requirements, the pipeline can be rebuilt rapidly by updating the NFRs and re-running the requirements coaching process, without changing the functional requirements.

> *"With the process that we've got at the moment, you can just revisit the requirements coach, change the NFRs, not change any of the requirements, get a brand new coding agent, and build the new version of the backend in a day."* — Dil

---

## Theme 3: The Requirements as the Durable Asset

A theme that ran through both sessions is the team's growing confidence in the requirements-first methodology as a fundamentally different relationship with software. The key insight, articulated most clearly by Dil and Paul, is that the requirements document is the durable asset, not the codebase.

> *"There, is our asset. And it doesn't degrade over time, it doesn't have bitrot, it doesn't have dependencies... the dependencies it has are product market fit dependencies and things like that, where you actually change them for reason, not force majeure."* — Dil

Paul added the corollary: any change made to the codebase that is not reflected back in the requirements is a debt that will be paid when the codebase is next rebuilt. The team accepted this as the maintenance model.

---

## Theme 4: External API Dependencies as an Ongoing Operational Risk

Yani's live demonstration of a working Xero OAuth connector — built in three or four prompts using Codex — had a secondary implication that the team had not previously addressed formally. Xero has changed its API, permissions model, connection limits, and pricing since the previous build. AI coding agents cannot be expected to track these changes.

> *"If we try to use some documentation that was created from Promis, and if we want to implement it today, it won't work, because Xero has a lot of new functionality that has been implemented since the past year, and a lot of the AIs might not understand the documentation."* — Yani

The team agreed that dependency monitoring must be systematic and treated as a cost of sales, not an ad hoc overhead.

---

## Summary of Open Questions and Agreed Next Actions

| # | Action | Owner | Notes |
|---|---|---|---|
| 1 | Complete programme coach and requirements coach upgrade | Tom and Dil | Critical path; must complete before requirements sessions begin |
| 2 | Finalise module decomposition | All four | Depends on working brief sign-off |
| 3 | Research auth build-vs-borrow options (cross-ecosystem framing) | Paul | Present options before first Module Build with a user-facing login |
| 4 | Investigate Xero financial services partner eligibility | Dil | Before production deployment decision |
| 5 | Set up dependency monitoring process | Paul | Minimum: weekly AI-assisted check; dedicated alert mailbox |
| 6 | Commit to start-build date | All four | Tom asked for this to be agreed by end of Session 2 |
```

## Notes for the maintaining agent

1. **The inversion principle is mandatory.** The Preface must include the sentence: "This synthesis is material for your discussion. It is not a proposal. The Programme is yours to define." This is non-negotiable. The Programme Coach inverts the usual "AI proposes, human confirms" pattern in Stage 2; the disclaimer makes this inversion explicit and prevents drift into recommendation mode.

2. **Themes must have evocative, substantive titles.** "Theme 1: Decisions" is not acceptable. "Theme 1: Architectural Decisions — Closing the Open Questions" is. The title should capture what the theme is actually about, not just name a category.

3. **Interpretive claims are permitted, but must be grounded.** The synthesis can name claims and tensions — "the requirements document is the durable asset, not the codebase" is an interpretive claim, not just a description. But every interpretive claim must be traceable to specific quoted material. If you cannot find a direct quote that grounds the claim, do not make the claim.

4. **Direct quotations are attributed by speaker name.** Format: `> *"quotation"* — Speaker`. Do not attribute quotes to "a participant" or "the team"; name the speaker.

5. **The closing actions table operationalises the synthesis.** Every open question identified in the themes must appear in the Summary of Open Questions table with an owner and notes. If a question has no clear owner, flag it explicitly.
