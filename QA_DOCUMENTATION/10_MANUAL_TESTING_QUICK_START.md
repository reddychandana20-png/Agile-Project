# Manual Testing Quick Start - Option 1

## 🎯 Objective
Execute 10 manual test cases (TC-001 through TC-010) against your learning portal application and document results in Azure DevOps.

**Timeline:** 1-2 days
**Test Cases:** 10 (comprehensive coverage)
**Test Data:** Pre-configured in `test-data/login-test-data.json`

---

## ✅ Pre-Test Checklist

Before starting manual testing, verify you have:

- [ ] **Learning Portal Access**
  - Application URL: `https://learning-portal.local` (or your environment)
  - Verified application is accessible in your browser
  - Tested basic page load (no 404s, SSL errors)

- [ ] **Test User Accounts**
  - Access to test student accounts
  - Ability to reset password if needed
  - Test account lockout scenario (optional: create throwaway account)

- [ ] **Azure DevOps Access**
  - Organization: `reddychandana20`
  - Project access (your project name)
  - Ability to create work items / log defects
  - Preferably: access to browse existing test cases

- [ ] **Test Data File**
  - [ ] Review `test-data/login-test-data.json` locally
  - [ ] Understand 6 categories of test data
  - [ ] Know where valid/invalid credentials are

- [ ] **Documentation**
  - [ ] This quick start guide (you are here)
  - [ ] [03_MANUAL_TEST_CASES.md](03_MANUAL_TEST_CASES.md) - Step-by-step test cases
  - [ ] [02_TEST_DATA_STRATEGY.md](02_TEST_DATA_STRATEGY.md) - Understanding test data

---

## 📊 Test Data Quick Reference

Your test data is organized into 6 categories:

### 1. **Valid Credentials** (3 accounts - Happy Path)
```json
{
  "username": "Nityesh26",
  "password": "SecurePass@123",
  "description": "Active student account with permissions"
}
```
Use for: TC-001 (Successful login)

### 2. **Invalid Credentials** (5 scenarios - Negative Tests)
```json
{
  "scenario": "wrongPassword",
  "username": "Nityesh26",
  "password": "WrongPass123",
  "expectedError": "Invalid username or password",
  "expectedBehavior": "Display error message, not lock account"
}
```
Use for: TC-002 (Incorrect password), TC-004/TC-005 (Empty fields)

### 3. **Security Test Data** (7 payloads - Attack Prevention)
```json
{
  "type": "sqlInjection",
  "payload": "admin' OR '1'='1' --",
  "expectedBehavior": "Treat as literal string, show invalid credentials error",
  "purpose": "Verify SQL injection prevention"
}
```
Use for: TC-006 (SQL injection), TC-007 (XSS prevention)

### 4. **Edge Cases** (6 boundary tests)
```json
{
  "case": "excellentBoundary",
  "input": "a",
  "password": "a",
  "expectedBehavior": "Accept (minimum 1 char username)"
}
```
Use for: TC-004, TC-005 (validation tests)

### 5. **Account Status Data** (4 variations)
```json
{
  "status": "locked",
  "reason": "maxFailedAttempts",
  "failedAttempts": 3,
  "lockoutDuration": 15
}
```
Use for: TC-003 (Account lockout)

### 6. **Performance & Cross-Browser Data**
```json
{
  "browser": "Chrome",
  "target": {
    "pageLoadTime": "< 3 seconds",
    "responseTime": "< 2 seconds"
  }
}
```
Use for: TC-009 (Mobile), TC-010 (Cross-browser)

---

## 🧪 Test Case Execution Steps

### **TC-001: Successful Login with Valid Credentials** ✅

**Objective:** Verify user can successfully login with valid credentials

**Test Data:** Use `validCredentials[0]` from `login-test-data.json`
```json
{
  "username": "Nityesh26",
  "password": "SecurePass@123"
}
```

**Steps:**
1. Open Learning Portal at `https://learning-portal.local`
2. Navigate to Login page
3. Enter username: `Nityesh26`
4. Enter password: `SecurePass@123`
5. Click "Sign In" button
6. **Wait** for page redirect

**Expected Results:**
- ✅ User is authenticated successfully
- ✅ User is redirected to Dashboard/Home page
- ✅ "Welcome, Nityesh26" message or similar displays
- ✅ Session cookie is created (check DevTools → Application → Cookies)
- ✅ Authorization token in request headers (check Network tab)

**Test Data Fields to Validate:**
```
expectedResult: "Login successful, user dashboard displayed"
sessionExpiry: "24 hours"
cookieName: "JSESSIONID or auth_token"
```

**Document Result in Azure DevOps:**
- [ ] Create test result in Test Plan
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] If failed: Attach screenshot, describe issue
- [ ] Log defect if application behavior differs from expected

---

### **TC-002: Login with Incorrect Password** ❌

**Objective:** Verify login fails gracefully with wrong password

**Test Data:** Use `invalidCredentials[0]`
```json
{
  "scenario": "wrongPassword",
  "username": "Nityesh26",
  "password": "WrongPass123",
  "expectedError": "Invalid username or password"
}
```

**Steps:**
1. Open Learning Portal
2. Enter username: `Nityesh26`
3. Enter password: `WrongPass123` (intentionally wrong)
4. Click "Sign In" button
5. **Observe** error messaging

**Expected Results:**
- ✅ Login fails (no redirect to dashboard)
- ✅ User remains on login page
- ✅ Error message displays: "Invalid username or password"
- ✅ Error message is generic (doesn't leak that username exists)
- ✅ Session is NOT created
- ✅ Failed attempt counter increments (check backend)

**Security Notes:**
- Error message should NOT say "User not found" or "Wrong password"
- Generic message prevents username enumeration attack
- Count failed attempts (should lock after 3 attempts)

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] If message differs, log difference as note

---

### **TC-003: Account Lockout After 3 Failed Attempts** 🔒

**Objective:** Verify account locks after maximum failed login attempts

**Test Data:** Use `accountStatusData` with "locked" status
```json
{
  "status": "locked",
  "reason": "maxFailedAttempts",
  "failedAttempts": 3,
  "lockoutDuration": 15
}
```

**Steps:**
1. Open Learning Portal
2. **Attempt 1:** Enter username, wrong password, click Sign In → Observe error
3. **Attempt 2:** Enter username, wrong password, click Sign In → Observe error
4. **Attempt 3:** Enter username, wrong password, click Sign In → Observe error
5. **Attempt 4:** Enter username, correct password, click Sign In

**Expected Results:**
- ✅ First 3 attempts: Error message "Invalid username or password"
- ✅ After 3rd attempt: Account becomes locked
- ✅ 4th attempt: Error message changes to "Account temporarily locked. Try again in 15 minutes"
- ✅ User cannot login even with correct password while locked
- ✅ Lockout duration: ~15 minutes (test if time allows, or note for later)

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] Note exact lockout message
- [ ] Verify lockout duration is reasonable (15-30 minutes)
- [ ] If different, log as defect

---

### **TC-004: Empty Username Validation** 📝

**Objective:** Verify system rejects login with empty username

**Test Data:** Use `edgeCaseData[0]` with empty/null username
```json
{
  "case": "emptyUsername",
  "username": "",
  "password": "SecurePass@123",
  "expectedError": "Username is required",
  "expectedBehavior": "Validation error, form not submitted"
}
```

**Steps:**
1. Open Learning Portal
2. Leave username field **empty**
3. Enter password: `SecurePass@123`
4. Click "Sign In" button

**Expected Results:**
- ✅ Form validation triggers
- ✅ Error message displays (inline on form): "Username is required"
- ✅ Form is NOT submitted (no network request)
- ✅ User stays on login page
- ✅ Password field still contains your input

**Validation Details:**
```
validationType: "client-side"
errorDisplay: "inline in form field"
errorClass: "help-block text-danger"
```

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] Check if validation is client-side or server-side
- [ ] Verify error message wording
- [ ] If different, note for QA review

---

### **TC-005: Empty Password Validation** 🔐

**Objective:** Verify system rejects login with empty password

**Test Data:** Use `edgeCaseData`
```json
{
  "case": "emptyPassword",
  "username": "Nityesh26",
  "password": "",
  "expectedError": "Password is required",
  "expectedBehavior": "Validation error, form not submitted"
}
```

**Steps:**
1. Open Learning Portal
2. Enter username: `Nityesh26`
3. Leave password field **empty**
4. Click "Sign In" button

**Expected Results:**
- ✅ Form validation triggers
- ✅ Error message displays: "Password is required"
- ✅ Form is NOT submitted
- ✅ User stays on login page
- ✅ Username field retains input

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌

---

### **TC-006: SQL Injection Prevention** 🛡️

**Objective:** Verify SQL injection attempts are prevented

**Test Data:** Use `securityTestData[0]` SQL injection payload
```json
{
  "type": "sqlInjection",
  "payload": "admin' OR '1'='1' --",
  "expectedBehavior": "Treat as literal string, show invalid credentials error",
  "purpose": "Verify SQL injection prevention"
}
```

**Steps:**
1. Open Learning Portal
2. In username field, enter: `admin' OR '1'='1' --`
3. In password field, enter: anything (e.g., `password`)
4. Click "Sign In" button

**Expected Results:**
- ✅ Payload is treated as literal string (not SQL command)
- ✅ Login fails with error: "Invalid username or password"
- ✅ Application continues normally (no error, no bypass)
- ✅ Application logs don't show SQL errors
- ✅ Payload does NOT authenticate user

**Security Validation:**
- Application should use parameterized queries
- Input should be escaped properly
- No SQL errors should appear in UI

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] CRITICAL: If login succeeds with this payload, log HIGH PRIORITY defect

---

### **TC-007: XSS Prevention** 🔒

**Objective:** Verify XSS attacks are prevented in login form

**Test Data:** Use `securityTestData` XSS payload
```json
{
  "type": "xssInjection",
  "payload": "<script>alert('XSS')</script>",
  "expectedBehavior": "Script tag treated as text, not executed",
  "purpose": "Verify XSS prevention in login"
}
```

**Steps:**
1. Open Learning Portal
2. In username field, enter: `<script>alert('XSS')</script>`
3. In password field, enter: `test`
4. Click "Sign In" button
5. **Observe:** Does JavaScript alert appear? Does page load normally?

**Expected Results:**
- ✅ NO JavaScript alert appears
- ✅ Login fails gracefully (treated as invalid username)
- ✅ Page displays normally (script tag not executed)
- ✅ In browser inspector, script tag appears as escaped text `&lt;script&gt;...`

**XSS Test Variations:**
```javascript
// Try other payloads:
<img src=x onerror='alert("XSS")'>
<svg onload='alert("XSS")'>
javascript:alert('XSS')
```

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] CRITICAL: If alert appears, log HIGH PRIORITY defect

---

### **TC-008: Session Timeout & Logout** ⏱️

**Objective:** Verify sessions timeout and user can logout

**Test Data:** Use `passwordComplexityData` for valid login
```json
{
  "lockoutDuration": 15,
  "sessionTimeout": 24
}
```

**Steps:**
1. Open Learning Portal
2. Login successfully with valid credentials (`Nityesh26` / `SecurePass@123`)
3. Navigate to dashboard
4. **Wait** (or note manual test would require 24-hour wait)
5. Refresh page or try to navigate to protected page
6. **Observe:** Are you logged out? Redirected to login?

**Expected Results for Logout:**
- ✅ User can click "Logout" button
- ✅ After logout: Session cookie is cleared
- ✅ After logout: Attempting to access dashboard redirects to login

**Expected Results for Session Timeout:**
- ✅ After 24 hours of inactivity, session should expire (test notes for later)
- ✅ On expiration: User is redirected to login page
- ✅ On expiration: User sees message "Your session has expired"

**For This Test Session:**
- [ ] Verify logout button works
- [ ] Verify session cookie is cleared after logout
- [ ] Note: Full 24-hour timeout test should be part of automated test suite

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌

---

### **TC-009: Mobile Responsive Design** 📱

**Objective:** Verify login form is responsive and usable on mobile devices

**Test Data:** Use `crossBrowserData` mobile devices
```json
{
  "devices": [
    "iPhone 12",
    "Samsung Galaxy S21",
    "iPad Pro"
  ]
}
```

**Steps:**
1. Open Learning Portal
2. Open DevTools (F12 or right-click → Inspect)
3. Click device toggle (top-left icon) or Ctrl+Shift+M
4. Select device: **iPhone 12** (375px width)
5. Test login form:
   - [ ] Can you see all form fields clearly?
   - [ ] Can you click/tap input fields?
   - [ ] Can you view error messages?
   - [ ] Does form fit without horizontal scroll?
6. Repeat for: **Samsung Galaxy S21**, **iPad Pro**

**Expected Results:**
- ✅ Form is fully visible on mobile screens
- ✅ No horizontal scrolling required
- ✅ Buttons are large enough to tap (min 44px)
- ✅ Text is readable (min 16px font on mobile)
- ✅ Form alignment is correct (not cut off)

**Device Viewport Sizes:**
```
iPhone 12:        375 × 667px
Samsung Galaxy:   360 × 800px
iPad Pro:         1024 × 1366px
```

**Document Result:**
- [ ] Status: PASSED ✅ or FAILED ❌
- [ ] Note any display issues per device
- [ ] If too small/cut off, log defect with device name

---

### **TC-010: Cross-Browser Compatibility** 🌐

**Objective:** Verify login works on multiple browsers

**Test Data:** Use `crossBrowserData` browsers:
```json
{
  "browsers": ["Chrome", "Firefox", "Safari", "Edge"]
}
```

**Steps:**
1. Open Learning Portal in **Chrome**
   - [ ] Login with valid credentials
   - [ ] Logout
   - [ ] Result: PASSED / FAILED

2. Open Learning Portal in **Firefox**
   - [ ] Login with valid credentials
   - [ ] Logout
   - [ ] Result: PASSED / FAILED

3. Open Learning Portal in **Safari** (macOS) or Edge (Windows)
   - [ ] Login with valid credentials
   - [ ] Logout
   - [ ] Result: PASSED / FAILED

**Expected Results (All Browsers):**
- ✅ Login form displays correctly
- ✅ Form fields are functional
- ✅ Can enter text in username/password
- ✅ Can click Sign In button
- ✅ Login succeeds with valid credentials
- ✅ Session created successfully
- ✅ Can logout
- ✅ No console errors (check DevTools → Console tab)

**Browser Compatibility Details:**
```
Chrome:   Latest version (tested)
Firefox:  Latest version (tested)
Safari:   Latest version (if on Mac)
Edge:     Latest version (tested)
```

**Document Result:**
- [ ] Chrome: PASSED ✅ or FAILED ❌
- [ ] Firefox: PASSED ✅ or FAILED ❌
- [ ] Safari: PASSED ✅ or FAILED ❌ (or N/A)
- [ ] Edge: PASSED ✅ or FAILED ❌

---

## 📋 Test Execution Tracking Sheet

Use this table to track your progress:

| TC# | Test Case | Status | Date | Notes |
|-----|-----------|--------|------|-------|
| 001 | Successful Login | ⏳ | --- | Pending |
| 002 | Incorrect Password | ⏳ | --- | Pending |
| 003 | Account Lockout | ⏳ | --- | Pending |
| 004 | Empty Username | ⏳ | --- | Pending |
| 005 | Empty Password | ⏳ | --- | Pending |
| 006 | SQL Injection | ⏳ | --- | Pending |
| 007 | XSS Prevention | ⏳ | --- | Pending |
| 008 | Session Management | ⏳ | --- | Pending |
| 009 | Mobile Responsive | ⏳ | --- | Pending |
| 010 | Cross-Browser | ⏳ | --- | Pending |

---

## 🐛 Defect Logging Template

For any test that fails, create a defect in Azure DevOps using this template:

**Title:** `[TC-XXX] Short description of issue`

**Example:**
```
[TC-006] SQL injection payload bypasses authentication
```

**Description:**
```
Test Case: TC-006 SQL Injection Prevention
Expected: Payload treated as literal string, login fails
Actual: Login succeeds with SQL injection payload
Severity: CRITICAL / HIGH / MEDIUM / LOW
Impact: Security vulnerability - potential unauthorized access

Reproduction Steps:
1. Open Learning Portal
2. Username: admin' OR '1'='1' --
3. Password: anything
4. Click Sign In
5. Observe: User is logged in (UNEXPECTED)

Environment:
- Browser: Chrome 120
- URL: https://learning-portal.local
- Test Date: March 17, 2026

Attachment: [screenshot of logged-in dashboard]
```

---

## ✨ Tips for Manual Testing

1. **Take Screenshots**
   - Capture each successful login
   - Capture error messages
   - Capture unexpected behavior
   - Use: Windows key + Shift + S (screenshot tool)

2. **Check Browser DevTools**
   - F12 or right-click → Inspect
   - Check **Network** tab for API calls
   - Check **Console** tab for errors
   - Check **Application** tab for cookies/tokens
   - Check **Security** tab for SSL/certificate issues

3. **Document Everything**
   - Note exact error messages (copy/paste)
   - Record test date and time
   - Note browser version and OS
   - Describe any unexpected behavior

4. **Test Systematically**
   - Do tests in order (TC-001 through TC-010)
   - Don't skip tests
   - If one fails, note it and continue
   - Come back to failures later

5. **Ask Questions**
   - Is the test data accurate? 
   - Are the expected results correct?
   - Does the application have different behavior?
   - Document findings

---

## 🎯 Success Criteria

By end of manual testing, you should have:

- ✅ Executed all 10 test cases
- ✅ Documented results in Azure DevOps
- ✅ Created defects for any failures
- ✅ Tested on at least 2 browsers
- ✅ Tested login on mobile view
- ✅ Verified no critical security issues
- ✅ Screenshots of key results

---

## 🔗 Quick Links

- Test Data: `test-data/login-test-data.json` (open in VS Code, view raw JSON)
- Test Cases (Detailed): [03_MANUAL_TEST_CASES.md](03_MANUAL_TEST_CASES.md)
- Test Data Strategy: [02_TEST_DATA_STRATEGY.md](02_TEST_DATA_STRATEGY.md)
- Full Documentation: [00_README.md](00_README.md)

---

## 📞 Next Steps After Testing

1. **Compile Results:**
   - [ ] Review all test results
   - [ ] Count PASSED vs FAILED tests
   - [ ] Prioritize defects by severity

2. **Create Defects:**
   - [ ] High/Critical issues first
   - [ ] Medium issues second
   - [ ] Low issues for later sprint

3. **Prepare for Automation:**
   - [ ] Update test data with any corrections
   - [ ] Note any selectors used (button IDs, field names)
   - [ ] Document locator strategy

4. **Next Phase:**
   - [ ] Ready to automate? Start Phase 4
   - [ ] Need to retestfixes? Run specific test cases again

---

**Start Time:** [Fill in]
**End Time:** [Fill in]
**Duration:** [Fill in]
**Tests Passed:** [Fill in]
**Tests Failed:** [Fill in]
**Defects Found:** [Fill in]

Good luck! 🚀
