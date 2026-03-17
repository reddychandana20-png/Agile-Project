# QA Automation Workflow Templates

**Purpose:** Reusable workflow configurations for autonomous QA automation across different feature types  
**Version:** 1.0  
**Last Updated:** March 17, 2026

---

## Quick Start

### Using a Template:

1. Identify your feature type (Login, Checkout, Registration, etc.)
2. Select the corresponding template from this directory
3. Provide the required inputs to the agent
4. Agent autonomously executes the full 8-step workflow

### Example:

```
I need to test a new login feature.

Execute QA automation workflow for US-###
Using template: template-login.yml

Feature: Student Portal Login
ADO URL: https://dev.azure.com/project/_workitems/edit/###/
App URL: https://app.example.com
Credentials: testuser@example.com / Password123!
GitHub: https://github.com/org/repo.git
```

---

## Available Templates

### 1. Login Feature Testing
**File:** `template-login.yml`  
**Use Cases:**
- Student/user login portals
- Authentication testing
- Password security validation
- Session management
- Error handling for auth failures

**Includes:**
- 21+ test scenarios
- 3 valid accounts + 5 invalid scenarios
- 11 security payloads (SQL injection, XSS)
- Form validation tests
- CSRF/HTTPS security checks

**Test Categories:**
- ✅ Positive path (valid login)
- ✅ Negative path (invalid credentials)
- ✅ Security (injection, XSS, CSRF)
- ✅ Form behavior (masking, validation)

**Expected Metrics:**
- Pass Rate: 85%+
- Coverage: 75%+
- Execution Time: < 5 min

---

### 2. Checkout Workflow Testing
**File:** `template-checkout.yml`  
**Use Cases:**
- E-commerce checkout flows
- Purchase workflows
- Payment processing
- Cart management
- Order confirmation

**Includes:**
- 30+ test scenarios
- 5+ test products with real pricing
- 3+ discount/coupon codes
- 4 payment methods (credit, debit, digital wallet)
- 3+ shipping addresses

**Test Categories:**
- ✅ Cart management (add, update, remove)
- ✅ Discount handling (valid, expired, invalid codes)
- ✅ Shipping (methods, addresses, costs)
- ✅ Payment (validation, processing, errors)
- ✅ Order confirmation (summary, email, invoice)

**Expected Metrics:**
- Pass Rate: 85%+
- Coverage: 80%+
- Execution Time: < 10 min
- Transaction Success: 99.5%

---

### 3. Registration & Onboarding
**File:** `template-registration.yml`  
**Use Cases:**
- New user registration
- Account creation
- Email verification
- Profile setup
- Onboarding workflows

**Includes:**
- 25+ test scenarios
- 5+ valid email formats
- 8+ invalid email variations
- 10+ password variations
- 3 account types (student, teacher, parent)

**Test Categories:**
- ✅ Form validation (email, password, fields)
- ✅ Email verification (delivery, links, tokens)
- ✅ Password requirements (strength, confirmation)
- ✅ Account creation (duplicate prevention, role assignment)
- ✅ Profile completion (name, grade, preferences)

**Expected Metrics:**
- Pass Rate: 85%+
- Coverage: 75%+
- Execution Time: < 8 min
- Email Delivery: 99%+

---

## Template Structure

Each template contains:

### Core Configuration
```yaml
workflow_template: "template_name"
feature_name: "Feature being tested"
description: "Overview of testing scope"
```

### Test Scope
```yaml
test_scope:
  - Feature 1
  - Feature 2
  - Feature 3
```

### Test Categories
Organized into logical groups with specific test requirements

### Test Data
```yaml
test_data:
  valid_entries: [...]
  invalid_entries: [...]
  edge_cases: [...]
```

### Security Tests
- SQL injection payloads
- XSS attack patterns
- CSRF validation
- Encryption verification

### Performance Targets
Expected response times and thresholds

### Success Criteria
Pass rates, coverage percentages, critical issue expectations

### File Structure
Predefined organization for generated artifacts

---

## How Templates Work with Agent

### Workflow Execution:

```
Agent Receives Request
    ↓
Loads Template Configuration
    ↓
STEP 1: Extract Requirements
    ↓
STEP 2: Create Test Plan (using template scope)
    ↓
STEP 3: Perform Exploratory Testing
    ↓
STEP 4: Generate Automation Scripts (using template structure)
    ↓
STEP 5: Execute and Heal Tests
    ↓
STEP 6: Create Test Report
    ↓
STEP 7: Commit to Git
    ↓
STEP 8: Push to GitHub
    ↓
Workflow Complete ✅
```

### Template Integration Points:

1. **STEP 2:** Test plan includes template test categories
2. **STEP 4:** Scripts organized per template file structure
3. **STEP 5:** Test data from template used for execution
4. **STEP 6:** Coverage analysis against template criteria
5. **STEP 8:** Directory structure follows template layout

---

## Creating Custom Templates

### Template Requirements:

1. **Header Information**
   ```yaml
   workflow_template: "my_feature"
   feature_name: "Feature Name"
   description: "What is tested"
   ```

2. **Test Scope** - List all features to test

3. **Test Categories** - Organized test scenarios

4. **Test Data** - Valid, invalid, edge case data

5. **Security Tests** - Vulnerability test payloads

6. **Performance Targets** - Response time expectations

7. **Success Criteria** - Pass rates, coverage goals

8. **File Structure** - Directory organization

### Example Custom Template:

```yaml
workflow_template: "my_custom_feature"
feature_name: "My New Feature"
description: "Testing workflow for my custom feature"

test_scope:
  - Feature 1
  - Feature 2

test_categories:
  category_1:
    - test_1
    - test_2

test_data:
  valid: [...]
  invalid: [...]

security_tests:
  - injection_test
  - xss_test

performance_targets:
  operation: "< 2 seconds"

success_criteria:
  pass_rate: "85%+"
  coverage: "75%+"

file_structure:
  test_plan: "specs/my-feature-test-plan.md"
  test_scripts: "tests/my-feature/"
  test_report: "test-results/my-feature-TEST-REPORT.md"
```

---

## Customizing Templates for Your Project

### Scenario 1: Modify Existing Template

```bash
# Copy template for customization
cp template-login.yml template-student-login.yml

# Edit template-student-login.yml
# - Add your specific test cases
# - Include your URL and test credentials
# - Customize success criteria
# - Save to workflows/ directory
```

### Scenario 2: Combine Multiple Templates

```yaml
workflow_template: "login_and_dashboard"
feature_name: "Login + Dashboard Access"
description: "Complete user journey from login to dashboard"

# Combine test categories from template-login.yml
# Add dashboard navigation tests
# Include dashboard element verification
# Add state management tests
```

### Scenario 3: Create Priority-Based Variant

```yaml
workflow_template: "login_p0_only"
feature_name: "Login - Critical Path Only"
description: "Testing critical login functionality"

# Include only P0 tests from template-login.yml
# Skip optional/edge case scenarios
# Focus on happy path and critical errors
# Reduce execution time to < 3 minutes
```

---

## Integration with CI/CD

### GitHub Actions Integration:

```yaml
name: QA Automation Workflow

on:
  pull_request:
    types: [opened, synchronize]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Run QA Workflow
        run: |
          node qa-workflow.js \
            --template template-login.yml \
            --feature "Login" \
            --url "https://app.example.com"
```

---

## Template Maintenance

### Review Frequency
- **Monthly:** Update test data with new scenarios
- **Quarterly:** Review success criteria and adjust targets
- **Annually:** Comprehensive template audit

### Version Management
```yaml
template_version: "1.0"
last_updated: "2026-03-17"
created_by: "QA Agent"
approved_by: "QA Lead"
```

### Deprecation Policy
- Mark obsolete templates with `deprecated: true`
- Maintain backwards compatibility for 2 versions
- Document migration path to new template

---

## Best Practices

### ✅ DO:

1. **Use templates for standard workflows**
   - Login, checkout, registration - use provided templates
   - Custom features - create derived templates

2. **Version control your templates**
   - Commit template changes to Git
   - Track test data updates
   - Document modifications

3. **Share templates across teams**
   - Promote consistency
   - Reduce duplication
   - Enable knowledge sharing

4. **Monitor template performance**
   - Track pass rates per template
   - Identify failing scenarios
   - Continuously improve

5. **Update test data regularly**
   - Add new test scenarios
   - Remove obsolete test cases
   - Keep edge cases current

### ❌ DON'T:

1. **Hardcode URLs and credentials**
   - Use template variables
   - Provide at runtime
   - Protect sensitive data

2. **Create redundant templates**
   - Reuse existing templates
   - Create variants instead
   - Maintain single source of truth

3. **Ignore template maintenance**
   - Review regularly
   - Update with new findings
   - Archive old versions

4. **Forget about security**
   - Don't expose secrets in templates
   - Use secure test data
   - Follow security guidelines

---

## Troubleshooting

### Template Not Found
**Error:** `Template template-myfeature.yml not found`  
**Solution:** Verify template filename and location in `workflows/` directory

### Invalid YAML Syntax
**Error:** `YAML parsing error in template`  
**Solution:** Validate YAML markup - check indentation, quotes, colons

### Missing Required Fields
**Error:** `Required field 'test_scope' missing`  
**Solution:** Add missing required fields from template requirements

### Test Data Issues
**Error:** `Test data not provided for template`  
**Solution:** Include test data in template or provide at runtime

---

## Example Workflow Output

### Using template-login.yml:

```
✅ Workflow Started for: Student Login Portal
├── STEP 1: Requirements Extracted (14 acceptance criteria)
├── STEP 2: Test Plan Created (21 test scenarios)
├── STEP 3: Exploratory Testing (2/2 tests PASS)
├── STEP 4: Automation Scripts (22 test cases)
├── STEP 5: Tests Executed (11 PASS, 11 FAIL)
├── STEP 6: Report Generated (23 pages)
├── STEP 7: Committed to Git (71 files)
└── STEP 8: Pushed to GitHub ✅

📊 Results:
- Pass Rate: 50%
- Coverage: 71% acceptance criteria
- Critical Issues: 2
- Repository: https://github.com/org/repo

📝 Artifacts Generated:
- specs/login-test-plan.md
- tests/login/login.spec.ts
- test-results/login-TEST-REPORT.md
- And 68 more files...
```

---

## Next Steps

1. ✅ Choose appropriate template for your feature
2. ✅ Provide required configuration (URLs, credentials, etc.)
3. ✅ Request agent to execute workflow
4. ✅ Review generated test report
5. ✅ Share results and artifacts with team
6. ✅ Create GitHub issues for any defects
7. ✅ Plan remediation sprint

---

## Support & Questions

### Template Questions:
- Review specific template documentation
- Check YAML structure and examples
- Verify test data and scenarios

### Workflow Questions:
- See `.instructions.md` for agent capabilities
- Check `QA_AUTOMATION_WORKFLOW_SETUP.md` for detailed guide
- Review workflow configuration in `qa-workflow.config.yml`

### Issues & Feedback:
- Report template issues
- Suggest improvements
- Request new template types

---

**Ready to execute your QA automation workflow?**

Choose a template and let the agent handle the rest! 🚀
