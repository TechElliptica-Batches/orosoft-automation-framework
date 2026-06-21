@api @auth
Feature: Authentication API
  As an API consumer
  I want to authenticate with the Users API
  So that I can access protected endpoints

  Scenario: Successful admin login
    When I login via API with valid admin credentials
    Then the API response should contain a bearer token
    And the authenticated user email should match admin credentials
    And the authenticated user role should be "Admin"

  Scenario: Login with invalid credentials
    When I login via API with invalid credentials
    Then the API should return authentication error "INVALID_CREDENTIALS"

  Scenario: Logout with valid token
    Given I am authenticated via API
    When I logout via API
    Then the logout response should be successful
