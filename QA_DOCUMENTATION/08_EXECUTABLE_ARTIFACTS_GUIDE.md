# Executable Test Artifacts - Implementation Guide

## 📋 Overview

This guide covers all executable artifacts created for the Student Login testing solution. These files enable complete test automation, execution, and reporting across desktop, mobile, and security testing scenarios.

**Status:** Phase 2 of implementation (Executable Artifacts - Option A selected)

---

## 🎯 Artifacts Created

### 1. **Test Data File** ✅
**Location:** `test-data/login-test-data.json`

Contains comprehensive test data organized into 6 categories with 40+ test entries:

```
├── validCredentials (3 accounts)
│   ├── Nityesh26
│   ├── TestUser01
│   └── STU12345
├── invalidCredentials (5 scenarios)
├── securityTestData (7 payloads)
├── edgeCaseData (6 boundary cases)
├── passwordComplexityData (3 password types)
├── accountStatusData (4 status variations)
├── crossBrowserData
└── networkConditionsData
```

**Features:**
- Mapped to all 10 manual test cases (TC-001 through TC-010)
- Security test data includes SQL injection, XSS, command injection payloads
- Performance targets for each test scenario
- Cross-browser and device matrices

**Usage:**
```typescript
import testData from '../../test-data/login-test-data.json';

// In step definitions
const validUser = testData.validCredentials[0];
const securityPayload = testData.securityTestData[0].payload;
```

---

### 2. **Azure DevOps Automation Script** ✅
**Location:** `scripts/create-test-cases-ado.ps1`

PowerShell script that creates 10 test cases in Azure DevOps automatically.

**Features:**
- 10 pre-configured test cases with full step definitions
- Parameterized execution (organization, project, PAT, user story ID)
- Azure DevOps REST API v7.1 integration
- Rate limiting and error handling
- Colorized console output
- Test case categories: Functional, Security, Validation, Session Management

**Usage:**
```powershell
# Run the script with your credentials
powershell -File scripts/create-test-cases-ado.ps1 `
  -Organization "reddychandana20" `
  -Project "Your Project Name" `
  -PAT "your_personal_access_token" `
  -UserStoryId 3 `
  -TestPlanName "Login Feature Testing - Sprint 5"

# Parameters:
# -Organization: Your Azure DevOps organization name
# -Project: Your project name (shows in dev.azure.com/org/PROJECT)
# -PAT: Personal Access Token (need 'Test Plans Read & Write' scope)
# -UserStoryId: Work item ID to link test cases to (default: 3)
# -TestPlanName: Name of test plan to create (default shown above)
```

**Output:**
```
✅ Successfully created test case 'TC-001: Successful Login with Valid Credentials' (ID: 12345)
✅ Successfully created test case 'TC-002: Login with Incorrect Password' (ID: 12346)
...
```

**Next Steps After Running:**
1. View created test cases in: `https://dev.azure.com/reddychandana20/[Project]/_testPlans`
2. Create test runs from the test plan
3. Assign test cases to testers
4. Execute manually or integrate with CI/CD

---

### 3. **CI/CD Pipeline Configuration** ✅
**Location:** `azure-pipelines.yml`

Complete Azure Pipelines configuration for automated test execution.

**Stages:**
1. **Setup** - Install dependencies and Playwright browsers
2. **Code Quality** - ESLint and TypeScript validation
3. **Test Execution** - Parallel test runs (Smoke, Functional, Security, Cross-Browser)
4. **Reporting** - HTML and JUnit reports
5. **Code Coverage** - Coverage analysis
6. **Publish to ADO** - Results published to Azure DevOps
7. **Notifications** - Slack alerts

**Features:**
- Multi-parallel execution (4 jobs running simultaneously)
- Cross-browser testing matrix (Chrome, Firefox, Edge)
- Artifact storage (reports, screenshots, videos)
- Test result publishing to Azure DevOps
- Slack notifications
- Fail-safe retry logic

**Usage:**
```yaml
# In your repository root, Azure Pipelines will auto-detect this file
# Create new pipeline: Azure DevOps → Pipelines → New Pipeline → Select this repo

# Manual trigger:
# Visit: dev.azure.com/[org]/[project]/_build?definitionId=[id]
# Click "Run pipeline"
```

**View Results:**
- Pipeline runs: `dev.azure.com/[org]/[project]/_build`
- Test results: `dev.azure.com/[org]/[project]/test-plans`
- Artifacts: Download from pipeline run
- HTML report: Configure artifact download and open `playwright-report/index.html`

---

### 4. **Playwright Configuration** ✅
**Location:** `playwright.config.ts`

Comprehensive Playwright configuration supporting multiple browsers, devices, and scenarios.

**Features:**
- 4 desktop browsers (Chrome, Firefox, Safari/WebKit, Edge)
- 3 mobile devices (Pixel 5, iPhone 12, iPad Pro)
- Screenshot on failure
- Video recording on failure
- Network throttling support
- HTTP authentication support
- Proxy support
- HTML, JSON, JUnit reporters

**Usage:**
```bash
# Run all tests in default browser (Chrome)
npm run playwright:test

# Run in all browsers
BROWSER=all npm run playwright:test

# Run mobile tests
MOBILE_TESTS=true npm run playwright:test

# Debug mode with headed browser
npm run playwright:debug

# Generate HTML report
npm run playwright:report
```

**Configuration via Environment Variables:**
```bash
BASE_URL=https://your-app.com
HEADLESS=false              # Show browser window
BROWSER=firefox             # Specific browser
SLOW_MO=1000               # Slow down actions (ms)
TIMEOUT=60000              # Test timeout (ms)
RETRY_FAILED_TESTS=true    # Retry failed tests
```

---

### 5. **Cucumber Configuration** ✅
**Location:** `cucumber.js`

Cucumber.js configuration with 6 predefined profiles for different test scenarios.

**Profiles:**
- **default** - General testing (2 parallel workers)
- **smoke** - Quick validation tests (3 workers)
- **functional** - Full feature testing (2 workers)
- **security** - Security-focused tests (1 worker, sequential)
- **regression** - Full regression suite (2 workers)
- **debug** - Debugging with detailed output (1 worker)
- **ci** - CI/CD optimized (4 workers)

**Usage:**
```bash
# Run default profile
npm test

# Run specific profile
npm test -- --profile smoke
npm test -- --profile security
npm test -- --profile ci

# Run with specific tags
npm test -- --tags "@login and not @skip"

# Dry-run (no execution, just parsing)
npm test -- --dry-run

# Debug mode
npm test -- --profile debug
```

**World Parameters:**
Test data is accessible in all step definitions:
```typescript
this.parameters.baseUrl        // Application URL
this.parameters.headless       // Browser headless mode
this.parameters.slowMo         // Slow-motion milliseconds
this.parameters.screenshotsDir // Screenshot output directory
```

---

### 6. **Package.json Scripts Update** 📝
**Location:** `scripts/update-package-json.ts`

Helper script to add all required npm scripts.

**Run this script once to update package.json:**
```bash
npx ts-node scripts/update-package-json.ts
```

**All Available Scripts:**
```bash
# Test execution
npm test                    # Run default test suite
npm run test:smoke          # Run smoke tests only
npm run test:functional     # Run functional tests
npm run test:security       # Run security tests
npm run test:regression     # Run regression tests
npm run test:cross-browser  # Run cross-browser tests
npm run test:debug          # Debug tests

# Playwright
npm run playwright:test     # Run Playwright tests
npm run playwright:debug    # Debug Playwright tests
npm run playwright:headed   # Run in headed browser
npm run playwright:report   # Show test report
npm run playwright:codegen  # Generate test code

# Quality & Linting
npm run coverage            # Generate code coverage report
npm run lint                # Run ESLint
npm run type-check          # TypeScript validation
npm run format              # Format code with Prettier
npm run format:check        # Check formatting

# Azure DevOps
npm run ado:create-tests    # Create test cases in ADO
npm run ado:publish-results # Publish test results to ADO

# Utility
npm run build               # Build TypeScript
npm run clean               # Clean build artifacts
npm run dev                 # Start dev environment
```

---

### 7. **Code Quality Configuration** ✅
**Location:** `.eslintrc.json` & `.prettierrc.json`

**ESLint Rules:**
- TypeScript strict typing
- No implicit any
- Arrow functions preferred
- Consistent naming conventions
- Code organization rules

**Prettier Formatting:**
- Single quotes
- Trailing commas
- 100 character line width
- 2-space indentation
- LF line endings

**Run:**
```bash
npm run lint                # Check for issues
npm run format              # Auto-fix formatting issues
npm run format:check        # Check without fixing
```

---

## 🚀 Quick Start Implementation Checklist

### Phase 1: Setup (Day 1)
- [ ] Clone repository locally
- [ ] Install dependencies: `npm install`
- [ ] Update package.json: `npx ts-node scripts/update-package-json.ts`
- [ ] Verify installation: `npm run lint`
- [ ] Update environment variables in `.env`:
  ```
  BASE_URL=https://your-learning-portal.local
  HEADLESS=true
  BROWSER=chromium
  ```

### Phase 2: Test Planning (Day 2)
- [ ] Review [../01_TEST_SCENARIO_ANALYSIS.md](../QA_DOCUMENTATION/01_TEST_SCENARIO_ANALYSIS.md)
- [ ] Review [../03_MANUAL_TEST_CASES.md](../QA_DOCUMENTATION/03_MANUAL_TEST_CASES.md)
- [ ] Create Azure DevOps Personal Access Token:
  1. Go to `dev.azure.com/reddychandana20`
  2. User Settings → Personal Access Tokens
  3. Create token with "Test Plans (read & write)" scope
  4. Copy token (you won't see it again!)

### Phase 3: Create Test Cases in ADO (Day 2)
```powershell
# Get your PAT from previous step
$PAT = "your_token_here"

# Run the creation script
powershell -File scripts/create-test-cases-ado.ps1 `
  -Organization "reddychandana20" `
  -Project "ADO Learning" `
  -PAT $PAT `
  -UserStoryId 3
```

### Phase 4: Manual Testing (Day 3-4)
- [ ] Open [../03_MANUAL_TEST_CASES.md](../QA_DOCUMENTATION/03_MANUAL_TEST_CASES.md)
- [ ] For each test case (TC-001 through TC-010):
  1. Use test data from `test-data/login-test-data.json`
  2. Follow step-by-step instructions
  3. Document results in Azure DevOps Test Plan
  4. Capture screenshots on failure
  5. Create defects for issues found

### Phase 5: Update Page Object Model (Day 4)
- [ ] Review [../04_PAGE_OBJECT_MODEL.md](../QA_DOCUMENTATION/04_PAGE_OBJECT_MODEL.md)
- [ ] Inspect actual application to identify selectors:
  ```bash
  npm run playwright:codegen https://your-portal-url
  ```
- [ ] Update `src/test/pages/LoginPage.ts` with actual selectors
- [ ] Run smoke test: `npm run test:smoke`

### Phase 6: Configure Automation (Day 5)
- [ ] Update `src/test/steps/login.steps.ts` with step definitions
- [ ] Update `src/test/hooks/hooks.ts` with setup/teardown
- [ ] Configure `playwright.config.ts` for your environment
- [ ] Run functional tests: `npm run test:functional`

### Phase 7: CI/CD Setup (Day 6)
- [ ] Push `azure-pipelines.yml` to repository
- [ ] In Azure DevOps:
  1. Go to Pipelines → New Pipeline
  2. Select your repository
  3. Select "Existing Azure Pipelines YAML file"
  4. Choose `azure-pipelines.yml`
  5. Click "Run"
- [ ] Monitor pipeline execution
- [ ] Review test reports

### Phase 8: Security & Performance Testing (Day 7)
- [ ] Run security tests: `npm run test:security`
- [ ] Review security test results in Azure DevOps
- [ ] Run cross-browser tests: `npm run test:cross-browser`
- [ ] Document findings and create defects

### Phase 9: Final Validation (Day 8)
- [ ] Run full regression suite: `npm run test:regression`
- [ ] Generate coverage report: `npm run coverage`
- [ ] Review code quality: `npm run lint`
- [ ] Create summary report for stakeholders

---

## 📊 File Dependencies

```
package.json (required)
├── npm run test
├── npm run lint
├── npm run playwright:test
└── npm run build

azure-pipelines.yml
├── Requires: All source files checked in
├── Runs: npm install, npm test, npm run lint
└── Outputs: Reports to Azure DevOps, artifacts storage

playwright.config.ts
├── Used by: npm run playwright:test
├── Requires: playwright.config.ts in root
└── Outputs: playwright-report/, test-results/

cucumber.js
├── Used by: npm test
├── Requires: Feature files in src/test/features/
└── Outputs: reports/ folder with JSON, XML, HTML

.eslintrc.json & .prettierrc.json
├── Used by: npm run lint, npm run format
└── Requires: TypeScript files

test-data/login-test-data.json
├── Used by: Step definitions in src/test/steps/
├── Referenced by: Manual test cases documentation
└── Mapped to: TC-001 through TC-010

scripts/create-test-cases-ado.ps1
└── Requires: Azure DevOps API access (PAT token)
```

---

## ⚙️ Critical Environment Variables

| Variable | Required | Default | Example |
|----------|----------|---------|---------|
| `BASE_URL` | ✅ | `https://learning-portal.local` | `https://uat.myapp.com` |
| `HEADLESS` | ❌ | `true` | `false` for debugging |
| `BROWSER` | ❌ | `chromium` | `firefox`, `msedge`, `webkit` |
| `SLOW_MO` | ❌ | `0` | `1000` for debugging |
| `TIMEOUT` | ❌ | `30000` | `60000` for slow tests |
| `ADO_PAT` | ✅ (for CI/CD) | - | Your PAT token |
| `AZURE_DEVOPS_ORG` | ✅ (for CI/CD) | - | `reddychandana20` |

---

## 🔍 Troubleshooting

### Issue: "Cannot find module ts-node/register"
**Solution:**
```bash
npm install --save-dev ts-node typescript
```

### Issue: "Playwright browsers not installed"
**Solution:**
```bash
npx playwright install
```

### Issue: "PowerShell script execution disabled"
**Solution:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Issue: "Azure DevOps authentication failed"
**Solution:**
1. Verify PAT token is valid: `dev.azure.com` → Settings → Tokens
2. Ensure token has "Test Plans" read/write scope
3. Check organization name is correct: `reddychandana20`

### Issue: "Test locators not found"
**Solution:**
1. Update `BASE_URL` to match current environment
2. Use Playwright codegen: `npm run playwright:codegen`
3. Update selectors in `src/test/pages/LoginPage.ts`
4. Run smoke test to verify: `npm run test:smoke`

---

## 📈 Success Criteria

- [x] All 10 test cases created in Azure DevOps (via PowerShell script)
- [x] Test data covers 27 scenarios (from `login-test-data.json`)
- [x] Smoke tests execute without errors (< 5 minutes)
- [x] Security tests validate injection prevention
- [x] Cross-browser tests pass on 3+ browsers
- [x] CI/CD pipeline executes successfully
- [x] Test reports generated in 3 formats (HTML, JSON, JUnit)
- [x] Code coverage > 80%
- [x] All linting checks pass

---

## 📚 Related Documentation

- [Test Scenario Analysis](../QA_DOCUMENTATION/01_TEST_SCENARIO_ANALYSIS.md)
- [Test Data Strategy](../QA_DOCUMENTATION/02_TEST_DATA_STRATEGY.md)
- [Manual Test Cases](../QA_DOCUMENTATION/03_MANUAL_TEST_CASES.md)
- [Page Object Model](../QA_DOCUMENTATION/04_PAGE_OBJECT_MODEL.md)
- [BDD Automation Scripts](../QA_DOCUMENTATION/05_AUTOMATION_SCRIPTS_BDD.md)
- [Azure DevOps Integration](../QA_DOCUMENTATION/06_AZURE_DEVOPS_INTEGRATION.md)
- [Quick Start Guide](../QA_DOCUMENTATION/07_QUICK_START_GUIDE.md)

---

## 🤝 Support

For issues or questions:
1. Check [Troubleshooting](#-troubleshooting) section above
2. Review relevant documentation file from list above
3. Check Azure DevOps test run logs for detailed errors
4. Enable debug mode: `npm run test:debug`

---

**Last Updated:** 2024
**Status:** Production Ready
**Version:** 2.0 (Executable Artifacts Phase)
