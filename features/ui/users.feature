@ui @users
Feature: Users UI
  As an authenticated admin
  I want to manage users through the web UI
  So that user records can be viewed and created

  Background:
    Given I am logged in to the application

  Scenario: Users table is displayed
    When I navigate to the users page
    Then I should see the users table
    And the users total count should be visible

  Scenario: Create user through UI form
    When I navigate to the users page
    And I create a new user through the UI form
    Then I should see a success toast
    And the new user should appear in the users table

  Scenario: Navigate to users from sidebar
    When I click the users navigation link
    Then I should see the users table
