Feature: Simple test

  Rule: The system SHALL reject a DocumentReference resource if the status is not "current"

  Scenario: GET /config
    Given I am a user
    When I send a request to config endpoint
    Then the response should contain expected config
