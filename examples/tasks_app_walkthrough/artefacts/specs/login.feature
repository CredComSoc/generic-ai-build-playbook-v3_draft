Feature: User Login and Logout
  As a registered user
  I want to log in with my email and password
  So that I can access my tasks securely

  Background:
    Given the database has a verified user "alice@example.com" with password "Hunter2!Hunter2"
    And the Auth.js v5 session adapter is configured per ADR-PROG-001

  Scenario: User can log in with valid credentials
    When the user submits the login form with email "alice@example.com" and password "Hunter2!Hunter2"
    Then the response status is 200
    And a session row exists in the sessions table for the user
    And the response sets a session cookie

  Scenario: Login with wrong password is rejected
    When the user submits the login form with email "alice@example.com" and password "wrongpass!1234"
    Then the response status is 401
    And the response body contains the field "error_code" with value "INVALID_CREDENTIALS"
    And no session row is created

  Scenario: Login with unregistered email is rejected
    When the user submits the login form with email "ghost@example.com" and password "Hunter2!Hunter2"
    Then the response status is 401
    And the response body contains the field "error_code" with value "INVALID_CREDENTIALS"
    # Note: the same error code is returned for "wrong password" and "unregistered email"
    # to prevent enumeration of registered emails. See ADR-002 timing-safe rationale.

  Scenario: User can log out
    Given the user "alice@example.com" has an active session
    When the user posts to "/api/auth/logout"
    Then the response status is 200
    And the session row in the sessions table is deleted
    And the session cookie is cleared

  # Added under RB-002 amendment, 14 May 2026, after Day 2 Gap Analysis
  # found that "session timeout" was specified without a duration.
  Scenario: Session expires after 30 minutes of inactivity
    Given the user "alice@example.com" has an active session created at time T
    When the time advances to T + 31 minutes
    And the user requests "/api/tasks"
    Then the response status is 401
    And the response body contains the field "error_code" with value "SESSION_EXPIRED"
