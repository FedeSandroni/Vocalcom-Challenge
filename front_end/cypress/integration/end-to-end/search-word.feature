Feature: Word Search
  Scenario: User validates inputs before searching (no matches)
    Given User opens the "/" page and device is "macbook-16"
    Given API responds with word search result:
      """
      {
        "data": {
          "top": [],
          "meta": {
            "rows": 3,
            "cols": 5,
            "distinctWords": 2
          }
        }
      }
      """
    Then Button "Search" is disabled
    Then View renders a "p" displaying the text "Add a matrix to see the grid preview."
    Then View renders a "span" displaying the text "No rows detected yet."
    When User types in the "Words" textarea:
      """
      cold
      wind
      cold
      """
    Then View renders a "span" displaying the text "2 distinct | 1 duplicate(s) removed"
    When User types in the "Matrix" textarea:
      """
      abc
      de
      """
    Then View renders a "p" displaying the text "All rows must have the same length."
    Then Button "Search" is disabled
    When User clears the "Matrix" textarea
    When User types in the "Matrix" textarea:
      """
      abcde
      fghij
      klmno
      """
    Then View does not render a "p" displaying the text "All rows must have the same length."
    Then View renders a "span" displaying the text "3 row(s) x 5 column(s)"
    Then Button "Search" is enabled
    When User clicks on the button with text "Search"
    Then View renders a "span" displaying the text "Last run: 3x5 | 2 distinct word(s)"
    Then Matrix grid has 0 highlighted cells
    Then User takes a screenshot called "search_no_matches"

  Scenario: User sees matches after searching
    Given User opens the "/" page and device is "macbook-16"
    Given API responds with word search result:
      """
      {
        "data": {
          "top": [
            {
              "word": "abc",
              "count": 1,
              "matches": [
                { "row": 0, "col": 0, "dir": "H", "length": 3 }
              ]
            },
            {
              "word": "gh",
              "count": 1,
              "matches": [
                { "row": 1, "col": 1, "dir": "H", "length": 2 }
              ]
            },
            {
              "word": "klm",
              "count": 1,
              "matches": [
                { "row": 2, "col": 0, "dir": "H", "length": 3 }
              ]
            }
          ],
          "meta": {
            "rows": 3,
            "cols": 5,
            "distinctWords": 3
          }
        }
      }
      """
    When User types in the "Words" textarea:
      """
      abc
      gh
      klm
      """
    When User types in the "Matrix" textarea:
      """
      abcde
      fghij
      klmno
      """
    Then Button "Search" is enabled
    When User clicks on the button with text "Search"
    Then View renders a "span" displaying the text "Last run: 3x5 | 3 distinct word(s)"
    Then Matrix grid has 8 highlighted cells
    Then User takes a screenshot called "search_with_matches"
