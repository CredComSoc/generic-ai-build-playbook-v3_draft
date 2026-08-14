# Handoff Note — Session 3: Three-Document Handoff Package and Pre-Handoff Q&A

**Date:** 15 May 2026
**Session:** Session 3 — Handoff package authoring; pre-handoff Q&A; Cursor ticket decomposition review
**T-shirt size:** M (3 hours)
**Status:** Complete

---

## What Was Decided

1. **Three-Document Handoff Package produced as three distinct files.** `handoff_brief.md`, `coding_agent_rules.md`, and the `specs/` directory are three separate filesystem objects. Sam considered combining them into a single Cursor prompt ("would it be easier to just paste everything into one document?"). The Module Build Coach declined per MB-N5 and pointed to `playbook/07_handoff_package.md` Section 2 (the anti-conflation rule). The three files were authored as three distinct write actions.

2. **Pre-handoff Q&A surfaced ambiguity in email-sending behaviour.** Cursor (in plan mode) asked three questions; Question 1 exposed a real gap (no ADR specifying email service, sync/async behaviour, or failure handling). The Module Build Coach did NOT silently patch the Gherkin scenario. RG-NFR was reopened; sub-brief RB-NFR-b issued; ADR-010 produced; RG-NFR re-closed. Round 2 Q&A clean. Full record in `log/pre_handoff_qa.md`.

3. **Cursor's ticket decomposition: same as the Module Build Coach's recommended decomposition, plus a TASKS-00 chore for Vitest and Playwright scaffolding.** Approved.

---

## What Was Parked

- Resend free-tier limit needs Programme-level decision before production (MB-001-PL-06; escalated to Programme Coach as PROG-PL-01).
- Tasks Programme has no shared CI baseline (MB-001-PL-07; escalated to Programme Coach as PROG-PL-02).

---

## Implications Surfaced

- The pre-handoff Q&A is doing real work. The 45-minute investment surfaced a gap that would otherwise have produced silent implementation choices in the registration code (sync vs async email; arbitrary email service; arbitrary failure protocol).
- The three-file handoff structure held throughout. At no point was there a "single combined document" version. Sam's instinct to combine was caught by the rule, not by his vigilance — the rule earned its keep.
- The cycle "ambiguity surfaced → sub-brief → ADR → spec updated → re-Q&A" took 25 minutes of clock time. This is fast enough that it does not feel like overhead. The retrospective should note this — fast-iteration sub-briefs are a viable mode.

---

## Next Session

Session 4 (Day 4 morning): Cursor begins the build with TASKS-00 (scaffolding), then TASKS-01..04 (Tier 1 NFRs first, then registration). Module Build Coach monitors via the commit log throughout the day.
