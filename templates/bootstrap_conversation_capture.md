# Bootstrap Conversation Capture

## Purpose

The Bootstrap Conversation Capture is the structured notes document produced alongside the recording for each Stage 1 Programme bootstrapping conversation. It captures, in a schematised form, which of the nine topics were covered, the key points surfaced, direct quotes, and the unresolved questions that emerged. It is not a verbatim transcript — the full transcript is a separate artefact. The capture document is the structured index that makes the transcript searchable and allows the Programme Coach to produce the Stage 2 thematic analysis paper efficiently. One capture document is produced per session.

## When to create / When to update

**Create:** During or immediately after each Stage 1 bootstrapping session. The Programme Coach produces the capture alongside the recording. File in `programme/bootstrap/conversations/session-N-capture_YYYY-MM-DD.md`.

**Update:** If the human team reviews the capture and corrects a mischaracterisation, update the document and note the correction. Do not update after Stage 2 begins — the thematic analysis paper is produced from the captures as they stood at Stage 1 close.

## Schema

```yaml
session_id: string               # e.g. "BS-001" — bootstrapping session, sequential
date: ISO-8601                   # date of the session
participants:
  - name: string
    role: string                 # e.g. "Founder", "Programme operator", "Technical lead"
recording_link: string           # link to audio/video recording
transcript_path: string          # path to transcript file in Programme Working Repo

topics_covered:
  direction_and_vision:
    discussed: yes | no
    key_points: [string]         # bullet-point summary of what was said
    notable_quotes: [string]     # direct quotes, attributed by speaker name
  scope:
    discussed: yes | no
    key_points: [string]
    notable_quotes: [string]
  priority:
    discussed: yes | no
    key_points: [string]
    notable_quotes: [string]
  duration:
    discussed: yes | no
    key_points: [string]
    notable_quotes: [string]
  resourcing:
    discussed: yes | no
    key_points: [string]
    notable_quotes: [string]
  ways_of_working:
    discussed: yes | no
    key_points: [string]
    notable_quotes: [string]
  moscow_initial:
    discussed: yes | no
    items:
      - description: string
        classification: M | S | C | W
    notable_quotes: [string]
  deliverables_outcomes:
    discussed: yes | no
    key_points: [string]
    notable_quotes: [string]
  eject_triggers:
    discussed: yes | no
    items: [string]              # list of named eject or failsafe triggers
    notable_quotes: [string]

unresolved_questions: [string]   # questions that surfaced but were not resolved in this session
next_session_proposed: string | null  # proposed topic or date for the next session
```

## Template body

```markdown
# Bootstrap Conversation Capture — {{Session ID}}

**Date:** {{date}}
**Session:** Bootstrapping Session {{N}} — {{short description}}
**Recording:** {{link to recording}}
**Transcript:** `{{programme/bootstrap/conversations/transcript-N_YYYY-MM-DD.md}}`

**Participants:**

| Name | Role |
| :--- | :--- |
| {{Name}} | {{Role}} |

---

## Topics Covered

### Direction and Vision

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}
- {{Point 2}}

**Notable quotes:**
> "{{Quote}}" — {{Speaker}}

---

### Scope

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}

**Notable quotes:**
> "{{Quote}}" — {{Speaker}}

---

### Priority

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}

---

### Duration

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}

---

### Resourcing

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}

---

### Ways of Working

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}

---

### Initial MoSCoW

**Discussed:** {{Yes | No}}

| Description | Classification |
| :--- | :--- |
| {{Item}} | {{M \| S \| C \| W}} |

**Notable quotes:**
> "{{Quote}}" — {{Speaker}}

---

### Deliverables and Outcomes

**Discussed:** {{Yes | No}}

**Key points:**
- {{Point 1}}

---

### Eject Triggers and Failsafes

**Discussed:** {{Yes | No}}

**Named triggers:**
- {{Trigger 1 — specific condition under which the Programme would be paused or terminated}}

---

## Unresolved Questions

- {{Question 1 — surfaced but not resolved in this session}}
- {{Question 2}}

---

## Next Session

{{Proposed topic or date for the next bootstrapping session, or "Not yet proposed"}}
```

## Example

```markdown
# Bootstrap Conversation Capture — BS-001

**Date:** 2026-04-27
**Session:** Bootstrapping Session 1 — Direction, Scope, and Priority
**Recording:** https://drive.example.com/file/bootstrap-session-1-recording
**Transcript:** `programme/bootstrap/conversations/transcript-1_2026-04-27.md`

**Participants:**

| Name | Role |
| :--- | :--- |
| Tom | Programme operator |
| Dil | Founder |
| Paul | Technical lead |
| Yani | Developer |

---

## Topics Covered

### Direction and Vision

**Discussed:** Yes

**Key points:**
- The Programme's long-term direction is a robust, accurate, and reliable graph of local business obligations on a real-time basis
- The graph should enable clearing (multilateral offset of invoices) and analytical queries (payment behaviour, business network visualisation)
- The team is confident this is the right direction; the remaining question is sequencing — what to build first

**Notable quotes:**
> "I'm seeing this very strongly as almost like two services. There's the 'build the graph from ingested data' service, which is almost headless. And then there's the front end that asks questions of the graph." — Dil

> "There, is our asset. And it doesn't degrade over time, it doesn't have bitrot, it doesn't have dependencies." — Dil (on requirements as the durable asset)

---

### Scope

**Discussed:** Yes

**Key points:**
- The Programme's first phase focuses on the Insight Membership product: invoice ingestion, graph construction, and member-facing payment timing insights
- Geographic visualisation and entity enrichment are explicitly out of scope for Phase 1
- QuickBooks connector is deferred; Xero is the only data source for Phase 1

**Notable quotes:**
> "I'm pretty sure that if we start at the ingestion point and lock in each module sequentially, we will massively mitigate the risk of scope creep and churn." — Tom

---

### Priority

**Discussed:** Yes

**Key points:**
- NFRs must be specified before functional requirements — they condition architectural choices
- Data ingestion is the first module because without it nothing else can be built
- Auth is a critical-path decision but the approach (build vs borrow; cross-ecosystem vs per-module) is unresolved

**Notable quotes:**
> "Do you build an auth system that's going to work across one's ecosystem, or do you build it project by project?" — Dil

---

### Duration

**Discussed:** Yes

**Key points:**
- The Programme is long-term (years, not months)
- Individual Module Builds are expected to be 3–7 days each
- The team wants to commit to a start-build date by the end of the April 28th session

---

### Resourcing

**Discussed:** Yes

**Key points:**
- Tom and Dil handle requirements and coaching sessions
- Paul and Yani handle build sessions (with one of Tom/Dil present)
- Yani has demonstrated working Xero OAuth integration using Codex — this de-risks the first Module Build

---

### Ways of Working

**Discussed:** Yes

**Key points:**
- Build sessions: one person from requirements side (Tom or Dil) + one from development side (Paul or Yani)
- Paul and Yani to receive a written summary of the coaching process rather than attending all requirements sessions
- Weekly dependency monitoring check (minimum); dedicated mailbox for Xero/QuickBooks API change announcements

---

### Initial MoSCoW

**Discussed:** Yes

| Description | Classification |
| :--- | :--- |
| Xero invoice ingestion via OAuth and webhooks | M |
| Platform-agnostic canonical invoice schema | M |
| Obligation graph construction in PostgreSQL | M |
| Member-facing payment timing insights (basic) | M |
| Multi-organisation Xero support | M |
| Geographic entity enrichment | W |
| QuickBooks connector | W |
| Multilateral clearing engine | S |

**Notable quotes:**
> "Your requirements almost as subroutines, or as functions. You could have libraries of requirements over time." — Dil

---

### Deliverables and Outcomes

**Discussed:** Yes

**Key points:**
- Phase 1 deliverable: a working Insight Membership platform that shows payment timing data for connected Xero organisations
- Success is measured by: member activation (Xero connected), data freshness (webhook-driven, near real-time), insight quality (payment patterns visible)

---

### Eject Triggers and Failsafes

**Discussed:** Partially

**Named triggers:**
- Xero changes its API or pricing in a way that makes ingestion unviable — pause and reassess before continuing
- A Module Build produces no working artefact after two sprints — trigger course-correction signal and review

---

## Unresolved Questions

- Auth strategy: build vs borrow; cross-ecosystem vs per-module (Paul to research options)
- Xero pricing: financial services partner eligibility (Dil to investigate)
- When should a Module Build be considered failed and abandoned?

---

## Next Session

Session 2 (provisionally 28 April 2026): Complete MoSCoW classification, confirm eject triggers, agree start-build date.
```

## Notes for the maintaining agent

1. **This document is Stage 1 input to Stage 2.** The Programme Coach reads all capture documents when producing the thematic analysis paper. Ensure the key points and notable quotes are accurate — they will be cited in the analysis.

2. **Notable quotes are direct quotations.** Do not paraphrase or clean up spoken language. The thematic analysis paper depends on attributable direct quotations. If you are uncertain whether a quote is exact, mark it with "[approximate]".

3. **Unresolved questions carry forward.** Any question not resolved in this session must be tracked either in the next capture document's "Unresolved Questions" section or in the programme parking lot. Do not let questions vanish without a record.

4. **All nine topics have entries.** Even if a topic was not discussed, mark it `discussed: no`. Do not omit a topic section because it was not covered — the absence of discussion is itself information for the Stage 2 analysis.

5. **One capture per session.** If a bootstrapping series runs across multiple days, each session gets its own capture document. The transcript covers the same session. Do not combine sessions into one document.
