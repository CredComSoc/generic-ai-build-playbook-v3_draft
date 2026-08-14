// src/auth/register.js
// Implements: POST /api/auth/register
// Tickets: TASKS-04
// ADRs cited below at the relevant sites.

import { z } from "zod";
import { hashPassword } from "./password.js";
import { enqueueVerificationEmail } from "../jobs/email.js";
import { db } from "../db/client.js";
import { findByEmail } from "../db/users.js";
import { logger } from "../lib/logger.js";

const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(12),
});

export async function registerHandler(req, res) {
  const parse = RegisterSchema.safeParse(req.body);
  if (!parse.success) {
    return res.status(400).json({
      error_code: "VALIDATION_FAILED",
      message: "Email or password is invalid.",
    });
  }

  // ADR-005: lowercase normalisation at application boundary
  const email = parse.data.email.trim().toLowerCase();
  const plaintextPassword = parse.data.password;

  // ADR-002: hashing is performed even on duplicate-email path to keep
  // response time constant and prevent timing-based enumeration.
  const passwordHash = await hashPassword(plaintextPassword);

  // Check for duplicate. Note: this uses findByEmail() from src/db/users.js.
  // See ENGINEER REVIEW FINDING — that function has a SQL-injection issue
  // that needs fixing before merge.
  const existing = await findByEmail(email);
  if (existing) {
    logger.info("registration.duplicate_email", {
      email_redacted: email[0] + "***@" + email.split("@")[1],
      ip: req.ip,
    });
    return res.status(409).json({
      error_code: "EMAIL_TAKEN",
      // NOTE: the message is intentionally generic. The error_code is what
      // tests assert against — see GOVERNOR REVIEW FINDING re register.test.js.
      message: "An account with this email already exists.",
    });
  }

  const user = await db.users.create({
    data: {
      email,
      password_hash: passwordHash,
      status: "pending_verification",
    },
  });

  // ADR-010: enqueue (do not send synchronously)
  await enqueueVerificationEmail(user.id);

  return res.status(201).json({
    user: { id: user.id, email: user.email, status: user.status },
  });
}
