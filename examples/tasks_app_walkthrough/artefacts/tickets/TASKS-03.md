# TASKS-03: enqueueVerificationEmail and worker handler

- **Status:** Done
- **Depends on:** TASKS-01
- **Requirements:** ADR-010 (email sending — Resend, async, retry-on-failure)
- **Tier:** Tier 1 NFR (architectural prerequisite)

---

## Implementation Plan

Implement two pieces:

1. **The queueing function** at `src/jobs/email.ts`:
   ```typescript
   export async function enqueueVerificationEmail(userId: string): Promise<void>
   ```
   The function looks up the user, generates the verification token, pushes a job to the queue, returns immediately.

2. **The worker handler** at `src/jobs/handlers/sendVerificationEmail.ts`:
   - Calls Resend with the rendered email.
   - On 5xx or network failure, requeues with exponential backoff (1s, 5s, 25s).
   - After third failure, inserts row into `failed_emails` and emits structured log line at `error` level.

Both files cite ADR-010 in inline comments.

Files:
- `src/jobs/email.ts`
- `src/jobs/handlers/sendVerificationEmail.ts`
- `src/jobs/queue.ts` (a tiny wrapper over the existing background-job library)
- `src/jobs/__tests__/email.test.ts`

## Acceptance Criteria

- `enqueueVerificationEmail("user-id")` returns within 50 ms (does not await Resend).
- The job is added to the queue with the correct payload shape.
- Worker handler retries 3 times on Resend 5xx, then writes to `failed_emails`.
- Vitest test covers: enqueue happy path, retry behaviour (mock Resend returning 5xx twice then 200), final-failure persistence (mock Resend returning 5xx three times).
- Functions cite ADR-010.

---

## Resolution

**Closed 16 May 2026 14:50 BST.** All acceptance criteria met. Verified by Governor review G-3 (the `Email service failure does not block registration` Gherkin scenario is covered).
