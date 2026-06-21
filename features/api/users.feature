@api @users
Feature: Users API
  As an authenticated admin
  I want to manage users through the REST API
  So that user records can be created, read, updated, and deleted

  Scenario: List users requires authentication
    When I request the users list without authentication
    Then the API should return an authentication error

  Scenario: List users with pagination
    Given I am authenticated via API
    When I request the users list with default pagination
    Then the users list should be paginated

  Scenario: Create a new user
    Given I am authenticated via API
    When I create a new user via API with generated data
    Then the created user should have valid details

  Scenario: Get user by id
    Given I am authenticated via API
    And a user exists via API
    When I fetch that user by id via API
    Then the fetched user should match the created user

  Scenario: Update user by id
    Given I am authenticated via API
    And a user exists via API
    When I update that user via API with test update data
    Then the updated user should reflect the changes

  Scenario: Delete user by id
    Given I am authenticated via API
    And a user exists via API
    When I delete that user via API
    Then the delete response should be successful
    And fetching that user should fail

  Scenario: Bulk delete users
    Given I am authenticated via API
    And multiple users exist via API
    When I bulk delete those users via API
    Then the bulk delete count should be 2
