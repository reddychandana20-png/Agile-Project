# Azure DevOps Integration & Test Result Management
## User Story 3: Student Login Test Cases

---

## 1. CREATING TEST CASES IN AZURE DEVOPS

### Step 1: Navigate to Test Plans

```
Azure DevOps Project
  ├─ Boards (Backlogs, Sprints, etc.)
  ├─ Repos
  ├─ Pipelines
  ├─ Test Plans  ← Click here
  └─ Settings
```

### Step 2: Create Test Plan

In Test Plans section:

```
1. Click "+ New Test Plan"
2. Enter Details:
   - Name: "Login Feature Testing - Sprint [N]"
   - Area Path: "[Your Area]"
   - Iteration: "[Your Sprint]"
3. Click "Create"
```

### Step 3: Create Test Suite

```
1. Click "+ New Suite"
2. Select "Requirement-based suite"
3. Link to User Story: "US-003: Student Login to Access Learning Portal"
4. Click "Create"

Result: Test suite created with cases linked to requirement
```

---

## 2. CREATING INDIVIDUAL TEST CASES

### TEST CASE FORMAT IN AZURE DEVOPS

#### Test Case 1: Successful Login with Valid Credentials

```json
{
  "id": "TC-001",
  "title": "Verify Successful Login with Valid Credentials",
  "state": "Design",
  "area": "Learning Portal > Authentication",
  "iteration": "Sprint 5",
  "priority": 1,
  "severity": "Critical",
  "owner": "QA Team",
  "prerequisite": "Student account exists and is ACTIVE",
  "description": "Verify that a student with valid credentials can successfully log in and access the learning portal dashboard.",
  
  "steps": [
    {
      "step": 1,
      "action": "Navigate to https://[learning-portal-url]/login",
      "expected": "Login page loads successfully within 3 seconds"
    },
    {
      "step": 2,
      "action": "Verify login page elements are visible",
      "expected": "Username field, password field, Sign In button visible"
    },
    {
      "step": 3,
      "action": "Enter username: Nityesh26",
      "expected": "Username appears in field"
    },
    {
      "step": 4,
      "action": "Enter password: Rubyreddy@20",
      "expected": "Password masked with asterisks"
    },
    {
      "step": 5,
      "action": "Click Sign In button",
      "expected": "System processes request, loading indicator appears"
    },
    {
      "step": 6,
      "action": "Wait for authentication response (5-10 seconds)",
      "expected": "Dashboard loads, no error message"
    },
    {
      "step": 7,
      "action": "Verify student name displayed in header",
      "expected": "Header shows 'Hi Nityesh Reddy, Good [Time]'"
    },
    {
      "step": 8,
      "action": "Verify session cookie exists with security flags",
      "expected": "Session cookie has HttpOnly and Secure flags set"
    }
  ],
  
  "expectedResult": "✅ Login successful with secure session established",
  "automationStatus": "Automated",
  "automationId": "TC-001-LOGIN-001",
  "links": {
    "relatedUserStory": "US-003",
    "automationScript": "src/test/features/login.feature"
  },
  "tags": ["smoke", "positive", "critical", "functional"],
  "custom": {
    "testDataId": "TD-001",
    "riskLevel": "High",
    "testType": "Functional"
  }
}
```

### Creating Test Cases Via UI

```
1. Go to Test Plans
2. Select Your Test Suite
3. Click "+ New Test Case"
4. Fill Details:

   SUMMARY TAB:
   ├─ Title: "Verify Successful Login with Valid Credentials"
   ├─ Description: [Full description]
   ├─ State: "Design"
   ├─ Priority: "1" (High)
   └─ Area Path: "Backlog > Authentication"

   STEPS TAB:
   ├─ Add Step 1: "Navigate to login page" → "Page loads in 3 seconds"
   ├─ Add Step 2: "Enter username 'Nityesh26'" → "Username entered"
   ├─ Add Step 3: "Enter password 'Rubyreddy@20'" → "Password masked"
   ├─ Add Step 4: "Click Sign In" → "Authentication processing"
   ├─ Add Step 5: "Verify successful login" → "Dashboard displayed"
   └─ Add Step 6: "Verify session cookie" → "HttpOnly & Secure flags set"

   DETAILS TAB:
   ├─ Automation Status: "Automated"
   ├─ Automation ID: "TC-001-LOGIN-001"
   ├─ Linked Work Items: [Link to US-003]
   └─ Tags: "smoke,positive,critical"

5. Click "Save & Close"
```

---

## 3. BULK IMPORT TEST CASES FROM CSV

### CSV Format:

```csv
Title,Description,Steps (JSON),Priority,Area Path,Iteration,AutomationStatus,AutomationID,Tags
"Successful Login with Valid Credentials","Verify login with correct credentials","[{""action"":""Navigate to login page"",""expected"":""Page loads""},{""action"":""Enter credentials"",""expected"":""Credentials entered""}]","1","Authentication","Sprint 5","Automated","TC-001-LOGIN-001","smoke,positive,critical"
"Login fails with incorrect password","Verify system rejects wrong password","[{""action"":""Enter wrong password"",""expected"":""Error shown""}]","1","Authentication","Sprint 5","Automated","TC-002-LOGIN-002","negative,critical"
```

### Import Steps:

```
1. Test Plans → Test Suite Settings → "+ Import Test Cases"
2. Upload CSV file
3. Map columns to Azure DevOps fields
4. Click "Import"
5. Verify imported test cases appear in suite
```

---

## 4. LINKING TESTS TO USER STORY

### Method 1: Manual Link

```
1. Open Test Case in Azure DevOps
2. Click "Link work item"
3. Select "Relates to" or "Tests" relationship
4. Select User Story: "US-003"
5. Click "OK"
6. Save test case
```

### Method 2: Requirement-Based Suite

```
1. Create Test Suite → "Requirement-based suite"
2. Select "US-003: Student Login to Access Learning Portal"
3. Test cases automatically linked to requirement
4. Azure DevOps shows test coverage for US-003
```

---

## 5. RUNNING TESTS & CAPTURING RESULTS

### Running Test Case Manually:

```
1. Go to Test Plans → Your Test Suite
2. Select Test Case: "TC-001"
3. Click "Run" → "Web runner"
4. Execute each step:
   
   STEP 1: Navigate to login page
   ├─ Action: Navigate to https://learning-portal.local/login
   ├─ Actual Result: ✅ Page loaded in 2.5 seconds
   └─ Status: PASS
   
   STEP 2: Enter credentials
   ├─ Action: Enter username and password
   ├─ Actual Result: ✅ Fields filled correctly
   └─ Status: PASS
   
   STEP 3: Click Sign In
   ├─ Action: Click Sign In button
   ├─ Actual Result: ✅ Dashboard loaded
   └─ Status: PASS
   
   STEP 4: Verify session
   ├─ Action: Check session cookie
   ├─ Actual Result: ✅ HttpOnly and Secure flags present
   └─ Status: PASS

5. Overall Test Result:
   Status: ✅ PASSED
   Duration: 2 minutes 15 seconds
   
6. Add Comments/Attachment:
   "Login flow working correctly. All security measures in place."
   
7. Attach Screenshots/Logs

8. Click "Save & Close"
```

### Automated Test Execution via Pipeline:

```yaml
# File: azure-pipelines.yml

trigger:
  - main

pool:
  vmImage: 'ubuntu-latest'

steps:
  - task: UseNode@1
    inputs:
      version: '18.x'

  - script: npm install
    displayName: 'Install dependencies'

  - script: npm test
    displayName: 'Run Playwright tests'
    continueOnError: true

  - task: PublishTestResults@2
    displayName: 'Publish test results'
    inputs:
      testResultsFormat: 'JUnit'
      testResultsFiles: 'test-results/junit.xml'
      publishRunAttachments: true

  - task: PublishCodeCoverageResults@1
    displayName: 'Publish code coverage'
    inputs:
      codeCoverageTool: 'Cobertura'
      summaryFileLocation: 'coverage/cobertura-coverage.xml'

  - task: PublishBuildArtifacts@1
    displayName: 'Publish test artifacts'
    condition: always()
    inputs:
      pathToPublish: 'test-results'
      artifactName: 'Playwright-Reports'
```

---

## 6. TEST RESULT JSON FORMAT

### Recording Test Results:

```json
{
  "testRunId": "TR-12345",
  "testRunName": "Login Feature Tests - Sprint 5",
  "state": "Completed",
  "startDate": "2024-03-17T10:00:00Z",
  "completedDate": "2024-03-17T10:45:00Z",
  "totalTests": 10,
  "passedTests": 9,
  "failedTests": 1,
  "skippedTests": 0,
  "passRate": "90%",
  
  "testResults": [
    {
      "testCaseId": "TC-001",
      "testCaseName": "Successful Login with Valid Credentials",
      "executionTime": "00:02:15",
      "outcome": "Passed",
      "errorMessage": null,
      "computerName": "WORKSTATION-01",
      "owner": "John Doe",
      "executedDate": "2024-03-17T10:05:00Z",
      "startedDate": "2024-03-17T10:03:00Z",
      "completedDate": "2024-03-17T10:05:15Z"
    },
    {
      "testCaseId": "TC-002",
      "testCaseName": "Login Fails with Incorrect Password",
      "executionTime": "00:01:45",
      "outcome": "Passed",
      "errorMessage": null,
      "computerName": "WORKSTATION-01",
      "owner": "John Doe",
      "iterations": [
        {
          "iteration": 1,
          "outcome": "Passed",
          "parameters": {"username": "Nityesh26", "password": "WrongPassword"}
        }
      ]
    },
    {
      "testCaseId": "TC-003",
      "testCaseName": "Account Lockout After 3 Failed Attempts",
      "executionTime": "00:30:45",
      "outcome": "Failed",
      "errorMessage": "Account not locked after 3 attempts - system may have different threshold",
      "computerName": "WORKSTATION-01",
      "owner": "John Doe",
      "stackTrace": "Expected: Account locked, Actual: Login allowed",
      "attachments": [
        {
          "fileName": "tc-003-failure-screenshot.png",
          "comment": "Screenshot showing login succeeded after 3 failed attempts"
        }
      ]
    },
    {
      "testCaseId": "TC-006",
      "testCaseName": "SQL Injection Prevention",
      "executionTime": "00:02:30",
      "outcome": "Passed",
      "errorMessage": null
    },
    {
      "testCaseId": "TC-007",
      "testCaseName": "XSS Prevention",
      "executionTime": "00:02:15",
      "outcome": "Passed",
      "errorMessage": null
    }
  ],
  
  "summary": {
    "totalDuration": "00:41:30",
    "buildNumber": "20240317.1",
    "releaseId": "RLS-001",
    "environment": "QA",
    "releaseEnvironment": "Learning-Portal-QA",
    "configurationNames": ["Chrome", "Firefox"]
  }
}
```

---

## 7. PUBLISHING TEST RESULTS TO AZURE DEVOPS

### Via Playwright Reporter:

```typescript
// playwright.config.ts

export default {
  testDir: './src/test/features',
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['json', { outputFile: 'test-results/test-results.json' }]
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://learning-portal.local',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  }
};
```

### Via Azure Pipelines Task:

```yaml
- task: PublishTestResults@2
  displayName: 'Publish Login Test Results'
  inputs:
    testResultsFormat: 'JUnit'
    testResultsFiles: 'test-results/junit.xml'
    searchFolder: '$(System.DefaultWorkingDirectory)'
    testRunTitle: 'Login Feature Tests'
    failTaskOnFailedTests: true
    publishRunAttachments: true
```

### Via PowerShell Script:

```powershell
# File: publish-test-results.ps1

param(
    [string]$Organization,
    [string]$Project,
    [string]$TestRunName,
    [string]$TestPlanId,
    [string]$ResultsFile
)

# Read test results
$results = Get-Content $ResultsFile | ConvertFrom-Json

# Create test run in Azure DevOps
$testRunUri = "https://dev.azure.com/$Organization/$Project/_apis/test/runs"

$body = @{
    name = $TestRunName
    automated = $true
    build = @{
        id = $env:BUILD_BUILDID
    }
    plan = @{
        id = $TestPlanId
    }
} | ConvertTo-Json

$testRun = Invoke-RestMethod -Uri $testRunUri -Method Post -Body $body -Headers @{
    "Authorization" = "Bearer $env:SYSTEM_ACCESSTOKEN"
    "Content-Type" = "application/json"
}

Write-Host "✅ Test run created: $($testRun.id)"
```

---

## 8. DEFECT MANAGEMENT

### Creating Defect from Failed Test:

```
1. Test Case failed: "TC-003 - Account Lockout After 3 Failed Attempts"
2. Click "Create bug" button
3. Bug Details:
   Title: "[Login] Account not locking after 3 failed attempts"
   
   Description:
   "Test Case: TC-003
    Steps to Reproduce:
    1. Navigate to login page
    2. Attempt login with incorrect password 3 times
    3. Attempt login with correct password on 4th try
    
    Expected: Account locked, error message displayed
    Actual: Login succeeds with correct password
    
    Root Cause: Account lockout threshold may be different (4 instead of 3)"
   
   Severity: High
   Priority: P1
   Area: Authentication > Login
   Iteration: Sprint 5
   
   Links:
   ├─ Related to: TC-003
   ├─ Related to: US-003
   └─ Duplicate of: (if applicable)

4. Assign to developer
5. Click "Save"
```

### Defect Lifecycle:

```
New → Active (Developer assigned)
   ↓
Resolved (Developer marks as fixed)
   ↓
Verification (QA retests)
   ├→ Verified → Closed ✅
   └→ Not Verified → Reopen → Active
```

---

## 9. TEST METRICS & REPORTING

### Test Coverage Report:

```
User Story: US-003 - Student Login to Access Learning Portal

Total Test Cases: 10
├─ Executed: 9 (90%)
│  ├─ Passed: 8 (80%)
│  └─ Failed: 1 (10%)
└─ Not Executed: 1 (10%)

By Priority:
├─ P0 (Critical): 6 cases → 5 passed, 1 failed
└─ P1 (High): 4 cases → 4 passed, 0 failed

By Test Type:
├─ Functional: 6 cases → All passed ✅
├─ Security: 3 cases → All passed ✅  
└─ Performance: 1 case → Not executed (skipped)

Automation Status:
├─ Automated: 9 cases (90%)
└─ Manual: 1 case (10%)

Timeline:
├─ Test Execution: 3 days
├─ Avg Execution Time per Case: 4 minutes 8 seconds
└─ Total Test Hours: 36 hours

Pass Rate Trend:
├─ Day 1: 67% (4 of 6 cases passed)
├─ Day 2: 85% (6 of 7 cases passed)
└─ Day 3: 90% (8 of 9 executed cases passed)

Quality Assessment:
└─ ✅ Ready for Release (all P0 tests passed)
```

### Generating Report:

```
1. Test Plans → Test Runs → Your Test Run
2. Click "Analytics" tab
3. View:
   - Pass rate by day
   - Pass rate by tester
   - Pass rate by configuration
   - bug trends
4. Export as PDF/Excel
```

---

## 10. TEST CASE TEMPLATE (QUICK COPY)

```html
<Test Case Template>

Title: [Specific action being tested]
Priority: [P0/P1/P2]
Area Path: [Authentication]

Prerequisite:
[All conditions that must be true before starting test]

Steps:
Step 1:
  Action: [What the tester does]
  Expected: [What should happen]

Step 2:
  Action: [Next action]
  Expected: [Expected result]

[Continue for all steps...]

Expected Result:
[Overall test objective outcome]

Test Data:
[Username, password, etc.]

Automation Status: [Manual/Automated]
Automation ID: [TC-XXX-YYY-ZZZ]
Tags: [Functional, Security, Performance]

</Test Case Template>
```

---

## 11. BEST PRACTICES CHECKLIST

### Test Case Design:
- [ ] Each test case tests ONE functionality
- [ ] Steps are clear and repeatable
- [ ] Expected results are specific and measurable
- [ ] Test data is documented
- [ ] Pre-conditions are clearly stated
- [ ] Linked to user story/requirement

### Test Execution:
- [ ] Test environment verified before execution
- [ ] Test data refreshed
- [ ] Results recorded immediately
- [ ] Failures documented with evidence
- [ ] Defects logged for failures
- [ ] Test execution time tracked

### Reporting:
- [ ] Test metrics reviewed daily
- [ ] Blockers identified and communicated
- [ ] Pass rate trending monitored
- [ ] Defect severity assessed
- [ ] Root cause analysis performed
- [ ] Risk assessment documented

---

## 12. QUICK LINKS

```
Azure DevOps Project URL:
https://dev.azure.com/[organization]/[project]

Test Plans:
https://dev.azure.com/[org]/[project]/_testPlans

User Story US-003:
https://dev.azure.com/[org]/[project]/_workitems/edit/[id]

CI/CD Pipeline:
https://dev.azure.com/[org]/[project]/_build

Test Results:
https://dev.azure.com/[org]/[project]/_test/testresults
```

