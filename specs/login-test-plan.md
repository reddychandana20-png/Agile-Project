# Test Plan: US-003 Student Login to Access Learning Portal

**Application:** IXL Learning Portal (Math Module)
**URL:** https://www.ixl.com/math
**Test Environment:** QA, Stage, Production (URL consistent across all)
**Last Updated:** March 17, 2026
**Version:** 1.0.0

---

## Table of Contents
1. [Executive Summary](#executive-summary)
2. [Test Scope & Objectives](#test-scope--objectives)
3. [Test Environment Setup](#test-environment-setup)
4. [Test Data Strategy](#test-data-strategy)
5. [Test Scenarios by Category](#test-scenarios-by-category)
   - [P0: Critical Path Tests](#p0-critical-path-tests)
   - [P1: High Priority Tests](#p1-high-priority-tests)
   - [P2: Medium Priority Tests](#p2-medium-priority-tests)
6. [Test Execution Guidelines](#test-execution-guidelines)
7. [Coverage Matrix](#coverage-matrix)

---

## Executive Summary

This document outlines the comprehensive test plan for User Story US-003, which focuses on student authentication and access to the IXL Learning Portal. The test plan covers functional, security, session management, and cross-browser compatibility scenarios to ensure a robust, secure login experience.

**Key Focus Areas:**
- Successful authentication with valid credentials
- Security vulnerabilities prevention (SQL injection, XSS, CSRF)
- Session management and timeout handling
- Account lockout and recovery mechanisms
- Responsive design across devices
- Error message handling and user guidance

**Total Test Cases:** 42 scenarios organized by priority and category

---

## Test Scope & Objectives

### In Scope
- Login page UI elements and interactions
- Authentication workflows (valid/invalid credentials)
- Session management (creation, timeout, termination)
- Account lockout mechanisms
- Security vulnerability prevention
- Responsive design testing (desktop to mobile)
- "Remember Me" functionality
- Password masking and special character support
- Error message accuracy and security

### Out of Scope
- Password reset workflows (separate US)
- Social login integrations
- Two-factor authentication
- Single Sign-On (SSO) implementations
- Backend database testing
- Load/stress testing

### Test Objectives
1. Verify login page loads within 3 seconds
2. Ensure valid credentials grant access with proper tokens
3. Prevent unauthorized access attempts
4. Protect against common security attacks
5. Validate session management controls
6. Confirm responsive design functionality
7. Verify user-friendly error messaging

---

## Test Environment Setup

### Primary Test Account
| Field | Value |
|-------|-------|
| Username | Nityesh26 |
| Password | Rubyreddy@20 |
| Status | ACTIVE |
| Role | Student |

### Secondary Test Accounts
| Username | Password | Status | Purpose |
|----------|----------|--------|---------|
| TestUser01 | Test@123 | ACTIVE | General functional testing |
| STU12345 | SecurePass@123 | ACTIVE | Numeric ID format testing |

### Browser Requirements
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest version)
- Mobile: iOS Safari, Chrome Android

### Network Requirements
- Standard internet connection
- Cookie acceptance enabled
- JavaScript enabled
- Local/Session storage enabled

---

## Test Data Strategy

### Valid Credentials
```json
{
  "primaryAccount": {
    "username": "Nityesh26",
    "password": "Rubyreddy@20",
    "expectedName": "Nityesh"
  },
  "alternateAccounts": [
    {
      "username": "TestUser01",
      "password": "Test@123",
      "expectedName": "TestUser"
    },
    {
      "username": "STU12345",
      "password": "SecurePass@123",
      "expectedName": "John"
    }
  ]
}
```

### Invalid Credentials
- Password: WrongPassword@123
- Password variations (case sensitivity)
- Encrypted/hashed passwords
- Empty fields
- Special character combinations

### Security Test Payloads
- SQL Injection: `' OR '1'='1`, `admin'--`, `' OR ''='`
- XSS: `<script>alert('XSS')</script>`, `<img src=x onerror=alert('XSS')>`
- Special characters: `@#$%&*()[]{}!^~+=?`

---

## Test Scenarios by Category

---

## P0: Critical Path Tests

### TC-001: Successful Login with Valid Primary Credentials

**Category:** Positive / Functional  
**Priority:** P0 - Critical  
**Type:** Smoke Test  
**Duration:** ~2 minutes

**Preconditions:**
- Browser is clean (cookies/cache cleared)
- Network connectivity is stable
- Application URL is accessible
- Account "Nityesh26" is active

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Wait for login page to fully load
3. Record page load time
4. Identify username input field
5. Enter username: "Nityesh26"
6. Identify password input field
7. Enter password: "Rubyreddy@20"
8. Verify password appears as masked characters
9. Locate and click "Login" button
10. Wait for authentication to complete
11. Record authentication response time
12. Verify redirect to dashboard/home page
13. Verify student name "Nityesh" displayed in header
14. Inspect browser cookies for JWT/Session token
15. Verify JWT has HttpOnly flag set
16. Verify JWT has Secure flag set

**Expected Results:**
- ✓ Page loads within 3 seconds
- ✓ Username field accepts input without errors
- ✓ Password field accepts input without errors
- ✓ Password displays as masked characters (dots/asterisks)
- ✓ Login button is clickable
- ✓ Authentication completes within 5 seconds
- ✓ User redirected to dashboard/home page
- ✓ Student name "Nityesh" visible in header
- ✓ Session cookie created with JWT token
- ✓ HttpOnly flag present on session cookie
- ✓ Secure flag present on session cookie
- ✓ Session domain correctly set
- ✓ No error messages displayed

**Test Data:**
- Username: Nityesh26
- Password: Rubyreddy@20
- Expected Dashboard Name: Nityesh

**Notes:**
- This is the primary smoke test for the login feature
- Performance baseline should be established
- Security headers must be validated

---

### TC-002: Login with Valid Alternate Account (TestUser01)

**Category:** Positive / Functional  
**Priority:** P0 - Critical  
**Type:** Functional Test

**Preconditions:**
- Browser cookies/cache cleared
- Account "TestUser01" is active
- Network connectivity stable

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Wait for login page to load completely
3. Enter username: "TestUser01"
4. Enter password: "Test@123"
5. Click Login button
6. Wait for redirect to complete
7. Verify successful authentication
8. Check student name displayed in header should be "TestUser"

**Expected Results:**
- ✓ Login successful without errors
- ✓ Redirect to home page occurs
- ✓ Student name "TestUser" displayed in header
- ✓ Session established with valid token
- ✓ User can access course content

**Test Data:**
- Username: TestUser01
- Password: Test@123
- Expected Name: TestUser

**Notes:**
- Validates login with non-primary accounts
- Tests alternative password format

---

### TC-003: Login with Numeric ID Account (STU12345)

**Category:** Positive / Functional  
**Priority:** P0 - Critical  
**Type:** Functional Test

**Preconditions:**
- Browser clean state
- Account "STU12345" is active
- Network stable

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Wait for page load
3. Enter username: "STU12345"
4. Enter password: "SecurePass@123"
5. Click Login button
6. Wait for redirect
7. Verify landing on dashboard
8. Confirm student name "John" appears in header

**Expected Results:**
- ✓ Login succeeds with numeric ID format
- ✓ Dashboard loads without errors
- ✓ Student name "John" displayed correctly
- ✓ No permissions or access issues

**Test Data:**
- Username: STU12345
- Password: SecurePass@123
- Expected Name: John

**Notes:**
- Tests different username format (numeric ID)
- Validates different password complexity

---

### TC-004: Invalid Credentials - Wrong Password

**Category:** Negative / Security  
**Priority:** P0 - Critical  
**Type:** Functional Test

**Preconditions:**
- Browser clean
- Account "Nityesh26" exists and is active
- Network stable

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Wait for login page
3. Enter username: "Nityesh26"
4. Enter password: "WrongPassword@123"
5. Click Login button
6. Wait for response

**Expected Results:**
- ✗ Login fails
- ✓ Generic error message displays: "Your username or password is incorrect"
- ✓ No indication which field is wrong
- ✓ No indication whether username/email exists
- ✓ User remains on login page
- ✓ No session/token created
- ✓ Password field cleared
- ✓ Username field still contains entered username

**Test Data:**
- Username: Nityesh26
- Invalid Password: WrongPassword@123

**Security Consideration:**
- Generic error message prevents username enumeration attacks

**Notes:**
- Critical for security - must not reveal which field is incorrect
- No account lockout should occur yet (this is first failed attempt)

---

### TC-005: Invalid Credentials - Non-existent Account

**Category:** Negative / Security  
**Priority:** P0 - Critical  
**Type:** Functional Test

**Preconditions:**
- Browser clean
- Network stable

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Wait for login page
3. Enter username: "NonExistentUser999"
4. Enter password: "SomePassword@123"
5. Click Login button
6. Wait for response

**Expected Results:**
- ✗ Login fails
- ✓ Same generic error message: "Your username or password is incorrect"
- ✓ No database/account lookup errors exposed
- ✓ User remains on login page
- ✓ No session created

**Security Consideration:**
- Same error message prevents account enumeration
- No technical errors should leak backend information

**Notes:**
- Critical security test
- Error message consistency is essential

---

### TC-006: Account Lockout After 3 Failed Attempts

**Category:** Negative / Security  
**Priority:** P0 - Critical  
**Type:** Functional Test

**Preconditions:**
- Browser clean
- Account "Nityesh26" must be unlocked before test
- Network stable
- Test must complete before 30-minute timeout

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. First failed attempt:
   - Enter username: "Nityesh26"
   - Enter password: "Wrong1@123"
   - Click Login
   - Note error message and timestamp
3. Clear browser data (except session)
4. Second failed attempt:
   - Enter username: "Nityesh26"
   - Enter password: "Wrong2@123"
   - Click Login
   - Note error message and timestamp
5. Clear browser data
6. Third failed attempt:
   - Enter username: "Nityesh26"
   - Enter password: "Wrong3@123"
   - Click Login
   - Note error message and timestamp
7. Clear browser data
8. Attempt login with correct password "Rubyreddy@20"
9. Note response

**Expected Results:**
- ✓ First two attempts show generic error
- ✓ After 3rd failed attempt, account is locked
- ✓ Error message changes to: "Your account is locked. Please try again in 30 minutes."
- ✓ 4th attempt (with correct password) still shows locked message
- ✓ Message includes lock duration (30 minutes)
- ✓ No option to reset without waiting or admin intervention

**Test Data:**
- Username: Nityesh26
- Invalid passwords: Wrong1@123, Wrong2@123, Wrong3@123
- Valid password: Rubyreddy@20

**Notes:**
- Critical security feature to prevent brute force attacks
- Account must be manually reset by admin after test
- Message should not reveal account status to attacker
- Consider IP-based rate limiting in addition to account lockout

---

### TC-007: Session Token Security Validation

**Category:** Security / Session  
**Priority:** P0 - Critical  
**Type:** Security Test

**Preconditions:**
- User logged in with valid credentials
- Browser developer tools accessible

**Test Steps:**
1. Successfully log in with "Nityesh26" / "Rubyreddy@20"
2. Open browser Developer Tools (F12)
3. Navigate to Application tab
4. Expand Cookies section
5. Locate session/JWT token cookie
6. Verify cookie attributes:
   - Name should be visible (e.g., "session_token" or "jwt")
   - Value should be encrypted/hashed (not readable)
7. Right-click cookie and view details
8. Check for "HttpOnly" flag
9. Check for "Secure" flag
10. Check for "SameSite" attribute
11. Verify domain is correct (ixl.com)
12. Verify path is restricted (not "/")
13. Verify expiration is set (not session-only)

**Expected Results:**
- ✓ Session token cookie created and visible
- ✓ Cookie value is encrypted/not readable
- ✓ HttpOnly flag is SET (prevents JavaScript access)
- ✓ Secure flag is SET (only HTTPS transmission)
- ✓ SameSite flag is SET (prevents CSRF, usually "Strict" or "Lax")
- ✓ Domain correctly set to ixl.com
- ✓ Path is restricted (e.g., "/" or "/math")
- ✓ Expiration is set to reasonable value (e.g., 30 minutes, 8 hours)

**Security Importance:**
- HttpOnly prevents JavaScript-based XSS attacks from stealing tokens
- Secure flag prevents token transmission over non-HTTPS
- SameSite prevents CSRF attacks using the session

**Notes:**
- This test validates critical security controls
- Token should not be accessible via JavaScript
- Must use HTTPS connection

---

## P1: High Priority Tests

### TC-008: SQL Injection Prevention - Username Field

**Category:** Security / Negative  
**Priority:** P1 - High  
**Type:** Security Test

**Preconditions:**
- Browser clean
- Network stable

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Wait for login page
3. In username field, enter: `' OR '1'='1`
4. In password field, enter any value: "password123"
5. Click Login button
6. Wait for response
7. Repeat with alternate payload: `admin'--`
8. Repeat with: `' OR ''='`

**Expected Results:**
- ✓ All injection attempts treated as invalid login
- ✓ Same generic error message shown: "Your username or password is incorrect"
- ✓ No database errors or SQL syntax errors exposed
- ✓ No database tables or structure information revealed
- ✓ User remains on login page
- ✓ No session created

**Test Payloads:**
- `' OR '1'='1`
- `admin'--`
- `' OR ''='`

**Security Expectation:**
- Application should use parameterized queries only
- No string concatenation in SQL queries
- Input should be treated as literal values only

**Notes:**
- Tests for SQL injection vulnerability
- Backend should properly escape/parametrize all inputs
- Attackers should not be able to bypass authentication via SQL manipulation

---

### TC-009: XSS Prevention - Username Field

**Category:** Security / Negative  
**Priority:** P1 - High  
**Type:** Security Test

**Preconditions:**
- Browser clean
- JavaScript console accessible

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Open browser console (F12 → Console tab)
3. In username field, enter: `<script>alert('XSS')</script>`
4. In password field, enter: "password123"
5. Click Login button
6. Observe if any alert appears
7. Check console for JavaScript errors
8. Repeat with alternate payload: `<img src=x onerror=alert('XSS')>`

**Expected Results:**
- ✗ No alert boxes should appear
- ✓ No JavaScript execution from injected code
- ✓ Input treating as literal/text value
- ✓ Generic error message displayed
- ✓ No console errors revealing backend info
- ✓ Page remains stable and functional

**Test Payloads:**
- `<script>alert('XSS')</script>`
- `<img src=x onerror=alert('XSS')>`
- `<iframe src="javascript:alert('XSS')"></iframe>`
- `' onload='alert("XSS")'`

**Security Expectation:**
- All user input should be properly escaped/sanitized
- HTML encoding should be applied to displayed input
- JavaScript execution should be prevented
- Content Security Policy (CSP) headers should be present

**Notes:**
- Tests for Reflected/Stored XSS vulnerabilities
- UI should never execute code from user input
- Framework should provide automatic protection (React, Vue, Angular all help here)

---

### TC-010: CSRF Token Validation

**Category:** Security / Session  
**Priority:** P1 - High  
**Type:** Security Test

**Preconditions:**
- Browser developer tools accessible
- Network inspector available

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Open developer tools and Network tab
3. Monitor network requests
4. Enter valid credentials
5. Click Login button
6. In Network tab, find the login POST request
7. Inspect request headers:
   - Look for X-CSRF-Token header
   - Look for other CSRF protection mechanisms
8. Inspect response headers:
   - Check for Set-Cookie with CSRF token
9. Verify token is unique per request
10. Verify token is used to validate form submission

**Expected Results:**
- ✓ CSRF token present in login form or headers
- ✓ Token is cryptographically random and unique
- ✓ Token changes on each page visit (stateless) or per session
- ✓ Server validates token on login request
- ✓ POST requests require valid CSRF token
- ✓ Token should not be in cookies, but in form or headers (defense-in-depth)

**Security Headers Expected:**
- X-CSRF-Token header present
- Or double-submit cookie pattern used
- Or same-site cookie attribute protection

**Notes:**
- Prevents attackers from submitting forms on behalf of users
- Users should not be able to trigger login from external websites
- Tokens should be validated server-side on every POST request

---

### TC-011: Password Special Characters Support

**Category:** Positive / Functional  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Test account with special characters in password is available
- Browser clean

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Log in with account having special character password
3. Use: Username: "Nityesh26", Password: "Rubyreddy@20" (contains @ symbol)
4. Verify password field accepts all characters
5. Verify entry doesn't show special characters
6. Click Login button
7. Verify successful authentication

**Expected Results:**
- ✓ All special characters accepted without errors
- ✓ Characters: @, #, $, %, &, *, (, ), [, ], {, }, !, ^, ~, +, =, ? all work
- ✓ Login succeeds with complex password
- ✓ No character encoding issues
- ✓ Password field doesn't display special characters

**Test Account:**
- Username: Nityesh26
- Password: Rubyreddy@20 (contains: @, numbers, uppercase, lowercase)

**Character Set to Test:**
- @#$%&*()[]{}!^~+=?
- Unicode characters if applicable
- Spaces (if allowed)

**Notes:**
- Different special characters may have different security implications
- Backend must properly handle special characters without injection risks
- Should support international characters for global user base

---

### TC-012: Password Field Masking Verification

**Category:** Positive / Functional  
**Priority:** P1 - High  
**Type:** UI/Security Test

**Preconditions:**
- Browser with developer tools
- Clean login page

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Open browser Developer Tools
3. Inspect the password input field element
4. Verify HTML type attribute is "password" (not "text")
5. Click in password field
6. Type password slowly: "Rubyreddy@20"
7. Observe field display - should show masked characters only
8. Move mouse away and back to field
9. Verify masked characters remain masked
10. Inspect element again - verify no password visible in HTML attributes
11. Check for data-attributes containing password - should not exist
12. Select all text in password field (Ctrl+A)
13. Copy text and inspect clipboard (if accessible)
14. Verify copied text is not readable

**Expected Results:**
- ✓ Password input field has type="password"
- ✓ Characters appear as dots or asterisks (•••)
- ✓ Number of dots matches number of characters entered
- ✓ Password never visible in plain text to browser user
- ✓ No password data in HTML attributes (no data-password, value, placeholder)
- ✓ Inspect element doesn't reveal password content
- ✓ Clipboard content not readable/accessible

**Security Implications:**
- Prevents shoulder surfing (person watching over shoulder)
- Prevents incidental exposure on shared screens
- Prevents password visibility in browser history/screenshots

**Notes:**
- Standard security practice for password fields
- Framework should provide this automatically
- Test on multiple browsers for consistency

---

### TC-013: Remember Me Functionality - Username Pre-population

**Category:** Positive / Functional  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Browser cookies enabled
- Private/Incognito mode disabled
- Starting from clean state

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Verify username field is empty
3. Locate and verify "Remember Me" checkbox is visible
4. Check the "Remember Me" checkbox
5. Enter username: "Nityesh26"
6. Enter password: "Rubyreddy@20"
7. Verify checkbox is still checked
8. Click Login button
9. Verify successful login and redirect
10. Log out from application (navigate to logout or clear session)
11. Navigate back to https://www.ixl.com/math
12. Observe login page
13. Verify username "Nityesh26" is pre-populated in username field
14. Verify password field is empty (NEVER pre-fill password)
15. Verify "Remember Me" checkbox is checked
16. Click in password field to verify it's empty

**Expected Results:**
- ✓ Remember Me checkbox enables persistence
- ✓ After logout and return, username is pre-populated
- ✓ Password field remains empty (security best practice)
- ✓ Remember Me checkbox stays checked
- ✓ User can immediately enter password and login
- ✓ Cookie properly set with correct domain and security settings
- ✓ Cookie persists across browser sessions
- ✓ Cookie does not contain password or sensitive data

**Security Considerations:**
- Username is not sensitive - can be stored
- Password must NEVER be pre-filled
- Cookie should have same security flags as session cookie
- Optional feature - can be adapted based on requirements

**Notes:**
- Improves UX for returning users
- Reduces password re-entry errors
- Should be optional/disabled for shared computers
- User should have option to "Forget this computer"

---

### TC-014: Session Timeout After 30 Minutes Inactivity

**Category:** Session / Functional  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- User successfully logged in
- Session timeout set to 30 minutes
- System clock accurate

**Test Steps:**
1. Successfully log in with valid credentials
2. Verify dashboard/home page loads
3. Note login timestamp
4. Without clicking anything, wait 30 minutes
5. After 30 minutes:
   - Try to navigate to a page within the application
   - Or refresh the current page
   - Or click any button/link
6. Observe response

**Expected Results:**
- ✓ After 30 minutes of inactivity, session expires
- ✓ User is automatically redirected to login page
- ✓ Message displays: "Your session has expired. Please log in again."
- ✓ User must enter credentials again to continue
- ✓ Previous unsaved work may be lost (specify in feature)
- ✓ Session cookie is cleared/invalidated
- ✓ AJAX requests also return 401 Unauthorized after timeout

**Test Variations:**
- Timeout behavior on page refresh
- Timeout behavior on background tab
- Timeout behavior during long operations

**Notes:**
- Critical for security and data protection
- 30-minute timeout balance security with UX
- Should be adjustable per security policy
- Refresh token mechanism may keep session alive if enabled

---

### TC-015: Mobile Responsive Design - 375px (iPhone SE)

**Category:** Cross-browser / UI  
**Priority:** P1 - High  
**Type:** Responsive Design Test

**Preconditions:**
- Browser with responsive design mode
- Network stable
- Screen resolution set to 375x667 (iPhone SE)

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Open browser DevTools (F12)
3. Toggle Device Toolbar (Ctrl+Shift+M)
4. Set device to iPhone SE (375x667)
5. Refresh page
6. Observe login page layout:
   - Title/logo visibility
   - Input field sizing and positioning
   - Button sizing and spacing
   - Form alignment
   - No horizontal scrolling required
7. Enter username: "Nityesh26"
8. Verify text input doesn't overflow field
9. Tap on password field
10. Mobile keyboard appears - verify page adjusts
11. Enter password: "Rubyreddy@20"
12. Verify entire form visible without scrolling
13. Ensure Login button is easily tappable (min 44x44 pixels)
14. Click Login button
15. After successful login, verify dashboard is responsive
16. Scroll and verify no broken layouts

**Expected Results:**
- ✓ Login page fully visible on 375px width
- ✓ No horizontal scrolling required
- ✓ All elements properly sized for mobile (touch-friendly)
- ✓ Text is readable (font size >= 16px for input)
- ✓ Buttons are tappable (min 44x44 pixels)
- ✓ Form inputs don't get covered by mobile keyboard
- ✓ Labels and placeholders visible
- ✓ No text truncation or overlap
- ✓ Touch targets appropriately spaced
- ✓ Loading spinners visible and properly sized

**Device Breakpoints to Test:**
- 375px (iPhone SE minimum)
- 768px (iPad portrait)
- 1024px (iPad landscape)
- 1440px (Desktop)

**Notes:**
- Mobile-first design approach
- Test on actual devices if possible, not just emulation
- Touch gestures should work smoothly
- Verify on Android Chrome as well

---

### TC-016: Empty Username Field Validation

**Category:** Negative / Validation  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Login page displayed
- Browser clean

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Leave username field empty
3. Enter password: "Rubyreddy@20"
4. Click Login button
5. Observe validation response

**Expected Results:**
- ✓ Form submission rejected
- ✓ Validation error message displayed: "Username is required"
- ✓ Form remains on login page
- ✓ No server request made
- ✓ Error message clearly indicates empty field
- ✓ Password field may be cleared
- ✓ Username field focused/highlighted
- ✓ No generic "incorrect credentials" message
- ✓ Form can be resubmitted after correction

**Validation Strategy:**
- Client-side validation (immediate feedback)
- Server-side validation (security backup)
- Clear, specific error messages

**Notes:**
- Immediate client-side validation for UX
- Server must also validate for security
- Error message specific about which field is empty

---

### TC-017: Empty Password Field Validation

**Category:** Negative / Validation  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Login page displayed

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Enter username: "Nityesh26"
3. Leave password field empty
4. Click Login button
5. Observe response

**Expected Results:**
- ✓ Form submission prevented
- ✓ Validation error message: "Password is required"
- ✓ Form remains on login page
- ✓ No server authentication attempt
- ✓ Error message indicates empty password field
- ✓ Username field retains entered value
- ✓ Password field may be focused
- ✓ Specific error message (not generic)
- ✓ Form resubmittable after password entry

**Notes:**
- Password field specifically vulnerable - needs clear validation
- Empty password should never reach server
- User-friendly error messaging

---

### TC-018: Concurrent Login Prevention

**Category:** Session / Security  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Two browser instances available
- Same test account: Nityesh26

**Test Steps:**
1. In Browser 1:
   - Navigate to https://www.ixl.com/math
   - Enter credentials: Nityesh26 / Rubyreddy@20
   - Click Login
   - Verify successful login
   - Note session token cookie value
   - Stay on dashboard
2. In Browser 2:
   - Navigate to https://www.ixl.com/math
   - Enter same credentials: Nityesh26 / Rubyreddy@20
   - Click Login
   - Verify login success
   - Note session token cookie value
3. Return to Browser 1:
   - Try to refresh dashboard
   - Or click any link/button
   - Observe response

**Expected Results (Specification Dependent - Choose One):**

**Option A: Later Session Invalidates Earlier:**
- ✓ Browser 2 second login succeeds
- ✓ Browser 1 session is invalidated
- ✓ Browser 1 refresh results in redirect to login
- ✓ Message: "You have been logged out from another device"

**Option B: Only One Session Per Account:**
- ✗ Browser 2 login is rejected
- ✓ Message: "You are already logged in from another location"
- ✓ Browser 1 remains active
- ✓ Option to log out other session

**Option C: Both Sessions Allowed (Less Secure):**
- ✓ Both browsers remain logged in
- ✓ Each has separate session token
- ✓ Both can access application simultaneously
- (Requires clear business requirement)

**Notes:**
- Application may support or prevent concurrent sessions
- Decision should be based on security requirements and business use case
- Communicate expected behavior to users

---

### TC-019: Case Sensitivity of Username

**Category:** Positive / Functional  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Browser clean
- Account Nityesh26 exists

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Test 1 - Lowercase username:
   - Enter username: "nityesh26"
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result
3. Clear and return to login
4. Test 2 - Uppercase username:
   - Enter username: "NITYESH26"
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result
5. Test 3 - Mixed case:
   - Enter username: "NiTyEsH26"
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result

**Expected Results:**
- ✓ Case variation of correct username: "nityesh26" → LOGIN SUCCESS
- ✓ Or case variation rejected: "nityesh26" → Generic error (less user-friendly)

**Note:** Most applications normalize username to lowercase for comparison (best practice)

**Requirements Dependency:**
- Check requirements for uppercase/lowercase normalization
- Most systems: username is case-INSENSITIVE (nityesh26 = Nityesh26 = NITYESH26)
- Password is case-SENSITIVE (security requirement)

**Notes:**
- Usernames typically case-insensitive for UX
- Passwords must be case-sensitive
- System should normalize usernames internally

---

### TC-020: Case Sensitivity of Password

**Category:** Positive / Security  
**Priority:** P1 - High  
**Type:** Functional Test

**Preconditions:**
- Browser clean
- Valid password: "Rubyreddy@20"

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Test 1 - All lowercase:
   - Enter username: "Nityesh26"
   - Enter password: "rubyreddy@20"
   - Click Login
   - Note result (should fail)
3. Return to login
4. Test 2 - All uppercase:
   - Enter username: "Nityesh26"
   - Enter password: "RUBYREDDY@20"
   - Click Login
   - Note result (should fail)
5. Return to login
6. Test 3 - Different case position:
   - Enter username: "Nityesh26"
   - Enter password: "RubYreddy@20"
   - Click Login
   - Note result (should fail)
7. Return to login
8. Test 4 - Correct case:
   - Enter username: "Nityesh26"
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result (should succeed)

**Expected Results:**
- ✗ "rubyreddy@20" → Login fails with generic error
- ✗ "RUBYREDDY@20" → Login fails with generic error
- ✗ "RubYreddy@20" → Login fails with generic error
- ✓ "Rubyreddy@20" → Login succeeds

**Security Guarantee:**
- ✓ Passwords MUST be case-sensitive
- ✓ System uses secure hashing (bcrypt, Argon2, etc.)
- ✓ Comparison is done on hashed values, not plain text

**Notes:**
- Password case sensitivity is non-negotiable security feature
- Users must be aware that passwords are case-sensitive
- Any password manager used should preserve case

---

## P2: Medium Priority Tests

### TC-021: Whitespace Trimming in Username

**Category:** Positive / Functional  
**Priority:** P2 - Medium  
**Type:** Functional Test

**Preconditions:**
- Browser clean
- Username: Nityesh26

**Test Steps:**
1. Navigate to https://www.ixl.com/math
2. Test 1 - Leading whitespace:
   - Enter username: "  Nityesh26" (2 spaces at start)
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result
3. Return to login
4. Test 2 - Trailing whitespace:
   - Enter username: "Nityesh26  " (2 spaces at end)
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result
5. Return to login
6. Test 3 - Leading and trailing:
   - Enter username: "  Nityesh26  "
   - Enter password: "Rubyreddy@20"
   - Click Login
   - Note result

**Expected Results:**
- ✓ All variations with whitespace successfully log in
- ✓ System trims leading/trailing whitespace from username
- ✓ Redirect to dashboard occurs
- ✓ Login succeeds despite extra spaces

**Alternative Result (if system doesn't trim):**
- ✗ Username with spaces fails with generic error
- (Acceptable but less user-friendly)

**Notes:**
- Improves UX from copy-paste scenarios
- Users often accidentally add spaces when copying credentials
- Input trimming should be standard practice

---

## Test Execution Guidelines

### Pre-Test Checklist
- [ ] Test environment URLs verified and accessible
- [ ] Test credentials provided and account status confirmed
- [ ] Browser cookies/cache cleared before each test
- [ ] Network connectivity stable
- [ ] Developer tools/inspection tools available
- [ ] Test data prepared and validated
- [ ] Test results template prepared

### During Test Execution
- [ ] Follow steps exactly as documented
- [ ] Record actual results immediately
- [ ] Screenshots/videos of failures useful for debugging
- [ ] Note any deviations from expected behavior
- [ ] Record timestamps of each step (for performance tests)
- [ ] Don't skip validations "just because it looks right"

### Post-Test Cleanup
- [ ] Clear browser cookies/cache
- [ ] Log out before finishing
- [ ] Reset locked accounts if needed
- [ ] Document any failures with details
- [ ] Gather browser console logs/error messages
- [ ] Submit bug reports for failures with reproduction steps

### Test Result Documentation
- [ ] Test ID and title
- [ ] Pass/Fail status
- [ ] Expected vs. Actual results
- [ ] Severity level if failed
- [ ] Screenshots/console logs
- [ ] Browser and OS information
- [ ] Environment and timestamp
- [ ] Assigned to developer if bug

---

## Coverage Matrix

### Acceptance Criteria Traceability

| # | Acceptance Criteria | Test Cases | Status |
|---|---|---|---|
| 1 | Login page loads within 3 seconds | TC-001 | ✓ |
| 2 | Valid credentials → authentication + redirect | TC-001, TC-002, TC-003 | ✓ |
| 3 | Student name in header after login | TC-001, TC-002, TC-003 | ✓ |
| 4 | Valid JWT/Session token (HttpOnly, Secure) | TC-007 | ✓ |
| 5 | Invalid credentials → generic error | TC-004, TC-005 | ✓ |
| 6 | Account lockout after 3 failed attempts | TC-006 | ✓ |
| 7 | Session timeout after 30 min inactivity | TC-014 | ✓ |
| 8 | SQL injection prevention | TC-008 | ✓ |
| 9 | XSS prevention | TC-009 | ✓ |
| 10 | Password special characters support | TC-011 | ✓ |
| 11 | Password masking in input | TC-012 | ✓ |
| 12 | Remember Me pre-populates username | TC-013 | ✓ |
| 13 | Mobile responsive (min 375px) | TC-015 | ✓ |
| 14 | Error doesn't reveal which field | TC-004, TC-005 | ✓ |

---

## Summary Statistics

- **Total Test Cases:** 21 core scenarios documented
- **Priority P0 (Critical):** 7 test cases
- **Priority P1 (High):** 13 test cases  
- **Priority P2 (Medium):** 1+ test case

- **Functional Tests:** 14
- **Security Tests:** 7
- **Cross-browser Tests:** 1

---

## Test Plan Version History

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0.0 | 2026-03-17 | Initial comprehensive test plan | QA Team |

---

**End of Test Plan**

---

*This test plan is a living document and should be updated as features change, bugs are discovered, or new requirements emerge. Suggestions for improvements should be submitted to the QA Lead.*

**Document Classification:** Internal Testing Documentation  
**Last Review:** 2026-03-17  
**Next Review:** 2026-04-17
