Feature: User Registration
  As a new visitor
  I want to create an account on Tasks
  So that I can sign in and start managing my tasks

  Background:
    # Cross-cutting properties for all scenarios in this feature.
    # Cited ADRs: ADR-002 (password hashing), ADR-005 (email lowercase storage),
    # ADR-010 (asynchronous email sending), ADR-PROG-001 (Auth.js v5 for sessions).
    Given the database is empty
    And the Resend API is reachable in sandbox mode
    And the verification token table is empty

  # ---------- Happy path ----------

  # ADR-002 cited: hashing must occur via hashPassword() at src/auth/password.ts
  # ADR-005 cited: email is lowercased before insert
  # ADR-010 cited: verification email is enqueued (not sent synchronously)
  Scenario: New user account is created on registration
    Given the email "alice@example.com" is not registered
    When a user submits the registration form with email "alice@example.com" and password "Hunter2!Hunter2"
    Then the response status is 201
    And a new account is created for "alice@example.com"
    And the account status is "pending_verification"
    And the password column for the account is a bcrypt hash with cost prefix "$2b$12$"

  Scenario: New user receives verification email on registration
    Given the email "bob@example.com" is not registered
    When a user submits the registration form with email "bob@example.com" and password "Hunter2!Hunter2"
    Then the response status is 201
    And exactly one verification job is enqueued for the new user
    And the verification token expires 24 hours after creation

  Scenario: User can verify email by clicking the verification link
    Given a user "carol@example.com" has registered and a valid verification token has been issued
    When the user requests "/auth/verify?token=<valid-token>"
    Then the response status is 200
    And the account status for "carol@example.com" is "verified"
    And the verification token is consumed and cannot be reused

  # ---------- Email-storage invariants ----------

  # ADR-005 cited: lowercase enforcement at application AND database level
  Scenario: Registration with mixed-case email is stored lowercase
    Given the email "Dave@Example.com" is not registered
    When a user submits the registration form with email "Dave@Example.com" and password "Hunter2!Hunter2"
    Then the response status is 201
    And the email stored in the users table for the new account is "dave@example.com"

  # ---------- Duplicate-email rejection (added in RB-001-b) ----------

  # ADR-005 cited: case-insensitive comparison via lowercased storage
  # ADR-002 cited: hashing is performed even on rejection to keep response time constant
  Scenario: Duplicate email returns 409 with structured error
    Given the email "eve@example.com" is registered with a verified account
    When a user submits the registration form with email "eve@example.com" and password "Hunter2!Hunter2"
    Then the response status is 409
    And the response body contains the field "error_code" with value "EMAIL_TAKEN"
    And the response body contains the field "message" with value "An account with this email already exists."

  Scenario: Duplicate email comparison is case-insensitive
    Given the email "frank@example.com" is registered with a verified account
    When a user submits the registration form with email "Frank@Example.com" and password "Hunter2!Hunter2"
    Then the response status is 409
    And the response body contains the field "error_code" with value "EMAIL_TAKEN"

  Scenario: Duplicate email response time matches successful registration response time
    Given the email "grace@example.com" is registered with a verified account
    And the system timing baseline for a successful registration is recorded
    When a user submits the registration form with email "grace@example.com" and password "Hunter2!Hunter2"
    Then the response status is 409
    And the response time is within 50 milliseconds of the recorded successful-registration baseline

  # ---------- Email-sending failure (added under RB-NFR-b) ----------

  # ADR-010 cited: registration MUST succeed even if Resend is unreachable
  Scenario: Email service failure does not block registration
    Given the email "henry@example.com" is not registered
    And the Resend API is configured to return 503 for the next call
    When a user submits the registration form with email "henry@example.com" and password "Hunter2!Hunter2"
    Then the response status is 201
    And a new account is created for "henry@example.com"
    And exactly one verification job is enqueued and marked as pending retry

  # ---------- Performance NFR (RB-NFR) ----------

  Scenario: Registration response p95 latency is below the NFR target under concurrent load
    Given 100 concurrent registration attempts are issued with distinct emails
    When the load test completes
    Then the 95th percentile response time is at or below 200 milliseconds
