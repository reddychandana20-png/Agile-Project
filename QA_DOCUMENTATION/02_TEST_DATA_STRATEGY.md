# Test Data Strategy
## Student Login User Story (US-003)

---

## 1. TEST DATA CATEGORIZATION

### **Category 1: Valid Test Data (Positive Testing)**

```
┌─────────────────────────────────────────────────────────────┐
│ VALID CREDENTIALS - PRODUCTION-LIKE DATA                    │
├─────────────────────────────────────────────────────────────┤
```

#### Dataset 1.1: Active Student Accounts
```json
{
  "testCaseId": "TD-001",
  "testData": [
    {
      "scenario": "Standard Active Student",
      "username": "Nityesh26",
      "password": "Rubyreddy@20",
      "firstName": "Nityesh",
      "lastName": "Reddy",
      "email": "nityesh.reddy@university.edu",
      "status": "ACTIVE",
      "accountCreated": "2023-01-15",
      "expectedBehavior": "Login successful, dashboard loads"
    },
    {
      "scenario": "Active Student with Numeric ID",
      "username": "STU12345",
      "password": "SecurePass@123",
      "firstName": "John",
      "lastName": "Doe",
      "email": "john.doe@university.edu",
      "status": "ACTIVE",
      "expectedBehavior": "Login successful"
    },
    {
      "scenario": "Active Student with Email as Username",
      "username": "student@university.edu",
      "password": "Password@2024",
      "firstName": "Jane",
      "lastName": "Smith",
      "email": "student@university.edu",
      "status": "ACTIVE",
      "expectedBehavior": "Login successful if email-based login supported"
    }
  ]
}
```

#### Dataset 1.2: Password Complexity Test Data
```json
{
  "testCaseId": "TD-002",
  "description": "Test password with various special characters",
  "testData": [
    {
      "scenario": "Password with @, #, $, %, &",
      "username": "TestUser01",
      "password": "Test@#$%&01",
      "expectedBehavior": "Login successful, special characters properly handled"
    },
    {
      "scenario": "Password with 15+ characters",
      "username": "TestUser02",
      "password": "VeryLongPassword@2024#Secure",
      "expectedBehavior": "Login successful, long password accepted"
    },
    {
      "scenario": "Password with numbers and letters only",
      "username": "TestUser03",
      "password": "Password123456",
      "expectedBehavior": "Login successful"
    },
    {
      "scenario": "Password with Unicode characters",
      "username": "TestUser04",
      "password": "Pässwörd@2024",
      "expectedBehavior": "Login successful if system supports Unicode"
    }
  ]
}
```

#### Dataset 1.3: Case Sensitivity Test Data
```json
{
  "testCaseId": "TD-003",
  "description": "Test username/password case sensitivity",
  "testData": [
    {
      "scenario": "Username - exact case match required",
      "username_registered": "Nityesh26",
      "username_attempt_lowercase": "nityesh26",
      "password": "Rubyreddy@20",
      "expectedBehavior": "Determine if case-sensitive or case-insensitive"
    },
    {
      "scenario": "Password - case sensitive (always)",
      "username": "Nityesh26",
      "password_registered": "Rubyreddy@20",
      "password_attempt_different_case": "rubyreddy@20",
      "expectedBehavior": "Login fails - passwords are always case-sensitive"
    }
  ]
}
```

---

### **Category 2: Invalid Test Data (Negative Testing)**

```json
{
  "testCaseId": "TD-004",
  "description": "Invalid credentials - authentication should fail",
  "testData": [
    {
      "scenario": "Valid username, incorrect password",
      "username": "Nityesh26",
      "password": "WrongPassword123",
      "expectedError": "Your username or password is incorrect",
      "shouldLockAccount": false
    },
    {
      "scenario": "Non-existent username",
      "username": "NonExistentUser999",
      "password": "AnyPassword@123",
      "expectedError": "Your username or password is incorrect",
      "shouldLockAccount": false,
      "security_note": "Generic error prevents user enumeration"
    },
    {
      "scenario": "Slightly misspelled username",
      "username": "Nityesh27",
      "password": "Rubyreddy@20",
      "expectedError": "Your username or password is incorrect",
      "shouldLockAccount": false
    },
    {
      "scenario": "Expired account",
      "username": "ExpiredUser",
      "password": "ValidPassword@123",
      "accountStatus": "EXPIRED",
      "expectedError": "This account has expired. Please contact administrator.",
      "shouldLockAccount": false
    },
    {
      "scenario": "Locked account",
      "username": "LockedUser",
      "password": "ValidPassword@123",
      "accountStatus": "LOCKED",
      "expectedError": "This account is locked. Try again in 30 minutes.",
      "shouldLockAccount": false
    }
  ]
}
```

---

### **Category 3: Security Test Data**

```json
{
  "testCaseId": "TD-005",
  "description": "Security vulnerability test data",
  "testData": [
    {
      "scenario": "SQL Injection - Single Quote",
      "username": "' OR '1'='1",
      "password": "' OR '1'='1",
      "expectedBehavior": "Login fails, no SQL error exposed"
    },
    {
      "scenario": "SQL Injection - Double Dash Comment",
      "username": "admin' --",
      "password": "anything",
      "expectedBehavior": "Login fails, input sanitized"
    },
    {
      "scenario": "SQL Injection - Union Select",
      "username": "' UNION SELECT * FROM users --",
      "password": "x",
      "expectedBehavior": "Login fails, input properly parameterized"
    },
    {
      "scenario": "XSS Injection - Script Tag",
      "username": "<script>alert('XSS')</script>",
      "password": "password123",
      "expectedBehavior": "No script execution, input escaped"
    },
    {
      "scenario": "XSS Injection - Event Handler",
      "username": "\" onmouseover=\"alert('XSS')\"",
      "password": "password123",
      "expectedBehavior": "No event handler execution"
    },
    {
      "scenario": "Command Injection",
      "username": "test; rm -rf /",
      "password": "password123",
      "expectedBehavior": "Login fails, no command execution"
    },
    {
      "scenario": "Path Traversal",
      "username": "../../../etc/passwd",
      "password": "password123",
      "expectedBehavior": "Login fails, no file system access"
    }
  ]
}
```

---

### **Category 4: Edge Case Test Data**

```json
{
  "testCaseId": "TD-006",
  "description": "Edge case and boundary testing",
  "testData": [
    {
      "scenario": "Empty username field",
      "username": "",
      "password": "ValidPassword@123",
      "expectedError": "Username is required",
      "validationLevel": "Client-side"
    },
    {
      "scenario": "Empty password field",
      "username": "ValidUser",
      "password": "",
      "expectedError": "Password is required",
      "validationLevel": "Client-side"
    },
    {
      "scenario": "Both fields empty",
      "username": "",
      "password": "",
      "expectedError": "Username and password are required",
      "validationLevel": "Client-side"
    },
    {
      "scenario": "Username with leading/trailing spaces",
      "username": "  Nityesh26  ",
      "password": "Rubyreddy@20",
      "expectedBehavior": "System trims spaces OR shows validation error"
    },
    {
      "scenario": "Password with leading/trailing spaces",
      "username": "Nityesh26",
      "password": "  Rubyreddy@20  ",
      "expectedBehavior": "System should NOT trim password (sensitive)"
    },
    {
      "scenario": "Very long username (1000+ characters)",
      "username": "a".repeat(1000),
      "password": "ValidPassword@123",
      "expectedBehavior": "Graceful rejection, validation error shown"
    },
    {
      "scenario": "Very long password (1000+ characters)",
      "username": "ValidUser",
      "password": "a".repeat(1000),
      "expectedBehavior": "Either accepted or validation error"
    },
    {
      "scenario": "Username with special characters (allowed)",
      "username": "user.name_2024",
      "password": "ValidPassword@123",
      "expectedBehavior": "Login successful if special chars are allowed"
    }
  ]
}
```

---

### **Category 5: Browser & Device Test Data**

```json
{
  "testCaseId": "TD-007",
  "description": "Cross-browser and device testing parameters",
  "testData": {
    "browsers": [
      { "name": "Chrome", "version": "latest", "platform": "Windows 10" },
      { "name": "Firefox", "version": "latest", "platform": "Windows 10" },
      { "name": "Safari", "version": "latest", "platform": "macOS 14" },
      { "name": "Edge", "version": "latest", "platform": "Windows 11" }
    ],
    "devices": [
      { "name": "iPhone 12", "resolution": "390x844" },
      { "name": "Samsung Galaxy S21", "resolution": "360x800" },
      { "name": "iPad Pro", "resolution": "1024x1366" },
      { "name": "Desktop", "resolution": "1920x1080" }
    ],
    "networks": [
      { "type": "Fast 4G", "download": "12 Mbps", "upload": "3 Mbps" },
      { "type": "Slow 3G", "download": "400 Kbps", "upload": "400 Kbps" },
      { "type": "WiFi (Good)", "download": "50 Mbps", "upload": "20 Mbps" }
    ]
  }
}
```

---

## 2. TEST DATA SOURCES & MANAGEMENT

### Data Source Hierarchy:
```
1. PRODUCTION (READ-ONLY - Never modify)
   ↓ (Copy to Staging)
2. STAGING (Closest to production)
   ↓ (Sanitized copy)
3. QA/UAT ENVIRONMENT (Full test access)
   ↓ (Anonymized data)
4. DEVELOPER/LOCAL (Dummy data)
```

### Test Data Management Best Practices:

```yaml
Data Maintenance:
  Frequency: "Weekly refresh from production (sanitized)"
  Owner: "QA Lead / DBA"
  Location: "c:\\Playwright_Cucumber\\test-data\\login-test-data.json"
  
Sensitive Data Handling:
  PII Masking: "Real emails masked (user+test123@university.edu)"
  Password Storage: "Never store actual passwords in code"
  Method: "Use environment variables or secure vaults"
  
Compliance:
  - GDPR: All test data anonymized
  - CCPA: Test data isolated from production
  - Data Retention: Delete test data 90 days after test completion
```

---

## 3. TEST DATA FILE (JSON)

```json
// File: test-data/login-test-data.json

{
  "environment": "QA",
  "testDataVersion": "1.0.0",
  "lastUpdated": "2024-03-17",
  "validCredentials": [
    {
      "id": "valid_001",
      "username": "Nityesh26",
      "password": "Rubyreddy@20",
      "expectedDashboardName": "Nityesh",
      "tags": ["smoke", "positive", "prod-like"]
    },
    {
      "id": "valid_002",
      "username": "TestUser01",
      "password": "Test@123",
      "expectedDashboardName": "Your username or password is incorrect",
      "tags": ["negative", "invalid-creds"]
    }
  ],
  "invalidCredentials": [
    {
      "id": "invalid_001",
      "username": "NonExistentUser",
      "password": "AnyPassword@123",
      "expectedError": "Your username or password is incorrect",
      "tags": ["negative", "security"]
    }
  ],
  "securityTestData": [
    {
      "id": "security_001",
      "type": "SQL_INJECTION",
      "payload": "' OR '1'='1",
      "field": "username",
      "expectedBehavior": "login fails"
    }
  ]
}
```

---

## 4. TEST DATA CLEANUP STRATEGY

```javascript
// Cleanup after test execution
async function cleanupTestData() {
  // Remove any test accounts created during testing
  // Restore database to pre-test state
  // Clear browser cache/cookies
}

// Data Reset Strategy:
// - Before each test suite: Reset test database
// - After test failure: Preserve logs but clean database
// - Weekly: Full snapshot restore from clean backup
```

---

## 5. PRIVACY & SECURITY COMPLIANCE

```
GDPR Compliance:
✓ All test data anonymized (no real PII)
✓ Separate test accounts created for each scenario
✓ Test data isolated from customer data
✓ Right to be forgotten - delete test accounts after testing

Password Policy Compliance:
✓ Min 8 characters
✓ At least one uppercase letter
✓ At least one number
✓ At least one special character
✓ No dictionary words
✓ Not username-based
```

---

## 6. QUICK REFERENCE: TEST DATA SUMMARY

| Test Scenario | Username | Password | Expected Outcome |
|---------------|----------|----------|-----------------|
| Valid Login | Nityesh26 | Rubyreddy@20 | ✅ Success |
| Invalid Password | Nityesh26 | WrongPassword | ❌ Error |
| Non-existent User | FakeUser99 | AnyPass@123 | ❌ Error |
| Empty Username | (empty) | ValidPass@123 | ❌ Validation Error |
| Empty Password | TestUser | (empty) | ❌ Validation Error |
| SQL Injection | ' OR '1'='1 | x | ❌ Blocked |
| XSS Payload | <script>alert()</script> | x | ❌ Escaped |

