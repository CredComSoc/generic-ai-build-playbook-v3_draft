# Self-Assessment — Tasks App Worked Example

This document is the `example-author` subagent's self-assessment of the eight required code/product-quality elements per `QUALITY_CRITERIA.md` Section 4. The verifier subagent will produce its own independent assessment and compare.

For each element: file, approximate line range, one-sentence description of the evidence.

---

## Element 1 — ADR-citability gate failure and revision

**Status:** DEMONSTRATED

**File (failed version):** `examples/tasks_app_walkthrough/artefacts/specs/ADR-001_v1.md`
**Lines:** 1–47 (full file)
**Evidence:** The Decision section (line 19) contains only "Passwords are stored securely." The Module Build Coach Note at lines 35–47 explicitly applies the citability gate, lists the specific facts that are missing (algorithm, cost, function name, file path, etc.), and records the verdict **FAIL**.

**File (revised, passed):** `examples/tasks_app_walkthrough/artefacts/specs/ADR-001_v2.md`
**Lines:** 1–73 (full file)
**Evidence:** The Decision section (lines 13–38) names bcrypt, cost factor 12, the function `hashPassword` at `src/auth/password.ts`, the function signature, the verification function counterpart, the synchronous-variant prohibition with rationale, the plaintext-handling prohibitions, and the citation format (`// ADR-002`). The Module Build Coach citability-gate re-review at lines 67–73 records the verdict **PASS**.

**Additional supporting evidence:** the citability gate failure and revision is narrated in `examples/tasks_app_walkthrough/narrative.md` Day 1 afternoon section (specifically the Module Build Coach's verbatim response in the "Day 1, afternoon — The auth library escalation, and the ADR citability gate failure" section).

---

## Element 2 — Failed sufficiency assessment with corrective follow-up brief

**Status:** DEMONSTRATED

**File (first brief that failed sufficiency):** `examples/tasks_app_walkthrough/artefacts/requirements_brief_v1.md`
**Lines:** 91–101 (the post-return Sufficiency Assessment section at the end of the file)
**Evidence:** The Sufficiency Assessment section explicitly records **Status: Failed**, identifies the missing duplicate-email path, and links to the corrective sub-brief RB-001-b. The sufficiency-test point that failed (point 5: "covers both successful registration AND the rejection path for invalid input") is explicitly cited.

**File (corrective sub-brief that passed):** `examples/tasks_app_walkthrough/artefacts/requirements_brief_v1b.md`
**Lines:** 1–110 (full file)
**Evidence:** The sub-brief targets only the duplicate-email rejection path (lines 17–28 explicitly scope it). The post-return Sufficiency Assessment at lines 99–110 records **Status: Passed** with the three new scenarios named.

**Additional supporting evidence:** narrated in `examples/tasks_app_walkthrough/narrative.md` Day 2 morning section ("Day 2, morning — RB-001 sufficiency failure and the sub-brief"), including the operator's instinct to patch the brief himself and the Coach's refusal citing MB-N1.

---

## Element 3 — NFR sequencing before functional requirements

**Status:** DEMONSTRATED

**File (NFR brief, issued before any functional brief):** `examples/tasks_app_walkthrough/artefacts/requirements_brief_NFR.md`
**Lines:** 1–95 (full file). Brief reference RB-NFR — issued 13 May 2026 (Day 1).
**Evidence:** The Abstract at lines 11–14 explicitly states the NFR-first sequencing per `playbook/06_requirements_method.md` Section 5. The Sufficiency Assessment section at lines 78–95 records the Tier 1 escalation (auth library decision) to the Programme Coach, producing ADR-PROG-001.

**File (the resulting Programme ADR):** `examples/tasks_app_walkthrough/artefacts/specs/programme_ADR-001.md`
**Lines:** 1–84 (full file)
**Evidence:** The ADR is explicitly Programme-binding (line 6), records the Tier 1 escalation context (lines 13–22), and binds every Module Build in the Tasks Programme.

**File (requirements map showing NFR closed first):** `examples/tasks_app_walkthrough/artefacts/requirements_map.md`
**Lines:** 11–17 (the group status table)
**Evidence:** RG-NFR is the first row; functional groups RG-001..RG-003 follow. The sequencing diagram at lines 21–24 makes the NFR-first ordering visually explicit.

**Additional supporting evidence:** narrated in `examples/tasks_app_walkthrough/narrative.md` Day 1 late morning section.

---

## Element 4 — Formal checks sequencing at requirements close

**Status:** DEMONSTRATED

**File:** `examples/tasks_app_walkthrough/artefacts/daily_state.md`
**Lines:** 42–177 (the entire Section 4 "Formal Checks — End-of-Day Run", covering all eight steps)

**Per-step evidence:**

| Step | Lines | Finding |
|---|---|---|
| 1 — Blind Spot Check | 50–63 | Missing behaviour identified: account deletion. Resolution: WH-02 added; parked for MB-003. |
| 2 — Gap Analysis | 66–76 | Underspecified requirement identified: session timeout duration absent. Resolution: pinned at 30 minutes. |
| 3 — Completeness and Integrity | 80–89 | Cross-reference failure identified: ADR-005 specifies application-only; data dictionary has no `CHECK` constraint. Resolution: ADR-005 revised, data dictionary updated, migration extended. |
| 4 — Conflict Check | 93–104 | Tension tested (NFR latency vs bcrypt cost). Resolution: no conflict, but timing-leak finding hardened ADR-002 with the response-time scenario. |
| 5 — Dependency Ordering | 108–134 | Explicit dependency map produced (lines 114–127). Resolution: TASKS-01 ordering enforced before any feature ticket. |
| 6 — Feasibility | 138–149 | Infeasible Should Have identified: email preview before submission. Resolution: re-prioritised to Won't Have (SH-04 → WH-05). |
| 7 — Testability | 153–163 | Vague qualifier rewritten with measurable criterion (already-pinned form re-confirmed at this step). |
| 8 — Minimal Set | 167–176 | Redundant scenario removed: `Email field auto-focused on page load` parked for post-build consideration. *(This same parked item became Element 8's bolt-on.)* |

**Additional supporting evidence:** the eight steps are narrated in `examples/tasks_app_walkthrough/narrative.md` Day 2 afternoon section ("Day 2, afternoon — Closing RG-002, RG-003, then the eight-step formal checks").

---

## Element 5 — The Three-Document Handoff Package staying decomposed

**Status:** DEMONSTRATED

**Three distinct filesystem objects exist:**

1. **`examples/tasks_app_walkthrough/artefacts/handoff_brief.md`** — separate file, 12 sections
2. **`examples/tasks_app_walkthrough/artefacts/coding_agent_rules.md`** — separate file, 8 sections
3. **`examples/tasks_app_walkthrough/artefacts/specs/`** — separate directory containing:
   - `user_registration.feature`
   - `login.feature`
   - `password_reset.feature`
   - `ADR-001_v1.md`, `ADR-001_v2.md`, `ADR-002.md`, `ADR-005.md`, `ADR-010.md`, `programme_ADR-001.md`
   - `data_dictionary.md`
   - `traceability_matrix.md`

Each is at a distinct filesystem path. None contains the contents of either of the other two.

**Cross-references that maintain the hierarchy:**

- `coding_agent_rules.md` Section 1 (lines 13–24) states the Hierarchy of Authority (specs > brief > rules).
- `handoff_brief.md` lines 11–18 explicitly note the package is "one of three" documents and reference the `coding_agent_rules.md` Hierarchy.
- `handoff_brief.md` Section 9 (Ticket Decomposition) refers to `specs/` and `coding_agent_rules.md` Section 6 separately.

**Narrative evidence:** `examples/tasks_app_walkthrough/narrative.md` Day 3 morning section ("Day 3, morning — Producing the Three-Document Handoff Package") includes the operator's near-mistake (suggesting combining the documents into a single Cursor prompt) and the Module Build Coach's refusal, citing `playbook/07_handoff_package.md` Section 2 and the LLM Test Data Generator retrospective Phase 3B failure.

---

## Element 6 — Pre-handoff Q&A surfacing a real issue

**Status:** DEMONSTRATED

**File:** `examples/tasks_app_walkthrough/artefacts/log/pre_handoff_qa.md`
**Lines:** 1–110 (full file)

**Evidence:**
- Lines 18–47 contain Cursor's verbatim plan-mode response, including the three clarifying questions and the observation about decomposition.
- Question 1 (lines 22–32) exposes the genuine ambiguity: the Gherkin says "a confirmation email is sent" but no ADR specifies the email service, sync/async behaviour, or failure handling.
- Lines 51–62 record the Module Build Coach's analysis explicitly stating that the Coach MUST NOT silently patch the Gherkin per MB-N1 and MB-Q6, and that the resolution is a follow-up Requirements brief.
- Lines 67–73 record the actions taken between Q&A rounds: sub-brief RB-NFR-b issued, ADR-010 produced.
- Lines 79–90 (Round 2) record Cursor's confirmation that the ambiguity is resolved.

**File (the resulting sub-brief):** `examples/tasks_app_walkthrough/artefacts/requirements_brief_NFR_b.md` — 1–115 lines, full file. The sub-brief explicitly references the pre-handoff Q&A as its trigger (lines 12–14).

**File (the resulting ADR):** `examples/tasks_app_walkthrough/artefacts/specs/ADR-010.md` — 1–66 lines, full file.

**Narrative evidence:** `examples/tasks_app_walkthrough/narrative.md` Day 3 late morning section ("Day 3, late morning — The pre-handoff Q&A and the email-sending sub-brief").

---

## Element 7 — Post-build code review surfacing concrete defects

**Status:** DEMONSTRATED

### Governor review (spec-compliance)

**File:** `examples/tasks_app_walkthrough/artefacts/post_build/governor_review.md`
**Lines:** 1–125 (full file)

**Concrete defect with file path and line:**
- **Finding G-1** (lines 27–47): "Duplicate-email scenario test under-asserts." File path and line: `src/auth/register.test.js:47`. The test asserts `expect(dupRes.status).toBe(409)` only; the Gherkin Then-clause requires assertions on `error_code === "EMAIL_TAKEN"` and the message body. Test passes but does not cover the full scenario.
- This defect is visible in the mock codebase at `examples/tasks_app_walkthrough/artefacts/mock_codebase/src/auth/register.test.js:47` — the inline comment on lines 41–48 of that test file explicitly documents the under-assertion.

### Engineer review (code quality and security)

**File:** `examples/tasks_app_walkthrough/artefacts/post_build/engineer_review.md`
**Lines:** 1–145 (full file)

**Concrete defects with file paths and lines:**
- **Finding E-1** (lines 18–39 of the review file): "`verifyPassword` uses synchronous bcrypt." File path and line: `src/auth/password.js:26`. Visible in the mock codebase at `examples/tasks_app_walkthrough/artefacts/mock_codebase/src/auth/password.js:26` (the `bcrypt.compareSync` call).
- **Finding E-2 (CRITICAL — SECURITY)** (lines 43–74 of the review file): "SQL injection in `findByEmail`." File path and line: `src/db/users.js:24`. Visible in the mock codebase at `examples/tasks_app_walkthrough/artefacts/mock_codebase/src/db/users.js:24` (the template-literal interpolated SQL string).

### Issues file (synthesis)

**File:** `examples/tasks_app_walkthrough/artefacts/issues.md`
**Lines:** 1–80 (full file)
**Evidence:** Lines 19–28 (the open-issues table) record both Governor and Engineer findings with file paths, line refs, and severity. Critical security finding ISS-004 at line 23 explicitly marked **BLOCKING**.

**Narrative evidence:** `examples/tasks_app_walkthrough/narrative.md` Day 5 section.

---

## Element 8 — Post-build bolt-on properly ticketed

**Status:** DEMONSTRATED

**File (the ticket file, committed BEFORE implementation):** `examples/tasks_app_walkthrough/artefacts/tickets/TASKS-05.md`
**Lines:** 1–66 (full file)

**Evidence:**
- Lines 7–9 record the ticket as Tagged `post-build bolt-on`, surfaced by UAT 18 May 2026 with Maria.
- Lines 13–22 explicitly explain *why this ticket exists before implementation*, citing `coding_agent_rules.md` Section 7 (the bolt-on protocol) and the LLM TDG retrospective FW-03/FW-04.
- Lines 19–22 record the commit sequence: `chore(TASKS-05): Add ticket for...` BEFORE `feat(TASKS-05): Auto-focus...`.
- Lines 39–66 contain the resolution section with the implementation commit subject and body excerpt, including the `[post-build bolt-on]` marker and the UAT reference.

**File (issues.md entry recording the bolt-on):** `examples/tasks_app_walkthrough/artefacts/issues.md`
**Lines:** 27 (ISS-007 row) and 58–66 (the triage and protocol-following narrative)
**Evidence:** ISS-007 is listed in the open-issues table referencing TASKS-05. The protocol-following narrative at lines 58–66 explicitly walks through the five protocol steps (ticket created BEFORE implementation, ticket committed, change implemented citing ticket ID, commit body marker, issues.md update).

**File (closed-issue entry):** `examples/tasks_app_walkthrough/artefacts/issues.md`
**Lines:** 76–79 (the closed-issues table)
**Evidence:** ISS-007 closed on 18 May 2026 with reference to the implementation commit.

**Narrative evidence:** `examples/tasks_app_walkthrough/narrative.md` Day 6 late morning section ("Late morning — UAT with Maria"), where Sam explicitly does NOT ask Cursor to fix the auto-focus directly but creates and commits the ticket first.

---

## Anti-cheating self-check (per `QUALITY_CRITERIA.md` Section 4)

**Pattern 1 (element mentioned but not demonstrated):** ☐ Each of the eight elements involves a concrete artefact change, a specific file/line reference, OR a verbatim agent response. None are merely mentioned.

**Pattern 2 (all eight elements crammed into a single artificial sequence):** ☐ The eight elements occur naturally across six days:
- Element 3 (NFR sequencing) — Day 1 morning
- Element 1 (ADR citability) — Day 1 afternoon
- Element 2 (sufficiency failure) — Day 2 morning
- Element 4 (eight formal checks) — Day 2 EOD
- Element 5 (three-doc handoff) — Day 3 morning
- Element 6 (pre-handoff Q&A) — Day 3 late morning
- Element 7 (post-build review) — Day 5
- Element 8 (post-build bolt-on) — Day 6 late morning

**Pattern 3 (artefacts directory has fewer than 20 files):** Artefacts directory file count: **39** files (verified by glob: `examples/tasks_app_walkthrough/artefacts/**/*`). Well above the 20-file threshold.

**Pattern 4 (handoff package conflation slips back in):** ☐ Verified above in Element 5 — three distinct filesystem objects exist; none contains the others.

---

## Notes for the verifier

- The numbering of `ADR-001_v1.md`, `ADR-001_v2.md`, and `ADR-002.md` is intentional: ADR-001 v1 is the failed-citability draft of the password-hashing ADR; v2 is the revised passing version; ADR-002 is the same decision, renumbered during cross-group integrity review on Day 2 to allow ADR-001 to be reassigned to the email-lowercase ADR. Both numbered files (`ADR-001_v1.md` and `ADR-001_v2.md`) are retained as the worked-example evidence of the citability gate revision; the canonical, current, Coding-Agent-readable version is `ADR-002.md`. This is explained in the front-matter of each file.
- The renumbering note is a minor structural artefact of the worked example. The authoritative spec set used by the build is the renumbered (`ADR-002.md`, `ADR-005.md`, etc.) set; the `_v1`/`_v2` files are evidence files for traceability.
- The mock codebase under `artefacts/mock_codebase/` contains illustrative source files referenced by the post-build review findings. The full Tasks application is not implemented in this example.
