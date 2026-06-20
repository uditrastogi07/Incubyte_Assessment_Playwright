Feature: Registration Login and Balance

Scenario: Register Login and Print Balance

Given User opens ParaBank
When User registers new account
Then Registration should be successful
When User logs in with registered account
Then User should see account balance