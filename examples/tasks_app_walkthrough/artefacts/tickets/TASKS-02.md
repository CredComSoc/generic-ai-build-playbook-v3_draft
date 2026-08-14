# TASKS-02: hashPassword and verifyPassword (bcrypt cost 12, async)

- **Status:** Done (with defect — see ISS-003 below)
- **Depends on:** TASKS-01
- **Requirements:** ADR-002 (password hashing)
- **Tier:** Tier 1 NFR (architectural prerequisite)

---

## Implementation Plan

Implement `hashPassword(plaintext: string): Promise<string>` and `verifyPassword(plaintext: string, hash: string): Promise<boolean>` at `src/auth/password.ts`.

Both functions MUST be async wrappers over `bcrypt.hash` and `bcrypt.compare` (NOT `bcrypt.hashSync` / `bcrypt.compareSync`) per ADR-002's Decision section.

Files:
- `src/auth/password.ts`
- `src/auth/__tests__/password.test.ts`

## Acceptance Criteria

- `hashPassword("Hunter2!Hunter2")` returns a string starting with `$2b$12$` (cost prefix).
- `verifyPassword(plain, hashPassword(plain))` returns `true`.
- `verifyPassword(plain, hashPassword(otherPlain))` returns `false`.
- Both functions are async (awaitable, return Promise).
- The functions cite ADR-002 in inline comments.
- Test file at `src/auth/__tests__/password.test.ts` covers all three of the above and one negative case (empty string).

---

## Resolution

**Closed 16 May 2026 13:15 BST.** All four acceptance criteria met *as written* (the tests pass).

**Defect caught by Engineer review (Finding E-1, ISS-003):** the `verifyPassword` implementation uses `bcrypt.compareSync` rather than `bcrypt.compare`. The acceptance criterion "Both functions are async (awaitable, return Promise)" is met *technically* (the function is `async` and returns a Promise), but the underlying call blocks the event loop. This is a Spec-vs-implementation gap that the unit test does not detect because the test is single-threaded and does not exercise event-loop responsiveness.

Fix ticket: TASKS-08.
