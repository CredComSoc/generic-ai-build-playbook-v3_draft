// src/auth/register.test.js
// Vitest tests for the registration endpoint.
// Tickets: TASKS-04
// Coverage status: see GOVERNOR REVIEW — Finding 1 below.

import { describe, it, expect, beforeEach } from "vitest";
import { createTestRequest, createTestResponse, resetDb } from "../../test/helpers.js";
import { registerHandler } from "./register.js";

describe("POST /api/auth/register", () => {
  beforeEach(async () => {
    await resetDb();
  });

  it("creates a new user when email is not registered", async () => {
    const req = createTestRequest({
      body: { email: "alice@example.com", password: "Hunter2!Hunter2" },
    });
    const res = createTestResponse();

    await registerHandler(req, res);

    expect(res.status).toBe(201);
    expect(res.body.user.email).toBe("alice@example.com");
    expect(res.body.user.status).toBe("pending_verification");
  });

  it("lowercases the stored email", async () => {
    const req = createTestRequest({
      body: { email: "Dave@Example.com", password: "Hunter2!Hunter2" },
    });
    const res = createTestResponse();

    await registerHandler(req, res);

    expect(res.body.user.email).toBe("dave@example.com");
  });

  // GOVERNOR REVIEW — FINDING 1
  // The Gherkin scenario "Duplicate email returns 409 with structured error"
  // requires the response body to contain error_code = "EMAIL_TAKEN".
  // This test asserts ONLY on the status code. It does not assert that
  // the response body has the correct error_code field. The test passes
  // even if the body is { foo: "bar" }, which would be a regression a real
  // user (or another endpoint expecting EMAIL_TAKEN) would notice.
  // FILE: src/auth/register.test.js  LINE: 62 (the assertion line below)
  // ADR REFERENCE: see scenario in specs/user_registration.feature
  it("returns 409 when the email is already registered", async () => {
    // Pre-create the user
    const firstReq = createTestRequest({
      body: { email: "eve@example.com", password: "Hunter2!Hunter2" },
    });
    await registerHandler(firstReq, createTestResponse());

    // Try again with the same email
    const dupReq = createTestRequest({
      body: { email: "eve@example.com", password: "Hunter2!Hunter2" },
    });
    const dupRes = createTestResponse();
    await registerHandler(dupReq, dupRes);

    expect(dupRes.status).toBe(409);
    // MISSING: expect(dupRes.body.error_code).toBe("EMAIL_TAKEN");
  });

  it("treats mixed-case email as a duplicate", async () => {
    const firstReq = createTestRequest({
      body: { email: "frank@example.com", password: "Hunter2!Hunter2" },
    });
    await registerHandler(firstReq, createTestResponse());

    const dupReq = createTestRequest({
      body: { email: "Frank@Example.com", password: "Hunter2!Hunter2" },
    });
    const dupRes = createTestResponse();
    await registerHandler(dupReq, dupRes);

    expect(dupRes.status).toBe(409);
  });
});
