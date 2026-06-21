@ui @products
Feature: Products UI
  As an authenticated admin
  I want to browse products through the web UI
  So that product catalog pages render correctly

  Background:
    Given I am logged in to the application

  Scenario: Products grid is displayed
    When I navigate to the products page
    Then I should see the products grid
    And the products total count should be visible

  Scenario: Navigate to products from sidebar
    When I click the products navigation link
    Then I should see the products grid
