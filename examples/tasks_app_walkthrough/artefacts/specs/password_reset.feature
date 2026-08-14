Feature: Password Reset
  As a registered user
  I want to reset my password if I forget it
  So that I can regain access to my account

  Background:
    Given the database has a verified user "alice@example.com" with password "Hunter2!Hunter2"
    And the Resend API is reachable in sandbox mode

  Scenario: User can request a password reset
    When the user submits the password-reset request form with email "alice@example.com"
    Then the response status is 200
    And exactly one password-reset email job is enqueued
    And the password-reset token expires 60 minutes after creation

  Scenario: Reset request for unregistered email returns the same status
    # Mirror of the login enumeration-prevention rule. The response is
    # the same 200 regardless of whether the email is registered, to prevent
    # enumeration of registered emails through the reset endpoint.
    When the user submits the password-reset request form with email "ghost@example.com"
    Then the response status is 200
    And no password-reset email job is enqueued

  Scenario: User completes password reset with valid link
    Given the user "alice@example.com" has requested a password reset and a valid token has been issued
    When the user posts to "/auth/reset" with the token and new password "NewHunter2!Hunter2"
    Then the response status is 200
    And the password_hash column for "alice@example.com" is a bcrypt hash with cost prefix "$2b$12$"
    And the password_hash column is different from its previous value
    And the reset token is consumed and cannot be reused

  Scenario: Old password no longer accepted after reset
    Given the user "alice@example.com" has reset their password to "NewHunter2!Hunter2"
    When the user submits the login form with the old password "Hunter2!Hunter2"
    Then the response status is 401
    And the response body contains the field "error_code" with value "INVALID_CREDENTIALS"

  Scenario: Reset email service failure does not block the reset request
    # ADR-010 cited: registration AND reset MUST succeed even if Resend unreachable
    Given the Resend API is configured to return 503 for the next call
    When the user submits the password-reset request form with email "alice@example.com"
    Then the response status is 200
    And exactly one password-reset email job is enqueued and marked as pending retry
