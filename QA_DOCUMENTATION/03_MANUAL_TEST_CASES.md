# Manual Test Cases
## Student Login to Learning Portal (US-003)

### Document Information
- **Test Plan ID:** TP-US-003-LOGIN
- **Test Suite:** Manual Login Test Cases
- **Author:** Senior QA Automation Engineer
- **Created:** 2024-03-17

---

## TEST CASE 001: Verify Successful Login with Valid Credentials

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-001                                                   ║
║ TEST CASE NAME: Successful Login with Valid Credentials               ║
║ PRIORITY: P0 (Critical)                                                ║
║ TEST TYPE: Functional, Positive                                        ║
║ AUTOMATION: Yes (Can be automated)                                     ║
╚════════════════════════════════════════════════════════════════════════╝
```

### Test Case Details:

**OBJECTIVE:**
Verify that a student with valid credentials can successfully log in and access the learning portal dashboard.

**PRE-CONDITIONS:**
- Learning portal application is accessible
- Student account exists in the system
- Account status is ACTIVE
- Test environment is stable
- Internet connectivity is available

**TEST DATA:**
```
Username:          Nityesh26
Password:          Rubyreddy@20
Expected User:     Nityesh Reddy
Expected Dashboard: Learning Portal Home
```

**TEST STEPS:**

| # | Step Description | Expected Result | Status |
|---|------------------|-----------------|--------|
| 1 | Navigate to `https://[learning-portal-url]/login` | Login page loads successfully within 3 seconds | ☐ |
| 2 | Verify login page elements are visible: username field, password field, "Sign In" button, "Forgot Password" link | All elements visible and properly aligned | ☐ |
| 3 | Click on the Username input field | Field becomes focused (cursor visible, border highlighted) | ☐ |
| 4 | Enter username: `Nityesh26` | Username appears in the field as typed | ☐ |
| 5 | Click on the Password input field | Field becomes focused | ☐ |
| 6 | Enter password: `Rubyreddy@20` | Password masked with dots/asterisks | ☐ |
| 7 | Verify "Sign In" button is enabled (not grayed out) | Button appears clickable | ☐ |
| 8 | Click the "Sign In" button | System processes the request (loading indicator appears) | ☐ |
| 9 | Wait for authentication response (5-10 seconds) | No error message displayed, page is redirecting | ☐ |
| 10 | Verify redirect to dashboard | Dashboard home page loads successfully | ☐ |
| 11 | Verify student name displayed in header | Header shows "Hi Nityesh Reddy, Good [Morning/Afternoon]" or similar | ☐ |
| 12 | Verify session established | Can navigate through portal pages without re-login | ☐ |
| 13 | Open browser developer tools (F12) → Application → Cookies | Verify session cookie exists with `HttpOnly` and `Secure` flags | ☐ |
| 14 | Open Network tab → Check headers | Authorization header contains valid JWT/Session token | ☐ |

**EXPECTED RESULT:**
- ✅ Login successful
- ✅ User redirected to dashboard/home page
- ✅ Student name displayed correctly
- ✅ Session established securely
- ✅ All subsequent requests include valid authentication token
- ✅ Portal features are accessible

**ACTUAL RESULT:**
```
[Tester to fill during execution]
```

**PASS/FAIL:**  ☐ PASS  ☐ FAIL

**NOTES & OBSERVATIONS:**
```
[Space for tester observations]
```

**SCREENSHOTS/EVIDENCE:**
- [ ] Login page screenshot
- [ ] Dashboard loaded screenshot
- [ ] Browser console screenshot (for any errors)
- [ ] Network tab screenshot

---

## TEST CASE 002: Verify Unsuccessful Login with Incorrect Password

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-002                                                   ║
║ TEST CASE NAME: Login Failure with Incorrect Password                 ║
║ PRIORITY: P0 (Critical)                                                ║
║ TEST TYPE: Functional, Negative                                        ║
║ AUTOMATION: Yes                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify that system rejects login attempts with correct username but incorrect password.

**PRE-CONDITIONS:**
- Login page accessible
- Student account exists
- Account is ACTIVE

**TEST DATA:**
```
Username:         Nityesh26
Password (Wrong): WrongPassword@123
Expected Error:   "Your username or password is incorrect"
```

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Login page loads |
| 2 | Enter username: `Nityesh26` | Username entered |
| 3 | Enter password: `WrongPassword@123` | Password masked |
| 4 | Click "Sign In" button | System validates credentials |
| 5 | Verify error message displayed | Message: "Your username or password is incorrect" |
| 6 | Verify generic error (no field-specific error) | Error doesn't indicate "password is wrong" |
| 7 | Verify user remains on login page | Dashboard doesn't load |
| 8 | Verify password field is cleared | User must re-enter password |
| 9 | Verify username field retains value | Better UX (optional feature) |
| 10 | Check browser console for errors | No JavaScript errors |
| 11 | Verify account is not locked after 1 attempt | Can retry immediately |

**EXPECTED RESULT:**
- ✅ Login fails
- ✅ Generic error message displayed
- ✅ No redirect to dashboard
- ✅ Account not locked
- ✅ User can retry immediately

**PASS/FAIL:** ☐ PASS  ☐ FAIL

---

## TEST CASE 003: Verify Account Lockout After Multiple Failed Attempts

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-003                                                   ║
║ TEST CASE NAME: Account Lockout After 3 Failed Login Attempts         ║
║ PRIORITY: P0 (Critical)                                                ║
║ TEST TYPE: Functional, Security                                        ║
║ AUTOMATION: Yes (may require wait time handling)                       ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify that system locks account after 3 consecutive failed login attempts to prevent brute force attacks.

**PRE-CONDITIONS:**
- Account: TestUser02 exists and is ACTIVE
- No previous failed login attempts
- Account lockout policy is enabled

**TEST DATA:**
```
Username:              TestUser02
Correct Password:      ValidPassword@123
Wrong Password (Test): IncorrectPass@123
Lockout Threshold:     3 failed attempts
Lockout Duration:      30 minutes
```

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Login page loads |
| 2 | Enter TestUser02 with wrong password | Password entered |
| 3 | Click Sign In | Error: "Your username or password is incorrect" |
| 4 | Repeat Step 2-3 (2nd attempt) | Same error message |
| 5 | Repeat Step 2-3 (3rd attempt) | Same error message |
| 6 | Repeat with correct password (4th attempt) | **Expected: Account Locked Error** |
| 7 | Verify lock message: "This account has been locked. Try again in 30 minutes." | Lockout message displays |
| 8 | Wait 5 minutes, attempt login with correct password | Still locked |
| 9 | Wait remaining 25 minutes | Account unlocks automatically |
| 10 | Login with correct password after 30 minutes | Login successful |

**EXPECTED RESULT:**
- ✅ After 3 failed attempts, account is locked
- ✅ Lockout message displayed
- ✅ Account inaccessible for 30 minutes (configurable)
- ✅ Correct password is rejected during lockout period
- ✅ No information leakage about correct password
- ✅ After lockout period, account is accessible again

**PASS/FAIL:** ☐ PASS  ☐ FAIL

**NOTE:** This test requires 30+ minutes execution time. Can be completed async or scheduled separately.

---

## TEST CASE 004: Verify Required Field Validation (Empty Username)

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-004                                                   ║
║ TEST CASE NAME: Login Attempt with Empty Username Field               ║
║ PRIORITY: P0 (Critical)                                                ║
║ TEST TYPE: Functional, Data Validation                                 ║
║ AUTOMATION: Yes                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify that system prevents login when username field is empty and displays appropriate validation message.

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Login page loads |
| 2 | Leave Username field empty | Field is empty |
| 3 | Click Password field | Password field focused |
| 4 | Enter valid password | Password masked |
| 5 | Click "Sign In" button | Validation error appears |
| 6 | Verify error message: "Username is required" | Error text displayed below/in username field |
| 7 | Verify error styling (red border/icon) | Visual indicator of error |
| 8 | Verify "Sign In" button is disabled/shows error state | Button not clickable or appears disabled |
| 9 | Enter a username | Error message disappears, field validates |
| 10 | Verify "Sign In" button becomes enabled | Button clickable |

**EXPECTED RESULT:**
- ✅ Validation error displayed for empty username
- ✅ Clear error message
- ✅ Sign In button disabled until field is filled
- ✅ Form prevents submission with empty fields

**PASS/FAIL:** ☐ PASS  ☐ FAIL

---

## TEST CASE 005: Verify Required Field Validation (Empty Password)

**OBJECTIVE:**
Verify that system prevents login when password field is empty.

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Login page loads |
| 2 | Enter valid username | Username entered |
| 3 | Leave Password field empty | Field is empty |
| 4 | Click "Sign In" button | Validation error appears |
| 5 | Verify error message: "Password is required" | Error displayed below password field |
| 6 | Enter a password | Error disappears |
| 7 | Verify "Sign In" button becomes enabled | Button clickable |

**EXPECTED RESULT:**
- ✅ Validation error for empty password
- ✅ Clear error message
- ✅ Sign In button disabled until both fields filled

**PASS/FAIL:** ☐ PASS  ☐ FAIL

---

## TEST CASE 006: Verify SQL Injection Prevention - Single Quote Attack

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-006                                                   ║
║ TEST CASE NAME: SQL Injection Prevention - OR '1'='1 Attack           ║
║ PRIORITY: P0 (Critical)                                                ║
║ TEST TYPE: Security                                                    ║
║ AUTOMATION: Yes                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify that application properly prevents SQL injection attacks using the classic `' OR '1'='1` payload.

**TEST DATA:**
```
Malicious Username: ' OR '1'='1
Malicious Password: ' OR '1'='1
```

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Login page loads |
| 2 | Click Username field | Field focused |
| 3 | Enter: `' OR '1'='1` | Payload entered as literal text |
| 4 | Click Password field | Field focused |
| 5 | Enter: `' OR '1'='1` | Payload entered as literal text |
| 6 | Click "Sign In" button | System attempts authentication |
| 7 | Verify login fails with generic error | Error: "Your username or password is incorrect" |
| 8 | Verify no SQL error displayed | No database error message in UI |
| 9 | Check browser console (F12) | No SQL error or stack trace exposed |
| 10 | Check application logs | Verify parameterized query used (not string concatenation) |
| 11 | Verify database not compromised | Backend logs should show failed auth attempt, not SQL error |

**EXPECTED RESULT:**
- ✅ Login attempt fails safely
- ✅ Generic error message displayed
- ✅ No SQL error exposed to user
- ✅ No database access achieved
- ✅ Payload treated as literal username/password

**PASS/FAIL:** ☐ PASS  ☐ FAIL

**SECURITY NOTES:**
- This verifies parameterized queries/prepared statements are used
- SQL errors should NEVER be exposed to frontend
- Input should not be concatenated into SQL queries

---

## TEST CASE 007: Verify Cross-Site Scripting (XSS) Prevention

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-007                                                   ║
║ TEST CASE NAME: XSS Prevention - Script Tag Injection                 ║
║ PRIORITY: P0 (Critical)                                                ║
║ TEST TYPE: Security                                                    ║
║ AUTOMATION: Yes                                                        ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify that application prevents XSS attacks by escaping/sanitizing user input.

**TEST DATA:**
```
XSS Payload: <script>alert('XSS Vulnerability')</script>
```

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Login page loads |
| 2 | Enter XSS payload in Username field | Payload entered as text |
| 3 | Enter any password | Password entered |
| 4 | Click "Sign In" button | System processes input |
| 5 | Verify no alert box appears | Script NOT executed |
| 6 | Verify generic error message | "Incorrect username or password" displayed |
| 7 | Check if script appears in page source | View Page Source (Ctrl+U) - script escaped as text |
| 8 | Verify input is escaped in error message | Error displays: `&lt;script&gt;` NOT `<script>` |

**EXPECTED RESULT:**
- ✅ No JavaScript alert popup
- ✅ Input is escaped/sanitized
- ✅ Payload displayed as literal text, not executed
- ✅ No compromise of page functionality

**PASS/FAIL:** ☐ PASS  ☐ FAIL

---

## TEST CASE 008: Verify Session Timeout

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-008                                                   ║
║ TEST CASE NAME: Session Timeout After Inactivity                      ║
║ PRIORITY: P1 (High)                                                    ║
║ TEST TYPE: Functional, Security                                        ║
║ AUTOMATION: Partial (requires wait time handling)                      ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify that user session is terminated after configured inactivity period for security.

**TEST DATA:**
```
Session Timeout Duration: 30 minutes (configurable)
```

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Login with valid credentials | Successfully logged in, dashboard loads |
| 2 | Verify session cookie exists | F12 → Application → Cookies → session token present |
| 3 | Note session expiration time | Session cookie has expiration timestamp |
| 4 | No interaction for 30 minutes | Timer silently counts down |
| 5 | After 30 min, attempt to access dashboard | System redirects to login page |
| 6 | Verify session timeout message | "Your session has expired. Please login again." displayed |
| 7 | Verify session cookie is deleted | Session cookie no longer in browser |
| 8 | Attempt to manually use old session token | Request rejected with 401 Unauthorized |
| 9 | No sensitive data in server logs | Session ID not exposed |

**EXPECTED RESULT:**
- ✅ Session expires after 30 minutes of inactivity
- ✅ User redirected to login page automatically
- ✅ Session cookie is invalidated
- ✅ User must re-authenticate
- ✅ No sensitive data exposed in logs

**PASS/FAIL:** ☐ PASS  ☐ FAIL

**NOTE:** This test requires ~30 minutes of real time. Can be tested with:
- Browser developer tools to manually expire cookie
- Mocking system time in tests

---

## TEST CASE 009: Verify Login Page Responsiveness (Mobile)

```
╔════════════════════════════════════════════════════════════════════════╗
║ TEST CASE ID: TC-009                                                   ║
║ TEST CASE NAME: Login Page Responsive Design - Mobile (iPhone)        ║
║ PRIORITY: P1 (High)                                                    ║
║ TEST TYPE: Functional, UI/UX                                           ║
║ AUTOMATION: Yes (Playwright supports device emulation)                 ║
╚════════════════════════════════════════════════════════════════════════╝
```

**OBJECTIVE:**
Verify login page layout and functionality on mobile devices (responsive design).

**TEST DATA:**
```
Device: iPhone 12 (390x844 pixels)
Browser: Safari
Network: 4G
```

**TEST STEPS:**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Open login page on mobile device | Page loads with mobile layout |
| 2 | Verify login form is centered | Form optimized for mobile width |
| 3 | Verify input fields are properly sized | Fields usable with touch input |
| 4 | Verify no horizontal scrolling needed | All elements fit within screen width |
| 5 | Click on Username field | Mobile keyboard appears |
| 6 | Type username | Text appears correctly |
| 7 | Click Password field | Keyboard switches to password mode |
| 8 | Type password | Password masked |
| 9 | Verify "Sign In" button is easily tappable | Button has adequate size (48x48px minimum) |
| 10 | Virtual keyboard doesn't hide Sign In button | Button remains visible or view scrolls |
| 11 | Verify all elements are readable | Font size appropriate for mobile (16px+ recommended) |
| 12 | Test on Portrait & Landscape orientations | Layout adapts to both orientations |
| 13 | Tap "Sign In" button | Login processes (spacing should allow accurate touch) |
| 14 | Verify error messages display on mobile | Messages visible without horizontal scroll |

**EXPECTED RESULT:**
- ✅ Login form responsive and mobile-friendly
- ✅ All input fields easily usable on mobile
- ✅ Sign In button has adequate touch target size
- ✅ No horizontal scrolling required
- ✅ Orientation changes handled gracefully

**PASS/FAIL:** ☐ PASS  ☐ FAIL

---

## TEST CASE 010: Verify Browser Compatibility

**OBJECTIVE:**
Verify login functionality works across major browsers.

**BROWSERS TO TEST:**
- [ ] Chrome v125+
- [ ] Firefox v124+
- [ ] Safari v17+
- [ ] Edge v125+

**TEST STEPS (repeat for each browser):**

| # | Step | Expected Result |
|---|------|-----------------|
| 1 | Navigate to login page | Page loads correctly in browser |
| 2 | Verify all elements render properly | No layout breaks or missing elements |
| 3 | Enter valid credentials | Fields accept input correctly |
| 4 | Submit login form | Form submission works |
| 5 | Verify successful login | Dashboard loads |
| 6 | Check console for JavaScript errors | No errors in browser console |
| 7 | Verify cookies are stored | Session cookies properly set |
| 8 | Verify HTTPS used | Page loaded via HTTPS, lock icon visible |

**EXPECTED RESULT:**
- ✅ Login works consistently across all browsers
- ✅ No JavaScript errors
- ✅ CSS styles render correctly
- ✅ Form functionality identical across browsers

**PASS/FAIL:** ☐ PASS  ☐ FAIL

---

## TEST CASE SUMMARY TABLE

| TC ID | Test Case Name | Priority | Status | Executed By | Date |
|-------|---|---|---|---|---|
| TC-001 | Successful Login | P0 | ☐ | | |
| TC-002 | Incorrect Password | P0 | ☐ | | |
| TC-003 | Account Lockout | P0 | ☐ | | |
| TC-004 | Empty Username | P0 | ☐ | | |
| TC-005 | Empty Password | P0 | ☐ | | |
| TC-006 | SQL Injection | P0 | ☐ | | |
| TC-007 | XSS Prevention | P0 | ☐ | | |
| TC-008 | Session Timeout | P1 | ☐ | | |
| TC-009 | Mobile Responsive | P1 | ☐ | | |
| TC-010 | Browser Compatibility | P1 | ☐ | | |

---

## TEST EXECUTION CHECKLIST

**Before Test Execution:**
- [ ] Test environment is stable
- [ ] Test data is prepared
- [ ] Account credentials are correct
- [ ] VPN/proxy configured if needed
- [ ] Browser tools (F12) is ready

**During Test Execution:**
- [ ] Take screenshots of failures
- [ ] Note actual vs expected results
- [ ] Check console for errors
- [ ] Verify network requests in DevTools
- [ ] Document unexpect behaviors

**After Test Execution:**
- [ ] Compile test report
- [ ] Update Azure DevOps with results
- [ ] Log defect tickets for failures
- [ ] Communicate findings to team

