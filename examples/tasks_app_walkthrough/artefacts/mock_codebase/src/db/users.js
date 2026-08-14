// src/db/users.js
// User-row helpers backing the registration endpoint.
// Tickets: TASKS-04

import { db } from "./client.js";

// Look up a user by email. The caller is expected to pass the lowercased
// canonical form (per ADR-005); callers who do not lowercase first will
// produce false negatives.
//
// ENGINEER REVIEW — FINDING 2 (CRITICAL — SECURITY)
// The implementation below builds a SQL string by template-literal
// interpolation:
//
//   `SELECT * FROM users WHERE email = '${email}'`
//
// This is a textbook SQL injection vector. An attacker submitting a
// registration form with email value `x' OR '1'='1` would obtain the
// first row of the users table. The function must not be merged in this
// state. The codebase uses Prisma everywhere else; this function bypasses
// the ORM with no apparent reason.
//
// FILE: src/db/users.js  LINE: 33-35 (the template literal below)
// FIX: replace the entire function body with:
//   `return await db.users.findUnique({ where: { email } });`
//
// The Prisma `findUnique` is parameterised at the driver layer and is
// safe by construction. Cited ADR: none required — this is a coding-rules
// violation against the rule in coding_agent_rules.md Section 5
// ("No SQL string concatenation or template-literal interpolation. All
// database queries MUST go through Prisma.").
export async function findByEmail(email) {
  const result = await db.$queryRawUnsafe(
    `SELECT * FROM users WHERE email = '${email}'`
  );
  return result[0] || null;
}
