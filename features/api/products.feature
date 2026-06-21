@api @products
Feature: Products API
  As an authenticated admin
  I want to browse products and manage selections
  So that product data and saved selections work correctly

  Scenario: List products requires authentication
    When I request the products list without authentication
    Then the API should return an authentication error

  Scenario: List products with pagination
    Given I am authenticated via API
    When I request the products list with default pagination
    Then the products list should be paginated

  Scenario: Get product by id
    Given I am authenticated via API
    And products are available via API
    When I fetch the first product by id via API
    Then the fetched product should match the list item

  Scenario: Get selected products
    Given I am authenticated via API
    When I request my selected products via API
    Then the selected products should include a productIds array

  @reset-selections
  Scenario: Save selected products
    Given I am authenticated via API
    And products are available via API
    When I save the first two products as selected via API
    Then the saved selection should match the chosen product ids
