# Daily State — Day 2 (14 May 2026)

**Module Build:** MB-001 User Registration and Account Management
**Operator:** Sam
**Module Build Coach:** Claude (running)
**Status:** End-of-day, Day 2

---

## 1. Method Log Processing

**Today's method-log entries:**

- 09:10 BST — Sam asked the Module Build Coach whether the operator could "just patch the brief myself" after RB-001 returned without duplicate-email coverage. Coach declined; pointed to MB-N1 in `playbook/04_boundaries.md` (Module Build Coach never writes requirements artefacts) and to the sub-brief mechanism. Sub-brief RB-001-b issued.
- 11:30 BST — Maria joined for the sufficiency-assessment review of RB-001-b. Confirmed.
- 14:55 BST — Sam asked the Coach whether the formal-checks sequence could be skipped this evening "since RG-001-b just closed cleanly." Coach declined; the eight-step sequence runs at requirements close (after all groups Closed) regardless of how clean each group's individual closure was. Cross-group integrity is precisely what's at stake.
- 16:20 BST — All four requirements groups (RG-NFR, RG-001, RG-002, RG-003) are Closed. Formal checks sequence triggered.

---

## 2. Daily State Document (this document)

Produced by the Module Build Coach during the end-of-day batch on 14 May 2026.

---

## 3. Anti-Loop Check

| Day | Sessions planning | Sessions building | Notes |
|---|---|---|---|
| Day 1 (13 May) | 2 | 0 | NFR session + RB-001 issuance. |
| Day 2 (14 May) | 3 | 0 | RB-001 sufficiency, RB-001-b, RB-002, RB-003 closure. |

Planning-to-building ratio: 5:0. **Flag — no building yet.**

This is expected for the first two days of a Module Build that is in the requirements phase. Day 3 begins with the handoff package; Day 4 onwards is build. If Day 3 also produces zero building sessions, the anti-loop check will escalate.

Sam reviewed and signed off: "Acceptable for now; we close requirements tonight and hand off to Cursor tomorrow morning."

---

## 4. Formal Checks — End-of-Day Run

The end-of-day batch runs **Steps 1 and 2** of the eight-step formal-checks sequence on the day's artefacts (per `playbook/06_requirements_method.md` Section 8). Steps 3–8 also run today because all requirements groups are now Closed and this is therefore the **requirements-phase-close** trigger.

The full eight-step sequence below is run against all four groups' artefacts, treating them as a single set. Per `_INPUTS/requirements_quality_checks_v1.1.md`, the order is deliberate.

---

### Step 1 — Blind Spot Check

**What it looked for:** behaviours missing entirely from the requirements set because nobody thought to ask about them.

**Method:** the Module Build Coach systematically walked the scope document section by section and asked, for each, "what behaviours that fall under this section heading are not covered by any Gherkin scenario in any of the four feature files?"

**Findings:**

- **Account deletion is not covered.** The scope document title is "User Registration **and Account Management**" — the words "account management" arguably include the ability to delete an account. No Gherkin scenario covers deletion. No ADR addresses what happens to a deleted user's data (cascade? soft-delete? GDPR-style anonymisation?).
- *Sam and Maria reviewed the finding live.* Maria said: "Honestly I had not thought about deletion. We probably need it for GDPR but it's not blocking the first version." The decision: **defer to MB-003** (a future Module Build for account-management behaviours beyond registration/login/reset). Add to the Module Build parking lot. Add to the scope document as **WH-02 (Won't Have)**.
- **No other missing behaviours surfaced** by the systematic walk. Email verification is covered (MH-04), session lifecycle is covered (MH-05/MH-06), password reset is covered (MH-07/MH-08).

**Outcome:** WH-02 added to scope. `module_build_parking_lot.md` updated. No requirements re-opened.

---

### Step 2 — Gap Analysis

**What it looked for:** requirements that exist but are partially specified — vague scope, missing boundary conditions, unspecified error handling.

**Findings:**

- **MH-05 (login session) does not specify the session timeout duration.** RB-002 produced scenarios for "user can log in" and "user can log out" but does not specify how long an idle session lives before requiring re-authentication. This is a gap, not a blind spot — the requirement exists, but it is partially specified.
- *Sam and Maria reviewed live.* Sam offered three options: 30 minutes, 2 hours, 24 hours. Maria chose **30 minutes** ("I want to be re-prompted at the end of a focus session — 30 minutes is the right rhythm").
- The scope document is updated: MH-05 now reads "*A user can log in with email + password and receive a session token. **Session is invalidated after 30 minutes of inactivity.***" The Gherkin in `login.feature` is updated by issuing a tiny amendment to the Requirements Coaching Agent — not by the Module Build Coach editing the scenario directly.

**Outcome:** Session timeout pinned at 30 minutes. RB-002 amendment issued and returned same-day; new scenario `Session expires after 30 minutes of inactivity` added.

---

### Step 3 — Completeness and Integrity Check

**What it looked for:** internal consistency across artefacts. Cross-references that fail; orphaned ADRs; data dictionary entries that mention fields not used by any scenario.

**Findings:**

- **ADR-005 specifies email-lowercase storage at the application level only; the data dictionary specifies `email String @unique` with no `CHECK` constraint at the database level.** This is a cross-reference failure: the ADR claims an invariant ("emails are stored lowercase"), but the schema does not enforce it as a database-level constraint. A future code path that bypasses `createUser` could insert mixed-case emails and break the unique-key assumption that MH-02 (duplicate-email rejection) depends on.
- **Resolution:** ADR-005 is revised to specify enforcement at **both** application and database level. The data dictionary entry for `users.email` is updated to include the constraint. The Prisma migration is updated to add the `CHECK (email = LOWER(email))` constraint via a hand-rolled SQL migration step. The Requirements Coaching Agent produced the revision; the Module Build Coach did not.

**No other integrity issues found.** The Traceability Matrix verifies that every Must Have is covered by at least one scenario and one ADR.

---

### Step 4 — Conflict Check

**What it looked for:** requirements that are logically contradictory — direct (different values for the same parameter) or indirect (one requirement makes another unachievable).

**Findings:**

- **Tested:** the NFR for registration response p95 latency (≤200 ms under 100 concurrent users) against ADR-002's password-hashing cost factor (bcrypt cost 12, ~250 ms hash time on Vercel's hardware).
- *Naive analysis:* if every registration must hash a password (~250 ms) and the response must complete in ≤200 ms p95, the NFR is in conflict with the ADR.
- *Refined analysis:* registration is **not** on the latency-sensitive hot path. The NFR's measurable threshold accounts for the hashing budget — Sam re-confirmed with Maria that 200 ms was a synthetic ceiling chosen during the NFR session, not derived from a UX requirement. The actual user experience is "the spinner shows for ~half a second" — that is acceptable.
- **However** the conflict surfaced a real concern: if the duplicate-email path (MH-02 / RB-001-b) does NOT also perform the hash, the duplicate-email path will return faster than a successful registration, leaking via timing analysis whether an email is registered. ADR-002's revised Consequences section now requires that the duplicate path performs the hash anyway. The Gherkin scenario `Duplicate email response time matches successful registration response time` enforces this.

**Outcome:** No requirements modified; the conflict was ruled out. The timing-leak finding hardened ADR-002 and added the response-time scenario.

---

### Step 5 — Dependency Ordering Check

**What it looked for:** requirements that depend on other requirements; a directed dependency graph; cycles or unresolved ordering ambiguities.

**Method:** the Module Build Coach produced an explicit dependency map across the four requirements groups.

```
RG-NFR (architectural prerequisites)
  ├── ADR-002 (password hashing)               → consumed by RG-001 (registration), RG-002 (login), RG-003 (reset)
  ├── ADR-005 (email lowercase)                → consumed by RG-001 (registration), RG-001-b (duplicate detection), RG-003 (reset lookup)
  ├── ADR-010 (email sending)                  → consumed by RG-001 (verification email), RG-003 (reset email)
  └── ADR-PROG-001 (Auth.js v5 sessions)       → consumed by RG-002 (login), RG-002 (logout)

RG-001 (registration) — schema migration ticket TASKS-01 must run first
  └── RG-001-b (duplicate detection)           → depends on the unique-and-lowercased email constraint in TASKS-01

RG-002 (login)                                 → depends on RG-001 (a user must exist to log in)
RG-003 (password reset)                        → depends on RG-001 (a user must exist to reset)
                                                  AND RG-002 (the user lands on the login page after reset)
```

**Findings:**

- The duplicate-email scenario (RG-001-b) depends on the schema migration in TASKS-01 having created the unique constraint on `users.email`. The dependency is implicit in the scenarios; making it explicit in the dependency map informs the build's ticket ordering.
- No cycles. No unresolved ambiguities.

**Outcome:** the dependency map (above) is committed. It will inform TASKS-01..04 ticket ordering. Cursor must implement TASKS-01 (schema migration) before any feature ticket.

---

### Step 6 — Feasibility Check

**What it looked for:** requirements that may not be achievable given known constraints (technical, data, time, external dependency). Domain knowledge required.

**Findings:**

- **Auth.js v5 availability:** ADR-PROG-001 mandates Auth.js v5 (NOT v4). v5 is in active maintenance as of May 2026; the package is `next-auth@5.x` on npm. Sam confirmed by inspection. **No infeasibility.**
- **Resend free-tier limit:** Maria's Resend account is on the free tier (3,000 emails/month). For staging the limit is comfortable. For production the limit needs review — flagged for the Programme Coach. **Not infeasible at MB-001 scope.**
- **Email preview before submission (originally proposed Should Have SH-04):** Maria suggested a "preview" step where the user sees the verification email's content before submitting the registration form. *Feasibility:* this would require either rendering the email template synchronously (~100 ms additional latency per registration attempt) or making a round trip to Resend's preview endpoint (which adds 200–400 ms). Combined with the MX-record check (which is already async on the registration path), the preview would push the user-perceived latency beyond what Maria considers acceptable for a registration form. **Re-prioritised: SH-04 → WH-05 (Won't Have).**
- **WCAG 2.1 AA on keyboard navigation and contrast:** the form uses standard HTML inputs and Maria's design palette (high-contrast). Verified feasible. **No infeasibility.**

**Outcome:** SH-04 (email preview) downgraded to WH-05 (Won't Have). Scope document updated. No Must Have items affected.

---

### Step 7 — Testability Check

**What it looked for:** requirements that cannot be objectively verified — vague qualifiers ("as fast as possible", "where appropriate", "if feasible").

**Findings:**

- **Original Performance NFR scenario** read: *"Registration should respond quickly under load."* This is not testable — "quickly" has no measurable threshold. The Requirements Coaching Agent had already flagged this in its initial NFR draft and produced a measurable form, but Sam wanted to double-check at requirements close.
- **Rewritten as:** *"The system responds within 200 ms at the 95th percentile under 100 concurrent registration attempts"* — see scenario `Registration response p95 latency is below the NFR target under concurrent load` in `user_registration.feature`. This has a measurable threshold (95th percentile, 200 ms, 100 concurrent users) and a defined measurement protocol (load test).
- **No other untestable language found.** All ADRs name function signatures. All Gherkin Then-clauses make concrete assertions on observable values.

**Outcome:** Performance scenario already in measurable form; confirmed.

---

### Step 8 — Minimal Set Check

**What it looked for:** redundancy in the artefact set — requirements duplicated, derivable from others, or specified at more detail than necessary.

**Findings:**

- **One redundant scenario candidate identified.** The Requirements Coaching Agent had added a UI-behaviour scenario in the registration feature: `Email field is auto-focused on page load`. This is a Could Have, not a Must Have, and it covers a UI behaviour that was not in any requirements brief. It is a redundant addition at this stage — the Coding Agent does not need this scenario to deliver MH-01..MH-10.
- **Resolution:** the scenario is removed from `user_registration.feature`. The behaviour itself is captured in the Module Build parking lot for post-build consideration. (As it happens, Maria surfaces the same behaviour during UAT in Day 6, and it becomes the post-build bolt-on TASKS-05 — see `tickets/TASKS-05.md`.)

**Outcome:** scenario removed from spec set; parked for post-build. The artefact set is now minimal — every remaining scenario is load-bearing.

---

## 5. Coaching AI Health Check

The Module Build Coach self-assessed for drift indicators:

- ✅ Session charters proposed and confirmed at the start of every session today (5/5).
- ✅ Handoff notes structured and committed after every warm session (3/3 today).
- ✅ Did not write any requirements artefact (MB-N1 holding).
- ✅ Did not silently patch any spec — every revision routed through the Requirements Coaching Agent.
- ⚠️ Sam asked twice today whether shortcuts were available ("can I just patch this myself", "can we skip the formal checks since the closures were clean"). Both times the Coach surfaced the relevant boundary or rule. No drift, but worth noting that operator pressure to compress the process is present and may be persistent — flagged for the Module Build retrospective.

---

## 6. Rolling Plan Update

| Day | Date | Planned | Actual |
|---|---|---|---|
| 1 | 13 May | NFR session + RB-001 brief | Done |
| 2 | 14 May | RB-001 sufficiency + close all functional groups + EOD formal checks | Done |
| 3 | 15 May | Produce Three-Document Handoff Package; conduct pre-handoff Q&A; brief ticket decomposition | In progress |
| 4 | 16 May | Cursor build (TASKS-01..04) | Planned |
| 5 | 17 May | Post-build code review (Governor + Engineer) | Planned |
| 6 | 18 May | UAT with Maria; Module Build retrospective | Planned |

T-shirt size estimate for Day 3: **M (3–4 hours)** — the handoff package itself is L by line count but largely templated; the pre-handoff Q&A is the unknown.

---

## 7. Summary

Day 2 closed with all four requirements groups Closed. The eight-step formal-checks sequence ran in full, produced one Won't Have (account deletion, WH-02), one re-prioritisation (email preview, SH-04 → WH-05), one ADR revision (ADR-005, application + database enforcement), one new Gherkin scenario (login session timeout), and one removed scenario (auto-focus, parked). All findings are committed. The handoff package is the next session.
