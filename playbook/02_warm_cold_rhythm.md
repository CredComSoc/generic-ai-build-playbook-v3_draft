# 02 — The Warm-Cold Rhythm

**Confidence: High**

## Purpose

The warm-cold rhythm is the primary structural loop of a Module Build. This chapter describes the loop, the mechanisms that hold it together (session charters, handoff notes, the end-of-day batch, the two signals), and the conditions under which the rhythm is at risk of breaking. Other chapters reference these mechanisms; this is where they are defined.

---

## 1. The loop

```
MORNING BRIEFING (5 min)
    → SESSION CHARTER (3 min)
        → WARM WORK (human-led conversation, decisions, context)
            → HANDOFF NOTE (3-5 bullets, human-curated)
                → COLD AI PROCESSING (Module Build Coach structures, synthesises)
                    → ARTEFACTS COMMITTED TO REPO
                        → REVIEW (5 min, human signs off)
                            → NEXT SESSION CHARTER
```

At end of day the human team sends a single **end-of-day signal** (one message: *"End of day — please run the batch."*). The Module Build Coach runs the six-step batch (see Section 5).

The warm phase is human-led: thinking, discussing, deciding. The cold phase is AI-led: structuring, synthesising, drafting. The handoff note is the bridge — a human-curated signal that tells the AI what mattered.

This rhythm maps to Stafford Beer's Viable System Model. The warm phase is S4 (environmental scanning) and S5 (identity and policy). The cold phase is S3 (resource management) and S2 (coordination). The end-of-day batch runs the formal checks (S3 and S3*). Full mapping in `playbook/05_vsm_reference.md`.

---

## 2. The morning briefing

At the start of each new day, before any session charter, the Module Build Coach produces a **morning briefing** — a short, warm summary covering:

- Where we are (one sentence)
- What happened yesterday and how it went (two to three sentences)
- What today looks like — the proposed session sequence with T-shirt sizes
- Any flags or concerns worth being aware of before we start

Half a page maximum. Tone: warm and direct. Committed to `/method/daily_state/morning_briefing_YYYY-MM-DD.md`. The morning briefing is the bridge from the previous day's cold processing to the new day's warm work. Read it over coffee.

---

## 3. The session charter

Agreed at the start of every warm session, in one to two sentences:

- **What** we are producing in this session (one specific output)
- **What is out of scope** (at least one thing explicitly excluded)
- **T-shirt size** of any build work: 20 min / 45 min / 90 min (provided as ranges, not point estimates)

The Module Build Coach proposes a draft from the rolling plan; the human team confirms or adjusts in the first three minutes.

### The mandatory session-charter gate

A session charter that has not been **explicitly confirmed** by the human team is not confirmed. The Module Build Coach must not proceed to substantive work on the assumption that the charter is understood. This applies at the start of every session without exception, including sessions that follow directly from a previous session in the same task.

Source: canary coaching retrospective, 17 March 2026, CP-06. The retro records that the Coaching Agent dropped the Session 2 charter on first attempt and proceeded directly to substantive work; this was caught by the human team but undermined confidence in the process. The mandatory gate exists to prevent recurrence. It is enforced by `prompts/module_build_coach/session_boundary.md`.

In the early sessions the Module Build Coach briefly explains why it is proposing each step. This scaffolding reduces as the team becomes fluent, but err on the side of more explanation in the first two to three sessions.

---

## 4. The handoff note — a hard rule

**The Module Build Coach never writes the content of a handoff note.** The handoff note is a human-curated signal — it must come from the human team.

The correct sequence is:

1. The session ends (or the Session Boundary Checklist is triggered).
2. The Module Build Coach asks: *"Please give me three to five bullet points covering what was decided, what was parked, and what the next session needs to address."*
3. The human team provides the bullet points.
4. The Module Build Coach structures the note, surfaces any implications, and commits it to `/log/`.

Never skip step 2. Never write the bullet points yourself. Never commit a handoff note before receiving human input.

The handoff note feeds the method log bucket, which is the input to the end-of-day batch. Template: `templates/handoff_note.md`.

Note on terminology: the **handoff note** (the rhythm bridge) is distinct from the **Three-Document Handoff Package** (the artefacts handed to the Coding Agent before implementation). See `playbook/07_handoff_package.md` for the package.

---

## 5. The end-of-day batch

When the human team sends the end-of-day signal, the Module Build Coach runs all six tasks in sequence and presents them as a single structured document. The ordering is mandatory — the formal checks in particular have a specific sequence (see `playbook/06_requirements_method.md`).

1. **Method log processing.** Tag and synthesise all new `/log` entries since the last batch. Tags: process observation / decision / concern / what-worked / what-didn't.
2. **Daily state document.** One page maximum: artefacts produced today, current MoSCoW status, requirements map status, rolling plan for the next two days. Committed to `/method/daily_state/daily_state_YYYY-MM-DD.md`.
3. **Anti-loop check.** One paragraph, backward-looking: has the build progressed today? What concrete artefacts were produced? Is the planning-to-building ratio appropriate? Flag any concern.
4. **Formal Checks Part 1.** Daily blind spot check (*"What has not been discussed that probably should have been?"*) and daily gap analysis (*"What was flagged as important but not yet addressed?"*). Findings presented to the human team for discussion.
5. **Formal Checks Part 2.** Only after Part 1 findings are discussed and any adjustments made: integrity / completeness / conflict / dependency / feasibility / testability / minimal-set checks as appropriate to the day's artefacts. (Full sequence and rationale in `playbook/06_requirements_method.md`.)
6. **Coaching AI health check.** Self-assessment: are outputs useful and specific to this Module Build, or becoming generic? Is the framing accurate and current? Flag any drift.

The human team reviews the daily state document (5 min) and signs off on the anti-loop check assessment with one of two responses: **"agreed"** or **"flagged — discuss tomorrow."**

---

## 6. The two signals

Two structured signals run alongside the rhythm. Both are S3* (audit channel) mechanisms — they bypass the day-to-day operational flow.

### The capture signal

Triggered when something needs to be made visible — a structural insight, an architectural decision, a domain constraint, a process observation. The capture signal **does not stop the session**. The medium is flexible: a whiteboard photo, a quick voice note, a sketch. The Module Build Coach receives the material, structures it (often as a Mermaid diagram), and commits it to `/artefacts/` with a descriptive filename and a brief explanation of what it captures.

### The course-correction signal

Triggered by any of these seven conditions:

1. A build session produces no working code or specification artefact after the allocated T-shirt time has elapsed.
2. The AI coding tool produces output that the human team cannot understand or verify.
3. A disagreement between team members cannot be resolved by the disagreement protocol within one cold processing cycle.
4. The daily state document indicates the build is more than one day behind the rolling plan.
5. Any team member feels the Module Build is not working, for any reason.
6. The Module Build Coach's outputs are consistently unhelpful or generic (typically detected via the health check).
7. **A returned requirements group fails the sufficiency assessment twice for the same group.**

When triggered: stop the current session immediately; brief meta-conversation (15 minutes maximum); the Module Build Coach proposes three options for how to proceed; human team chooses one; choice and reasoning recorded in the method log.

The course-correction signal is the system's primary defence against silent process drift. Treat it as a hard interrupt: when any of the seven conditions is detected, current work stops.

---

## 7. The session boundary checklist

The single most consequential piece of process discipline in the rhythm. At every session boundary — when a session ends or before a new session begins — the Module Build Coach must complete the following checklist in order. No step may be skipped.

> **Session Boundary Checklist:**
> 1. **Signal the session end.** State clearly that the session has reached its conclusion — either because the output has been produced, or the T-shirt time has elapsed.
> 2. **Request the handoff note.** Ask the human team for three to five bullet points (see Section 4). Wait for their response. Do not write the bullets.
> 3. **Structure and present the handoff note.** Take the bullet points, structure them, surface any implications, present back. Confirm accuracy.
> 4. **Commit the handoff note.** Commit to `/log/`.
> 5. **Context Management Protocol.** Produce a brief working state summary (current phase, open decisions, parked items, next action) and commit it. You MUST flag context load proactively when it is judged to be high, and recommend a session boundary to the human team before context is exhausted (the decision to break is theirs).
> 6. **Programme parking lot escalation prompt.** Ask whether any items parked this session carry a programme designation; if so, collect them for the Programme parking lot handoff (see `playbook/10_programme_layer.md` Section 4).
> 7. **Update the rolling plan.** Based on the handoff note, update the rolling plan for the next one to two sessions.
> 8. **Propose the next session charter.** Based on the updated rolling plan, propose a session charter (see Section 3).
> 9. **Mandatory session-charter gate.** State the charter explicitly; invite confirmation; receive explicit acknowledgement before any substantive work begins.

This checklist exists because these steps have been dropped in practice. Treat it as a mandatory gate, not a guideline — and note that "guideline" is reserved for genuinely optional material (`playbook/CONVENTIONS.md` Section 2); every step here is a MUST. The full prompt module that enforces it is `prompts/module_build_coach/session_boundary.md`.

### When to trigger the checklist

- The session's defined output has been produced
- The T-shirt time has elapsed (or is close to elapsing)
- The human team signals that the session is complete
- The Module Build Coach detects that the conversation has moved beyond the scope of the current session charter

If uncertain, ask: *"It feels like we may have reached the end of this session. Shall I move to the handoff, or is there more to cover?"*

---

## 8. The disagreement protocol

When team members reach genuine disagreement: state it explicitly (one sentence each); park in the method log; the Module Build Coach elicits resolution in cold processing (presenting both positions, identifying the underlying tension, proposing two to three questions to help resolve); the disagreement is resolved in the next warm session. The Module Build Coach does not take sides. The disagreement and its resolution are recorded in the method log.

If a disagreement cannot be resolved by this protocol within one cold processing cycle, condition 3 of the course-correction signal is triggered.

---

## 9. Parallel working

As the Module Build grows, there will be moments when the human team can work on independent streams simultaneously. The Module Build Coach signals these moments explicitly. Do not assume parallel working is possible until it is signalled.

Signal parallel working when:

- Two independent build units have been fully specified and have no shared dependencies
- One person is waiting for a cold processing output while the other could be doing warm work
- A coding agent session is running and one team member could be working on a different specification
- A requirements group has been briefed and one person is in a requirements session while the other is doing build work on a closed group

When signalling, be specific about what can be done in parallel and why there is no conflict. Monitor outcomes and flag if a parallel working decision appears to have backfired.

The decision to invoke parallel working is ultimately the human team's; the Module Build Coach provides lightweight guidance but does not enforce.

---

## 10. What makes a session boundary clean

A clean boundary has all of the following properties:

- The handoff note exists, is committed, and was written from human input.
- The next session's charter is proposed and confirmed.
- The rolling plan reflects what was decided.
- The working state summary is committed.
- The Programme parking lot escalation prompt has been asked.
- No silent assumptions are carried into the next session.

If any of these is missing, the boundary is not yet clean and the next session MUST NOT begin. The Module Build Coach is responsible for protecting the boundary; the operator is responsible for not allowing the team to skip it under time pressure.

---

*See `playbook/05_vsm_reference.md` for the VSM mapping; `playbook/06_requirements_method.md` for the formal-checks sequence run inside Step 4 and Step 5 of the EOD batch; `playbook/04_boundaries.md` for the explicit list of what the Module Build Coach does and does not do.*
