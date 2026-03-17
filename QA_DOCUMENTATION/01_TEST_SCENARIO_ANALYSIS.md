# User Story 3: Student Login to Access Learning Portal
## QA Test Scenario Analysis

---

## 1. USER STORY SUMMARY
**ID:** US-003  
**Title:** Student Login to Access Learning Portal  
**Priority:** P0 (Critical)  
**Sprint:** [Your Sprint]

### Requirement Summary:
- Students should authenticate with username and password
- System validates credentials against the database
- Upon successful login, student is redirected to the learning portal dashboard
- Invalid credentials display appropriate error messages
- Failed login attempts trigger rate limiting after 3 consecutive failures
- Session management and security measures are in place

---

## 2. TEST SCOPE & BOUNDARY ANALYSIS

### **In Scope:**
✅ Valid credential authentication  
✅ Invalid username/password scenarios  
✅ SQL injection prevention  
✅ Account lockout after failed attempts  
✅ Password special characters support  
✅ Browser compatibility (Chrome, Firefox, Safari, Edge)  
✅ Session timeout handling  
✅ "Remember Me" functionality (if applicable)  
✅ Forgot Password link functionality  

### **Out of Scope:**
❌ SSO/OAuth integration (unless part of requirements)  
❌ Multi-factor authentication (covered in separate US)  
❌ Password reset via email (separate US)  
❌ Third-party authentication providers  

---

## 3. QUALITY RISK ANALYSIS

| Risk | Impact | Probability | Mitigation Strategy |
|------|--------|-------------|-------------------|
| SQL Injection via username/password fields | Critical | High | Input validation testing, parameterized queries verification |
| Weak password encryption | Critical | High | Test password storage mechanisms, security audit |
| Session hijacking/CSRF | High | Medium | Test session tokens, CSRF protection headers |
| Account enumeration | Medium | High | Test username existence leakage in error messages |
| Brute force attacks | High | High | Test rate limiting, account lockout mechanisms |
| XSS in login form | Medium | Medium | Test input sanitization |

---

## 4. TEST SCENARIOS

### **Category 1: Positive Scenarios (Happy Path)**

#### Scenario 1.1: Successful Login with Valid Credentials
**Pre-condition:** Student account exists and is active  
**Steps:**
1. Navigate to login page
2. Enter valid username
3. Enter valid password
4. Click "Sign In" button
5. System validates credentials

**Expected Result:** 
- Login successful
- Redirected to dashboard
- Student name displayed in header
- Session established with token

**Business Value:** Core functionality - enables student access to platform

---

#### Scenario 1.2: Successful Login with Extended Characters in Password
**Pre-condition:** Student account with special characters in password  
**Password Example:** `Rubyreddy@20!#$%`

**Expected Result:** 
- Login successful
- All special characters properly handled

**Business Value:** Ensures password complexity support

---

#### Scenario 1.3: Successful Login - Remember Me Functionality
**Pre-condition:** "Remember Me" checkbox available on login page  

**Expected Result:**
- Upon next visit, login form pre-populates username
- Student can re-authenticate without re-entering username
- Security maintained (password not stored)

**Business Value:** Improves user experience while maintaining security

---

### **Category 2: Negative Scenarios (Error Cases)**

#### Scenario 2.1: Login with Incorrect Password
**Pre-condition:** Student account exists  
**Input:** Correct username + Incorrect password  

**Expected Result:**
- Login fails
- Error message: "Your username or password is incorrect"
- User remains on login page
- No indication which field is incorrect

**Business Value:** Security - prevents account enumeration

---

#### Scenario 2.2: Login with Non-existent Username
**Pre-condition:** Account doesn't exist in system  
**Input:** "InvalidUser123" + any password  

**Expected Result:**
- Login fails
- **Generic error message** (not "Username doesn't exist")
- Prevents username enumeration attack

**Business Value:** Security - prevents user enumeration

---

#### Scenario 2.3: Empty Username Field
**Pre-condition:** Login page loaded  
**Input:** Empty username field + valid password  

**Expected Result:**
- Validation error: "Username is required"
- Sign In button disabled or shows error state

**Business Value:** Data quality assurance

---

#### Scenario 2.4: Empty Password Field
**Pre-condition:** Login page loaded  
**Input:** Valid username + Empty password  

**Expected Result:**
- Validation error: "Password is required"
- Sign In button disabled

**Business Value:** Data quality assurance

---

### **Category 3: Security Scenarios**

#### Scenario 3.1: SQL Injection Prevention
**Input:** Username: `' OR '1'='1`  
**Input:** Password: `' OR '1'='1`  

**Expected Result:**
- Login fails with generic error
- No database error displayed
- Input properly parameterized

**Business Value:** OWASP Top 10 - Critical security test

---

#### Scenario 3.2: Cross-Site Scripting (XSS) Prevention
**Input:** Username: `<script>alert('XSS')</script>`  

**Expected Result:**
- Input sanitized and escaped
- No JavaScript execution
- Script text treated as literal string

**Business Value:** OWASP Top 10 - Critical security test

---

#### Scenario 3.3: Account Lockout After Failed Attempts
**Pre-condition:** Student account active  
**Steps:**
1. Attempt login with wrong password 3 times
2. Attempt login with correct password on 4th try

**Expected Result:**
- After 3 failures: "Account locked. Try again in 30 minutes"
- 4th attempt fails even with correct password
- Account unlocks after timeout period

**Business Value:** Brute force protection

---

#### Scenario 3.4: Case Sensitivity Testing
**Pre-condition:** Username: "Nityesh26" (mixed case)  
**Attempt 1:** "nityesh26" (lowercase)  
**Attempt 2:** "NITYESH26" (uppercase)  

**Expected Result:**
- Clarify business rule: Is username case-sensitive or case-insensitive?
- Document expected behavior

**Business Value:** User experience consistency

---

### **Category 4: Session Management**

#### Scenario 4.1: Session Timeout
**Pre-condition:** Student logged in  
**Steps:**
1. Login successfully
2. Don't interact with system for 30 minutes
3. Attempt to access dashboard

**Expected Result:**
- Session expires
- Redirected to login page
- Message: "Your session has expired. Please login again"
- No sensitive data exposed

**Business Value:** Security - prevents unauthorized access

---

#### Scenario 4.2: Concurrent Login Attempts
**Pre-condition:** Same student account  
**Steps:**
1. Open login page in Browser Tab 1
2. Open login page in Browser Tab 2
3. Login in Tab 1
4. Login in Tab 2 with same credentials

**Expected Result:**
- Both sessions establish
- OR Tab 1 session terminates
- Clarify business rule

**Business Value:** Defines concurrent session policy

---

### **Category 5: Cross-Browser & Responsive Design**

#### Scenario 5.1: Login on Mobile Device (Responsive)
**Device:** iPhone 12 (375x812)  

**Expected Result:**
- Form fields responsive and usable
- Virtual keyboard doesn't hide Sign In button
- All error messages visible
- No horizontal scrolling required

**Business Value:** Mobile accessibility

---

#### Scenario 5.2: Login on Tablet
**Device:** iPad (768x1024)  

**Expected Result:**
- Optimal layout for tablet screen
- All elements properly aligned

**Business Value:** Tablet compatibility

---

### **Category 6: Performance & Load Testing**

#### Scenario 6.1: Login Page Load Time
**Pre-condition:** Fresh network session  

**Expected Result:**
- Page loads in < 2 seconds (P75 latency)
- All resources loaded
- No 404 errors in network tab

**Business Value:** User experience

---

#### Scenario 6.2: Concurrent Login Requests (Load Test)
**Load:** 100 simultaneous login requests  

**Expected Result:**
- System handles load gracefully
- Response time < 5 seconds
- No dropped requests
- Database connections managed properly

**Business Value:** Scalability assurance

---

## 5. TEST MATRIX SUMMARY

| Category | Count | Priority | Automation Required |
|----------|-------|----------|-------------------|
| Positive Scenarios | 3 | P0 | Yes |
| Negative Scenarios | 4 | P0 | Yes |
| Security Scenarios | 4 | P0 | Yes (Manual review required) |
| Session Management | 2 | P1 | Yes |
| Cross-Browser | 2 | P1 | Yes (multiple browsers) |
| Performance | 2 | P2 | Yes (performance tools) |
| **TOTAL** | **17** | | |

---

## 6. ENTRY & EXIT CRITERIA

### Entry Criteria:
✓ Requirements document finalized and approved  
✓ Test environment configured and accessible  
✓ Test data prepared and loaded  
✓ Automation framework ready (Playwright/Cucumber)  
✓ Page Object Model defined  

### Exit Criteria:
✓ All P0 test cases executed and passed  
✓ 100% code coverage for login module  
✓ Zero critical/high severity defects  
✓ Security review passed  
✓ Performance benchmarks met  
✓ Cross-browser testing completed  
✓ Test results documented in Azure DevOps  
✓ RTM (Requirements Traceability Matrix) verified  

---

## 7. TESTING APPROACH

### Test Type Distribution:
- **Functional Testing:** 60%
- **Security Testing:** 25%
- **Performance Testing:** 10%
- **Usability Testing:** 5%

### Testing Levels:
1. **Unit Testing:** Login validators, password encryption
2. **Integration Testing:** API → Database credentials verification
3. **UI Testing:** Playwright automated tests
4. **System Testing:** End-to-end login flow
5. **UAT:** Business stakeholder sign-off

---

## 8. DEFECT SEVERITY CLASSIFICATION

| Severity | Criteria | Example |
|----------|----------|---------|
| Critical | Feature completely non-functional | Login button doesn't work |
| High | Feature partially non-functional | Error message not displayed |
| Medium | Feature works but with issues | UI misalignment on mobile |
| Low | Minor cosmetic issues | Font color doesn't match design |

