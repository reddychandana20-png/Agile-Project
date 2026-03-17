# QA Automation Workflow - Configuration & Setup

**Purpose:** Setup standardized 7-step QA automation workflow for autonomous agent execution  
**Date Created:** March 17, 2026  
**Status:** Template Ready

---

## Overview

This configuration enables the QA automation workflow to be executed autonomously by agents for any user story or feature. The workflow is parameterized and can be adapted for different testing scenarios.

---

## Workflow Configuration

### File: `qa-workflow.config.yml`

```yaml
version: "1.0"
workflow:
  name: "End-to-End QA Automation Workflow"
  description: "7-step automated QA workflow using Playwright and agents"
  
  steps:
    - step: 1
      name: "Read User Story"
      agent: "manual"
      description: "Extract requirements and acceptance criteria from Azure DevOps"
      inputs:
        - ado_url: "required"
          description: "Azure DevOps user story URL"
      outputs:
        - summary: "User story summary"
        - acceptance_criteria: "List of acceptance criteria"
        - test_scope: "Testing scope and key features"
      timeout: "5 minutes"
    
    - step: 2
      name: "Create Test Plan"
      agent: "playwright-test-planner"
      description: "Generate comprehensive test plan covering all acceptance criteria"
      inputs:
        - application_url: "from_step_1"
        - test_credentials: "from_step_1"
        - acceptance_criteria: "from_step_1"
      outputs:
        - test_plan_file: "specs/{feature}-test-plan.md"
        - test_scenarios: "21+ scenarios organized by priority"
      timeout: "15 minutes"
    
    - step: 3
      name: "Perform Exploratory Testing"
      agent: "manual_with_playwright_tools"
      description: "Execute manual test scenarios using Playwright browser tools"
      inputs:
        - test_plan: "from_step_2"
        - application_url: "from_step_1"
      outputs:
        - test_results: "test-results/STEP3-EXPLORATORY-TEST-EXECUTION-REPORT.md"
        - screenshots: "Evidence images"
        - bugs_found: "List of issues"
      timeout: "30 minutes"
    
    - step: 4
      name: "Generate Automation Scripts"
      agent: "playwright-test-generator"
      description: "Create automated test scripts using Playwright and TypeScript"
      inputs:
        - test_plan: "from_step_2"
        - exploratory_results: "from_step_3"
        - stable_selectors: "from_step_3"
      outputs:
        - test_scripts: "tests/{feature}/"
        - fixtures: "Test data and configuration"
        - helpers: "Reusable page object methods"
      timeout: "20 minutes"
    
    - step: 5
      name: "Execute and Heal Tests"
      agent: "playwright-test-healer"
      description: "Run tests and automatically heal failures"
      inputs:
        - test_scripts: "from_step_4"
        - application_url: "from_step_1"
      outputs:
        - execution_results: "Pass/Fail metrics"
        - healed_scripts: "Updated test files"
        - healing_report: "test-results/STEP5-EXECUTE-AND-HEAL-TESTS-PROGRESS.md"
      timeout: "45 minutes"
      retry_config:
        max_attempts: 3
        strategy: "heal_on_failure"
    
    - step: 6
      name: "Create Test Report"
      agent: "manual"
      description: "Compile comprehensive test execution report"
      inputs:
        - manual_results: "from_step_3"
        - automation_results: "from_step_5"
        - test_plan: "from_step_2"
      outputs:
        - test_report: "test-results/{feature}-TEST-REPORT.md"
        - coverage_analysis: "Acceptance criteria coverage"
        - defects_log: "List of identified bugs"
      timeout: "15 minutes"
    
    - step: 7
      name: "Commit to Git"
      agent: "manual"
      description: "Commit all test artifacts to Git repository"
      inputs:
        - all_artifacts: "Generated from steps 1-6"
        - git_url: "required"
        - branch: "optional"
      outputs:
        - commit_hash: "Git commit identifier"
        - verification_url: "GitHub repository URL"
      timeout: "10 minutes"
    
    - step: 8
      name: "Push to GitHub"
      agent: "manual"
      description: "Push committed changes to remote repository"
      inputs:
        - commit_hash: "from_step_7"
        - git_url: "required"
      outputs:
        - push_status: "Success/Failure"
        - remote_url: "GitHub repository link"
      timeout: "10 minutes"

parameters:
  feature_name: "required"
  description: "Feature being tested"
  team: "optional"
  sprint: "optional"
  priority: "optional"
  
environment:
  browser: "chromium"
  headless: true
  timeout_ms: 30000
  retry_count: 2
```

---

## Agent Configuration

### File: `.instructions.md`

Create this file in the workspace root for autonomous agent execution:

```markdown
# QA Automation Workflow Agent Instructions

## Overview
This workspace contains a standardized 7-step QA automation workflow that can be executed autonomously by agents for any new user story or feature.

## Workflow Steps

### When to Use This Workflow
- New features requiring test automation
- User story acceptance testing
- Regression test suite creation
- Cross-browser compatibility testing
- Security and validation testing

### How Agents Should Execute

1. **STEP 1: Read User Story**
   - Extract ADO URL from user request
   - Summarize requirements and acceptance criteria
   - Document test scope and credentials

2. **STEP 2: Create Test Plan**
   - Invoke: `playwright-test-planner` agent
   - Provide: application URL and credentials from STEP 1
   - Generate: Comprehensive test plan with 20+ scenarios

3. **STEP 3: Perform Exploratory Testing**
   - Use Playwright browser tools
   - Execute test plan scenarios manually
   - Capture screenshots and document issues
   - Identify UI elements and selectors

4. **STEP 4: Generate Automation Scripts**
   - Invoke: `playwright-test-generator` agent
   - Use: Test plan + exploratory findings
   - Create: Automated test scripts with fixtures
   - Implement: Page Object Model pattern

5. **STEP 5: Execute and Heal Tests**
   - Invoke: `playwright-test-healer` agent
   - Run: Full test suite
   - Fix: Failing tests automatically
   - Verify: All tests passing or documented

6. **STEP 6: Create Test Report**
   - Compile: Manual + automated results
   - Analyze: Coverage and defects
   - Document: Recommendations and findings

7. **STEP 7: Commit to Git**
   - Stage all artifacts
   - Create conventional commit
   - Configure remote repository

8. **STEP 8: Push to GitHub**
   - Push to remote with authentication
   - Handle: Secret detection and removal
   - Verify: Files accessible on GitHub

## File Organization

```
workspace/
├── specs/
│   ├── README.md
│   └── {feature}-test-plan.md
├── tests/
│   └── {feature}/
│       ├── fixtures.ts
│       ├── helpers.ts
│       └── spec.ts
├── test-results/
│   ├── STEP1-*.md
│   ├── STEP2-*.md
│   ├── STEP3-EXPLORATORY-TEST-EXECUTION-REPORT.md
│   ├── STEP4-TEST-AUTOMATION-SCRIPTS-GENERATED.md
│   ├── STEP5-EXECUTE-AND-HEAL-TESTS-PROGRESS.md
│   └── STEP6-TEST-REPORT-CREATED.md
└── .gitignore
```

## Configuration Parameters

**For Each Workflow Execution:**
- `feature_name`: Name of feature being tested
- `ado_url`: Azure DevOps user story URL
- `app_url`: Application URL to test
- `test_credentials`: User credentials for testing
- `git_url`: GitHub repository URL

## Best Practices

1. **Test Planning**
   - Always create comprehensive test plan first
   - Map all acceptance criteria to test scenarios
   - Include positive and negative paths

2. **Manual Testing**
   - Exploratory testing reveals UI issues
   - Screenshot evidence supports findings
   - Document unexpected behaviors

3. **Automation**
   - Use stable selectors (IDs, roles, attributes)
   - Implement wait strategies based on UI
   - Follow Page Object Model pattern

4. **Healing**
   - Auto-heal obvious issues first
   - Document persistent failures
   - Investigate root causes

5. **Reporting**
   - Always include executive summary
   - Document all failures with reproduction steps
   - Provide clear recommendations

## Environment Setup

- Playwright v1.58.0+
- TypeScript v5.9.3+
- Node.js 18+
- Git + GitHub configured

## Troubleshooting

### Common Issues

1. **Selector Not Found**
   - Use browser dev tools to inspect
   - Try alternative selectors (role, aria-label, data-testid)
   - Add explicit waits

2. **Navigation Timeout**
   - Increase timeout configuration
   - Check dialog/popup handling
   - Verify URL change in waitForNavigation

3. **Dialog/Modal Issues**
   - Inspect modal element structure
   - Use JavaScript direct clicks if selector fails
   - Add explicit wait for modal

## Success Criteria

✅ Workflow is complete when:
- All 8 steps executed successfully
- Test report generated with results
- All artifacts committed to Git
- GitHub repository updated
- Team has access to repository

## Next Steps After Workflow

1. Share test report with team
2. Create GitHub issues for defects
3. Assign bugs to development team
4. Schedule follow-up testing after fixes
```

---

## Workflow Templates

### Template 1: Login Feature Testing

**File:** `workflows/template-login.yml`

```yaml
workflow_template: "login_feature_testing"
feature_name: "Student Login Portal"
description: "Complete testing workflow for authentication features"

test_scope:
  - Valid login scenarios
  - Invalid credential handling
  - Error message validation
  - Password security (masking, special chars)
  - Form validation
  - Navigation after login
  - Session management
  - Security tests (SQL injection, XSS)

test_data_requirements:
  valid_accounts: 3
  invalid_accounts: 5
  security_payloads: 11
  viewport_sizes: 6

expected_metrics:
  test_scenarios: 21+
  acceptance_criteria_coverage: 70%+
  security_tests: 7+
  pass_rate_target: 80%+

file_structure:
  test_plan: "specs/login-test-plan.md"
  test_scripts: "tests/login/"
  test_report: "test-results/login-TEST-REPORT.md"
  fixtures: "tests/login/login.fixtures.ts"
  helpers: "tests/login/login.helpers.ts"
```

### Template 2: Checkout/Purchase Flow

**File:** `workflows/template-checkout.yml`

```yaml
workflow_template: "checkout_workflow_testing"
feature_name: "E-Commerce Checkout"
description: "Complete testing for purchase and payment workflow"

test_scope:
  - Cart validation
  - Product selection
  - Quantity changes
  - Discount codes
  - Shipping options
  - Payment methods
  - Address validation
  - Order confirmation
  - Error scenarios

test_data_requirements:
  valid_products: 5+
  discount_codes: 3+
  payment_methods: 4+
  addresses: 3+
  invalid_inputs: 8+

expected_metrics:
  test_scenarios: 30+
  acceptance_criteria_coverage: 75%+
  transaction_tests: 5+
  pass_rate_target: 85%+

file_structure:
  test_plan: "specs/checkout-test-plan.md"
  test_scripts: "tests/checkout/"
  test_report: "test-results/checkout-TEST-REPORT.md"
```

### Template 3: Registration/Onboarding

**File:** `workflows/template-registration.yml`

```yaml
workflow_template: "registration_workflow_testing"
feature_name: "User Registration"
description: "Complete testing for account creation and onboarding"

test_scope:
  - Form validation
  - Email verification
  - Password requirements
  - Duplicate account prevention
  - Terms acceptance
  - Account creation confirmation
  - Email notifications
  - Profile completion
  - Error handling

test_data_requirements:
  valid_users: 5+
  invalid_inputs: 10+
  email_domains: 3+
  password_variations: 6+

expected_metrics:
  test_scenarios: 25+
  acceptance_criteria_coverage: 70%+
  validation_tests: 8+
  pass_rate_target: 85%+

file_structure:
  test_plan: "specs/registration-test-plan.md"
  test_scripts: "tests/registration/"
  test_report: "test-results/registration-TEST-REPORT.md"
```

---

## Agent Execution Guide

### How to Run Autonomously

**Step 1: Invoke Agent with Workflow**

```
@github-copilot: Execute QA automation workflow for US-###

Feature: [Feature Name]
ADO URL: [Azure DevOps link]
GitHub Repo: [Repository URL]
```

**Step 2: Agent Will Autonomously Execute**

The agent will:
1. ✅ Parse workflow configuration
2. ✅ Execute STEP 1-7 sequentially
3. ✅ Generate all artifacts automatically
4. ✅ Handle errors and retries
5. ✅ Commit and push to GitHub
6. ✅ Provide completion summary

**Step 3: Review Results**

- Check GitHub repository for all files
- Review test-results/ directory for reports
- Verify commit history and message
- Validate test metrics and coverage

---

## Monitoring & Metrics

### Workflow Health Metrics

```
Metric                    | Target      | Red Flag
--------------------------|-------------|------------------
STEP completion time      | < 2 hours   | > 3 hours
Test plan scenarios       | 20+         | < 10
Manual test pass rate     | 100%        | < 90%
Automation pass rate      | 80%+        | < 50%
Acceptance criteria coverage | 70%+     | < 60%
Git push success          | 100%        | Failed push
Test report quality       | Comprehensive | Incomplete
```

### Success Indicators

✅ **Workflow Success When:**
- All 8 steps completed without blocking errors
- Test report generated with clear findings
- 70%+ acceptance criteria covered
- All artifacts committed to GitHub
- Team has documentation and can review results

⚠️ **Warning Signs:**
- Steps taking longer than expected
- Low test pass rates (< 50%)
- Incomplete test plans
- Missing test reports
- Git push failures

---

## Customization & Variations

### For Different Test Types

1. **Regression Testing**
   - Reuse existing test script locations
   - Skip STEP 2 (use existing test plan)
   - Focus on STEP 5 (execute existing tests)

2. **Performance Testing**
   - Add performance metrics to STEP 6
   - Extend test report with load analysis
   - Include timing analysis

3. **Security Testing**
   - Expand STEP 2 with security scenarios
   - Add OWASP test cases
   - Include vulnerability scanning

4. **Cross-Browser Testing**
   - Modify playwright.config.ts to include multiple browsers
   - Run STEP 5 with each browser configuration
   - Generate per-browser test reports

---

## Next Steps

1. ✅ Save this configuration file as `qa-workflow.config.yml`
2. ✅ Save agent instructions as `.instructions.md`
3. ✅ Create workflow templates in `workflows/` directory
4. ✅ Commit all configuration to Git
5. ✅ Document team access and usage
6. ✅ Train team on workflow execution
7. ✅ Monitor metrics and refine process

---

## Summary

This setup enables:
- **Autonomous execution** by agents without manual intervention
- **Standardized process** across all features and teams
- **Reusable templates** for different feature types
- **Consistent quality** through defined standards
- **Future scalability** to multiple projects

The workflow is now ready for any future user story testing!
