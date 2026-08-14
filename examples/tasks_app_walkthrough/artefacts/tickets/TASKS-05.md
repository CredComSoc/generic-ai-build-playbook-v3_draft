# TASKS-05: Auto-focus email field on registration page

- **Status:** Done
- **Depends on:** TASKS-04 (registration form)
- **Tag:** `post-build bolt-on`
- **Surfaced by:** UAT session with Maria, 18 May 2026 11:30 BST
- **Requirements:** No Gherkin scenario in spec set (this is a UAT-surfaced UX improvement, not a spec change). Captured in `module_build_parking_lot.md` during the Day 2 Minimal Set Check (Step 8) and surfaced again by Maria during UAT.

---

## Why this ticket exists *before* implementation

Per `coding_agent_rules.md` Section 7 (Post-build and UAT-triggered changes — the bolt-on protocol):

> Any change not covered by the original ticket decomposition — including bug fixes surfaced by post-build code review, UAT-surfaced improvements raised by the founder, polish requested after the initial build — MUST be ticketed BEFORE implementation.

This ticket file was committed to the repo on 18 May 2026 12:05 BST in commit `chore(TASKS-05): Add ticket for auto-focus on registration email field` BEFORE Cursor was instructed to implement the change. The implementation commit `feat(TASKS-05): Auto-focus email field on registration page (post-build bolt-on)` followed at 12:18 BST.

The reason for the protocol: in MB-001's predecessor methodology iterations, UAT-surfaced "small" changes were silently fixed without tickets. The result was that the post-build state of the codebase did not match any approved decomposition, and the `issues.md` did not capture the change. Per the LLM Test Data Generator retrospective FW-03 / FW-04, the structural fix is that every post-build change goes through a ticket first.

## Implementation Plan

Add the `autoFocus` attribute to the email `<input>` in `src/components/RegistrationForm.jsx`. The attribute is a standard HTML/React attribute; no new dependencies required. Update the existing Playwright e2e test `e2e/auth/register.spec.ts` to assert that the email field is focused on page load.

Files to modify:
- `src/components/RegistrationForm.jsx` (add `autoFocus` to the email input)
- `e2e/auth/register.spec.ts` (add the focus assertion)

## Acceptance Criteria

- The email field on the registration form is focused on page load.
- The Playwright test asserts `await expect(page.locator('input[name="email"]')).toBeFocused()` after the page loads.
- The commit subject references TASKS-05.
- The commit body contains the `[post-build bolt-on]` marker and the UAT reference.
- The `issues.md` entry for ISS-007 is updated to "Closed" with the commit reference.

---

## Resolution

Closed 18 May 2026 12:18 BST.

Commit: `feat(TASKS-05): Auto-focus email field on registration page (post-build bolt-on)`

Commit body excerpt:

```
[post-build bolt-on] Surfaced during UAT 2026-05-18 with Maria.

Maria observed that on the registration page she had to click into the
email field after the page loaded. This is a small UX paper cut. Added
autoFocus to the email <input> in RegistrationForm.jsx.

Design decision: autoFocus on the first form field is a well-established
pattern for single-purpose forms. Did not add to login or password reset
forms in this commit since those are out of scope for this bolt-on.
Both can be addressed in MB-002 if Maria wants the same behaviour there.

Concern: autoFocus can be disorienting on screen readers in some cases.
Maria's device (a MacBook with VoiceOver disabled) is not affected.
Flagged for future accessibility review when we add WCAG audit tooling.

No deviation from specification — this is a post-build bolt-on, not a
spec change. The behaviour was previously parked in the Module Build
parking lot (Day 2 Minimal Set Check finding) and Maria confirmed during
UAT she would like it added.
```

`issues.md` entry ISS-007 updated to Closed with reference to this commit.
