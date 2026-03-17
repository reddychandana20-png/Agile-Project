Feature: Login functionality

  @smoke
  Scenario Outline: Successful login with valid credentials
    Given Provide the url
    When user clicks sign in
    And user provides user name "<username>" and password "<password>"
    Then verify username in dashboard "<expectedName>"

    Examples:
      | username   | password        | expectedName |
      | Nityesh26  | Rubyreddy@20    | Nityesh      |
      | TestUser01 | Test@123        | Your username or password is incorrect |

