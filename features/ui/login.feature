@ui @login
Feature: Login UI
  As an admin user
  I want to sign in through the web application
  So that I can access protected pages

  Scenario: Login page is displayed for unauthenticated users
    Given I open the login page
    Then I should see the login form
    And the sign in button should be visible

  Scenario: Successful login with valid credentials
    Given I open the login page
    When I sign in with valid admin credentials
    Then I should land on the dashboard
    And the dashboard navigation should be visible

  Scenario: Failed login with invalid credentials
    Given I open the login page
    When I sign in with invalid credentials
    Then I should see a login error toast
    And I should remain on the login page
