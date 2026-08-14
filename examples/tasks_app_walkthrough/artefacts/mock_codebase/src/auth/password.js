// src/auth/password.js
// Implements: ADR-002 (Password Hashing — bcrypt cost 12)
// Tickets: TASKS-02

import bcrypt from "bcrypt";

const COST_FACTOR = 12;

// ADR-002: hashPassword must be async (NOT bcrypt.hashSync)
export async function hashPassword(plaintext) {
  return await bcrypt.hash(plaintext, COST_FACTOR);
}

// ADR-002: verifyPassword must be async (NOT bcrypt.compareSync).
//
// ENGINEER REVIEW — FINDING 1
// The implementation below uses bcrypt.compareSync rather than bcrypt.compare
// (the async variant). Synchronous bcrypt at cost 12 blocks the Node.js event
// loop for ~250ms per call, which directly violates the second sentence of
// ADR-002's Decision section: "Both functions MUST be implemented as
// asynchronous wrappers over bcrypt.hash and bcrypt.compare (NOT
// bcrypt.hashSync / bcrypt.compareSync)."
//
// Under the load test (NFR SH-01: 100 concurrent registration attempts), this
// will degrade p95 from ~250ms to ~500ms because the event loop is serialised
// on each verifyPassword call.
//
// FILE: src/auth/password.js  LINE: 31 (the bcrypt.compareSync call below)
// FIX: replace with `return await bcrypt.compare(plaintext, hash);`
export async function verifyPassword(plaintext, hash) {
  return bcrypt.compareSync(plaintext, hash);
}
