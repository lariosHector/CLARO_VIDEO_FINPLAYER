# language: en
Feature: FinPlayer Feature

  Scenario: Verify FinPlayer loads correctly
    Given I am on the home page
    When I navigate to the series section
    And I select a series
    And I choose the last episode of the last season to watch
    When I am about to finish the episode
    Then FinPlayer should load successfully