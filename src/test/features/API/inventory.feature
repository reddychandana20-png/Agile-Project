@api @smoke
Feature: Inventory API

  Scenario: Create inventory (POST) and verify
    Given Inventory API client is ready
    When I create inventory for store "1001" with quantity 10
    Then API status should be 201
    And response inventory should have quantity 10

  Scenario Outline: Get inventory (GET) validations
    Given Inventory API client is ready
    When I GET inventory for product "<productId>"
    Then API status should be <status>

    Examples:
      | productId   | status |
      | P-12345     | 200    |
      | INVALID-ID  | 404    |

  @regression
  Scenario: Update inventory (PUT) and verify quantity
    Given Inventory API client is ready
    When I update inventory for product "P-12345" to quantity 25
    Then API status should be 200
    And response inventory should have quantity 25
