# Insight Membership: Combined Thematic Summary
### Meetings of 27 and 28 April 2026 — Tom, Dil, Paul, Yani

---

## Preface

These two meetings mark a significant shift in the project's character. The earlier sessions were explicitly exploratory and de-risking in nature; these conversations are transitional. The team has resolved or substantially narrowed the majority of the open architectural questions from previous weeks, and the dominant mood is one of readiness to begin building. The primary remaining gate is the completion of the workflow diagram and the modularization exercise that follows from it. The question of *when* to start building is no longer theoretical — Tom explicitly asks the team to commit to a target date by the end of the April 28th session.

The April 27th session was primarily a working meeting in which Dil, Paul, and Yani reviewed the outstanding architectural decision tickets in Linear and systematically closed or advanced them. Tom joined partway through. The April 28th session was a broader check-in on progress, mood, and next steps, with the project/requirements coach upgrade emerging as a new critical-path item.

---

## Theme 1: Architectural Decisions — Closing the Open Questions

The most significant outcome of the April 27th session is that the team worked through the backlog of architectural decision tickets and reached consensus on the majority of them. This is worth recording as a milestone: the project is no longer in a state of architectural uncertainty on its core technology choices.

**Confirmed decisions:**

| Decision | Outcome |
|---|---|
| Hosting platform | **Railway** — confirmed, decision closed |
| Primary database | **Postgres** — confirmed, decision closed |
| Auth provider | **OAuth 2.0** — protocol confirmed; build-vs-borrow decision deferred to build planning |
| Repository structure | **Monorepo for backend services, separate repo for frontend** — agreed by Paul and Yani |
| Testing framework | **Unit and integration testing** as the primary approach; VTest as a likely but not yet locked choice; Playwright deferred until UI work begins |
| Coding patterns / API patterns | **Deferred to the coding agent** — the team agreed not to pre-specify these, on the basis that modern AI coding agents apply good patterns by default and should be allowed to disclose their approach in the build plan for human review |
| Schema definition | **Not pre-specified** — the AI will derive the schema from requirements; ADR-style constraints (naming conventions, relational rules) are the appropriate pre-specification artefact |
| Data dictionary | **Emerges from the requirements coaching process**, not pre-specified |

**Still open:**

The auth build-vs-borrow decision remains unresolved. Paul agreed to research options, with the important constraint — raised by Dil — that the auth solution should be designed to work across the whole MCS ecosystem rather than being optimised for a single project. This cross-ecosystem framing is new and changes the nature of the decision.

> *"Do you build an auth system that's going to work across one's ecosystem, or do you build it project by project? ... that argues slightly against asking for the agent's advice at build time, because it's going to be skewed towards, well, I've got to build this, and the best auth for this is X. Whereas the actual requirement for the auth might be, well, we've got plans for building this sort of a thing, and that sort of thing, and the other sort of thing, and we don't want to have to rethink auth every time."* — Dil

---

## Theme 2: The Xero Integration — Yani's Live Demo and Its Implications

The most technically substantive moment in either session was Yani's live demonstration of a working Xero connector, built rapidly using Codex. This had several important implications.

**What was demonstrated:** A functional OAuth connection to Xero, including disconnect/reconnect, multi-organisation handling, and invoice retrieval for a specific tenant — achieved in three or four prompts using Codex.

**The multi-organisation breakthrough:** Yani confirmed that the new architecture can handle multiple Xero organisations under a single user sign-in, and that the user can switch between them just as they would in Xero itself. This directly solves a problem that caused significant bugs in the previous build and was never properly resolved. Dil immediately identified the product-market-fit implication: a bookkeeper with 20 clients could sign up several of them without requiring each client to do anything.

> *"That does us a huge job on product market fit because we had totally parked the situation where a bookkeeper who has 20 clients says, I'm going to sign seven of my clients up... and I'm not even going to bother them, I'm just going to do it for them, and we said we just can't handle that."* — Dil

**The API drift problem:** Yani's demo also surfaced a significant operational risk. Xero has changed its API, permissions model, connection limits, and pricing since the previous build. The AI coding agents do not have the latest Xero documentation and cannot be expected to understand when a third-party service has changed its behaviour. This means that the Xero integration module — and by extension any module with external API dependencies — requires a developer to be present during the coding agent handoff, not just for code review but to interpret error logs and apply current documentation.

> *"If we try to use some documentation that was created from Promis, and if we want to implement it today, it won't work, because Xero has a lot of new functionality that has been implemented since the past year, and a lot of the AIs might not understand the documentation... it needs manual intervention to see the logs and come up with the error message."* — Yani

**Xero's changed pricing:** Xero has moved from a free developer tier (25 connections) to a paid startup plan. Dil flagged the possibility of applying for financial services partner status, which may offer more favourable terms. This needs to be investigated before the production build begins.

**Xero webhooks confirmed:** Yani confirmed that Xero supports webhooks (callback URLs), meaning the platform can subscribe to Xero data changes rather than polling. This is the correct architecture for an event-driven system and removes a potential polling bottleneck.

---

## Theme 3: The Coding Agent Handoff — Who Is in the Room

A significant new consensus emerged around the composition of the team during the coding agent handoff sessions. The previous assumption had been that Tom and Dil would drive the requirements and build sessions, with Paul and Yani reviewing afterwards. The team now agrees this is not the right model.

Dil proposed that the code generation step should involve one person from the requirements side (Tom or Dil) paired with one person from the development side (Paul or Yani), after Paul and Yani have had a chance to review the handoff brief independently. The rationale is that Paul and Yani can catch a class of problems — incorrect architectural choices made silently by the coding agent during the build — that Tom and Dil would not notice.

> *"I think it would be quite good to have us as a team work up to the coding agent handoff set. And then actually possibly the code generation step is like one of us and one of Paul or Yanni doing a separate session... after Paul and Yanni have had a chance to look through the handoff brief and do their own checks."* — Dil

Tom added that this is particularly important for the Xero integration module specifically, where he has no technical expertise and would not want to proceed without Yani present.

The team also agreed that Paul and Yani should receive a written summary of the project/requirements coach process (rather than sitting through the sessions themselves), so that they understand the system well enough to contribute meaningfully during the build.

---

## Theme 4: The Project/Requirements Coach Upgrade — A New Critical-Path Item

Tom and Dil have completed a retrospective on the invoice data test generator project and have identified a set of improvements to the project coach and requirements coaching agents. These upgrades are now on the critical path: the team cannot begin the Insight Membership requirements sessions until the coach has been upgraded, because the coach is the tool through which requirements will be generated.

Tom proposed that all four team members participate in the upgrade session, but Dil suggested that the private language and accumulated context that Tom and Dil have built up would make it tedious for Paul and Yani to sit through. The agreed approach is for Tom and Dil to complete the upgrade (provisionally scheduled for Friday), produce a summary document for Paul and Yani, and then begin the requirements sessions with the upgraded system.

> *"We've done all the preliminaries to give it a significant upgrade, so we do need to do that first."* — Tom

Dil also introduced a new concept during this discussion: the idea of **requirements as reusable assets** — libraries of requirement sets for common patterns that can be composed and reused across projects, analogous to an NPM registry for requirements.

> *"Your requirements almost as subroutines, or as functions. You could have libraries of requirements over time, where you've built up really solid sets of requirements around repeat patterns, and you just say, right, let's pull that... It's almost like an NPM for requirements."* — Dil

---

## Theme 5: Build Sequencing — The "Top-Down, Then Bottom-Up" Consensus

A substantive and productive debate about build sequencing produced a clear consensus. The question was whether to start building from the data ingestion layer (Yani's initial proposal) or to start from the desired graph outputs and work backwards (Dil's initial proposal).

Tom resolved the debate by proposing that the two approaches are not in conflict if the modularization process is done correctly: the team should first specify what they want from the graph (top-down), derive the module structure from that, and then build the modules sequentially from the ingestion layer upwards (bottom-up). This approach minimises scope creep — a lesson directly learned from the Canary Directory project, where starting in the middle of the pipeline caused significant churn.

> *"I'm pretty sure that if we start at the ingestion point and kind of lock in each module sequentially, we will massively mitigate the risk of scope creep and churn."* — Tom

Paul added that mocking data is theoretically possible but that building ingestion first forces the team to confront details that would otherwise be assumed away, reducing rework later.

The team also agreed on a key schema design principle: the data schema must be **platform-agnostic** from the outset. The Xero connector should be responsible for translating Xero's data format into a canonical internal format, so that adding a QuickBooks connector later does not require schema changes. Yani confirmed this is achievable and that the schema should be designed to accept any new data source without breaking changes.

---

## Theme 6: The Data Pipeline as a Headless Service

Dil articulated a clean architectural framing that the team accepted: the system consists of two fundamentally different services. The first is a **headless data pipeline** — a backend service that ingests invoice data, enriches it, and builds the graph. The second is a **member-facing front end** that queries the graph and presents insights. These two services have very different performance and design requirements, and they should be specified and built as separate concerns.

> *"I'm seeing this very strongly as almost like two services. There's the 'build the graph from ingested data' service, which is almost headless. It's just... it exists to suck in the invoice data... And then there's the front end that asks questions of the graph."* — Dil

This framing has a practical implication for the build sequence: the data pipeline can be built and validated without knowing what the front end will look like, because the requirements coaching process does not pre-specify architecture. If the front end later imposes new performance requirements (e.g., a response time NFR), the pipeline can be rebuilt rapidly by updating the NFRs and re-running the requirements coach, without changing the functional requirements.

> *"With the process that we've got at the moment, you can just revisit the requirements coach, change the NFRs, not change any of the requirements, get a brand new coding agent, and build the new version of the backend in a day."* — Dil

---

## Theme 7: Event-Driven Architecture and Performance

The team reached agreement that the backend should be **event-driven** rather than purely cron-driven. Services subscribe to database changes (via Postgres listeners) and to Xero changes (via webhooks), and are triggered by events rather than polling. This is the natural architecture for a microservices system where multiple services share a single database.

Yani clarified an important nuance: because all services share the same Postgres database, the event-driven pattern here is not the strict distributed-systems definition (where services communicate via message queues) but rather a lighter-weight model where services listen to Postgres change notifications. A single Xero webhook event can trigger multiple services simultaneously.

On performance, Tom identified entity enrichment (web scraping for debtor identification) as the likely primary bottleneck in the pipeline. He noted that for Insight Membership, which is focused on payment timeliness rather than geographic visualisation, it may be possible to present useful insights before the full enrichment pipeline has completed — showing payment pattern data for already-identified entities while enrichment runs asynchronously in the background.

Paul confirmed that NFRs are the correct mechanism for specifying performance requirements, and that the AI coding agent should be trusted to find the appropriate solution (parallelisation, async processing, worker pools) once the performance constraint is stated. The team agreed that NFRs should be gathered **first** in the requirements coaching process, because they condition all other requirements.

---

## Theme 8: Dependency Monitoring as an Ongoing Operational Responsibility

Yani's Xero demo raised a broader operational concern that the team has not previously addressed formally: the ongoing responsibility for monitoring external dependencies. The team agreed that this must be systematic and proactive rather than reactive.

The specific risks identified are:
- **Third-party API changes** (Xero, QuickBooks, and any future integrations) — these services are evolving rapidly, often with breaking changes, and AI coding agents cannot be expected to track them
- **NPM package vulnerabilities** — Paul noted that NPM flags known vulnerabilities on every build, but the team has not been consistently acting on these
- **Security advisories** — Dil cited recent NPM supply-chain attacks as an example of the kind of zero-day risk that requires a systematic response process

The agreed principle is that dependency monitoring should be treated as a **cost of sales** line item — a routine, budgeted operational cost — rather than an ad hoc overhead. Dil proposed a weekly AI-assisted check across all dependencies as the minimum viable process.

> *"We need to actually become systematic about it once we're in production... the reputational damage is just not worth it."* — Dil

Tom noted that Xero and QuickBooks are generally good about pre-announcing API changes, but that the current process of Tom occasionally forwarding emails to Yani and Paul is not adequate. A dedicated monitoring mailbox or automated alert system is needed.

---

## Theme 9: The Requirements as the Durable Asset

A theme that ran through both sessions, and which deserves to be stated explicitly, is the team's growing confidence in the **requirements-first, AI-build** methodology as a fundamentally different relationship with software than traditional development.

The key insight, articulated most clearly by Dil and Paul, is that in this methodology the **requirements document is the durable asset**, not the codebase. The codebase is a disposable artefact that can be regenerated from the requirements. This inverts the traditional risk model: instead of the codebase being the thing that must be protected from change, the requirements are the thing that must be kept accurate and up to date.

> *"There, is our asset. And it doesn't degrade over time, it doesn't have bitrot, it doesn't have dependencies... the dependencies it has are product market fit dependencies and things like that, where you actually change them for reason, not force majeure."* — Dil

Paul added the corollary: any change made to the codebase that is not reflected back in the requirements is a debt that will be paid when the codebase is next rebuilt. Keeping requirements in sync with the live system is therefore not optional — it is the maintenance model.

Yani added a further nuance: functional requirements and non-functional requirements must be aligned with each other. It is not possible to meet an NFR that is physically incompatible with the functional requirements (e.g., processing a million records in two seconds). When there is a conflict, the functional requirements must be adjusted to make the NFR achievable — for example, by processing a subset of records immediately and the rest asynchronously.

---

## Theme 10: The Monday Coding Session — A Parallel Experiment

Dil proposed that he and Yani use the UK bank holiday on Monday (28 April) to run a small, independent coding session — either building a small module from the Insight Membership project or using Dil's well-specified photo organiser side project as a test case. The purpose is partly to give Yani and Paul a tangible sense of achievement and a concrete artefact to comment on, and partly to test the project structure, Railway deployment, and coding agent workflow in a lower-stakes context.

Yani agreed, noting that even if the session does not produce a working project, it will produce analysis — what worked, what can be improved — that feeds back into the main project. Tom endorsed the idea, noting that Yani and Paul's ability to review and question the coding agent's choices during the build is a distinct and valuable contribution.

---

## Theme 11: Project Organisation — Linear Workspace and Ticket Hygiene

Tom raised the need to establish a proper dedicated Linear workspace for the Insight Membership project, rather than having tickets buried in the main MCS Shared board. Dil confirmed that the Linear structure supports this (issues grouped under projects), and agreed to sort this out in the April 28th session.

Dil also noted that the transcript of the April 27th session should be used to add comments to the relevant architectural decision tickets in Linear, so that the reasoning behind each decision is captured in context. This is consistent with the team's emerging practice of using AI-assisted transcript processing to keep Linear up to date with minimal human effort.

---

## Summary of Open Questions and Agreed Next Actions

| # | Action | Owner | Notes |
|---|---|---|---|
| 1 | Complete project/requirements coach upgrade | Tom & Dil | Provisionally Friday; critical path blocker |
| 2 | Produce summary of coach process for Paul & Yani | Tom & Dil | To accompany the upgrade session |
| 3 | Finalise workflow diagram (including PDF ingestion pathway) | Tom | Prerequisite for modularization |
| 4 | Conduct modularization session | All four | Target: next week; depends on workflow diagram |
| 5 | Research auth build-vs-borrow options (cross-ecosystem framing) | Paul | Present options at next architectural review |
| 6 | Investigate Xero financial services partner eligibility | Dil | To understand pricing implications before production build |
| 7 | Add multi-organisation Xero handling to requirements | Yani | Confirmed solvable; must be in the requirements from the outset |
| 8 | Set up dependency monitoring process | Paul | Minimum: weekly AI-assisted check; dedicated alert mailbox for Xero/QuickBooks announcements |
| 9 | Set up dedicated Linear workspace/project for Insight Membership | Dil | Agreed in April 28th session |
| 10 | Monday coding session (Dil & Yani) | Dil & Yani | Experimental; photo organiser or small IM module |
| 11 | Commit to a target start-build date | All four | Tom asked for this to be agreed at the April 28th session |
| 12 | Paul to share NFR document | Paul | Agreed at end of April 27th session; to be shared the following day |
