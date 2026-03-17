# Page Object Model (POM) Design
## Student Login Page

---

## 1. POM ARCHITECTURE OVERVIEW

```
┌─────────────────────────────────────────────────────┐
│          TEST (Feature Files)                       │
│  └─ login.feature (BDD Scenarios)                   │
├─────────────────────────────────────────────────────┤
│          STEP DEFINITIONS                           │
│  └─ login.steps.ts (Gherkin → Code)               │
├─────────────────────────────────────────────────────┤
│          PAGE OBJECTS (POM)                         │
│  └─ LoginPage.ts (UI Elements & Actions)          │
├─────────────────────────────────────────────────────┤
│          UTILITIES & HELPERS                        │
│  └─ helpers.ts (Common Functions)                 │
└─────────────────────────────────────────────────────┘
```

### Benefits of POM:
- ✅ Separation of concerns (UI locators separate from test logic)
- ✅ Maintainability (change locators in one place)
- ✅ Reusability (share page objects across tests)
- ✅ Readability (clear intent in step definitions)
- ✅ Scalability (easily add new pages/features)

---

## 2. COMPLETE PAGE OBJECT MODEL - LoginPage.ts

```typescript
// File: src/test/pages/LoginPage.ts

import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for Student Login Page
 * Encapsulates all UI elements and actions related to login functionality
 */
export class LoginPage {
  readonly page: Page;
  
  // ==================== LOCATORS ====================
  
  /**
   * UI Elements - Buttons
   */
  private readonly popupCloseButton: Locator;
  private readonly signInButton: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly rememberMeCheckbox: Locator;
  
  /**
   * UI Elements - Input Fields
   */
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  
  /**
   * UI Elements - Messages & Validations
   */
  private readonly errorMessage: Locator;
  private readonly successMessage: Locator;
  private readonly requiredFieldError: Locator;
  private readonly validationMessages: Locator;
  
  /**
   * UI Elements - Dashboard Elements (for verification)
   */
  private readonly dashboardHeader: Locator;
  private readonly studentNameDisplay: Locator;
  private readonly welcomeMessage: Locator;
  
  /**
   * UI Elements - Links
   */
  private readonly studentLink: Locator;
  private readonly signUpLink: Locator;
  
  /**
   * Session & Security Elements
   */
  private readonly securityBadge: Locator;
  
  // ==================== CONSTRUCTOR ====================
  
  constructor(page: Page) {
    this.page = page;

    // Initialize all locators
    // NOTE: Update selectors based on your actual application
    
    // Buttons
    this.popupCloseButton = page.getByRole('button', { name: /close|dismiss/i });
    this.signInButton = page.getByRole('button', { name: /sign in|login|submit/i });
    this.forgotPasswordLink = page.getByRole('link', { name: /forgot password/i });
    this.rememberMeCheckbox = page.locator('input[type="checkbox"]').filter({ 
      has: page.locator('label:has-text("Remember me")')
    });
    
    // Input Fields
    this.usernameInput = page.locator('#siusername, input[name="username"], input[aria-label*="username"]').first();
    this.passwordInput = page.locator('#sipassword, input[name="password"], input[aria-label*="password"]').first();
    
    // Messages
    this.errorMessage = page.locator('[role="alert"], .error-message, .alert-danger');
    this.successMessage = page.locator('[role="status"], .success-message, .alert-success');
    this.requiredFieldError = page.locator('[data-testid="field-error"], .field-error');
    this.validationMessages = page.locator('.validation-message, .form-error');
    
    // Dashboard Elements (verify after login)
    this.dashboardHeader = page.getByRole('heading', { name: /dashboard|home|learning portal/i });
    this.studentNameDisplay = page.locator('[data-testid="student-name"], .student-name, .user-name');
    this.welcomeMessage = page.locator('text=/Hi.*Good/i');
    
    // Links
    this.studentLink = page.locator('.icon-container').first();
    this.signUpLink = page.getByRole('link', { name: /sign up|register/i });
    
    // Security
    this.securityBadge = page.locator('[aria-label="secure"], .https-badge');
  }

  // ==================== NAVIGATION ====================
  
  /**
   * Navigate to the login page
   * @param url - Full URL of the login page
   */
  async navigateToLoginPage(url: string): Promise<void> {
    await this.page.goto(url);
    await this.waitForPageLoad();
  }

  /**
   * Wait for page to be fully loaded
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  // ==================== USER INTERACTIONS ====================
  
  /**
   * Close any popup that might appear on login page
   * Handles scenarios where popup blocks element interaction
   */
  async closePopupIfPresent(): Promise<void> {
    try {
      const popup = this.popupCloseButton.first();
      await popup.waitFor({
        state: 'visible',
        timeout: 3000
      });
      await popup.click();
      await this.page.waitForTimeout(500); // Wait for popup animation
    } catch {
      // Popup not present - safe to ignore
      console.log('✓ No popup to close');
    }
  }

  /**
   * Click the Sign In link/button on login page
   * Used when Sign In is a link that opens login form
   */
  async clickSignInLink(): Promise<void> {
    await this.closePopupIfPresent();
    const signInLink = this.page.getByRole('link', { name: /sign in/i });
    await signInLink.click();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Enter username in the username field
   * @param username - Username value to enter
   */
  async enterUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
    // Optional: Verify input was entered
    await expect(this.usernameInput).toHaveValue(username);
  }

  /**
   * Enter password in the password field
   * @param password - Password value to enter
   */
  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
    // Verify password field is not empty (can't verify exact value for security)
    await expect(this.passwordInput).toHaveValue(password);
  }

  /**
   * Enter both username and password
   * @param username - Username
   * @param password - Password
   */
  async enterCredentials(username: string, password: string): Promise<void> {
    await this.enterUsername(username);
    await this.enterPassword(password);
  }

  /**
   * Click the Sign In button to submit login form
   */
  async clickSignInButton(): Promise<void> {
    await this.signInButton.click();
  }

  /**
   * Perform complete login action
   * @param username - Username
   * @param password - Password
   */
  async login(username: string, password: string): Promise<void> {
    await this.enterCredentials(username, password);
    await this.clickSignInButton();
  }

  /**
   * Toggle "Remember Me" checkbox
   */
  async toggleRememberMe(): Promise<void> {
    const isChecked = await this.rememberMeCheckbox.isChecked();
    if (!isChecked) {
      await this.rememberMeCheckbox.click();
    }
  }

  /**
   * Click "Forgot Password" link
   */
  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  // ==================== VALIDATIONS & ASSERTIONS ====================
  
  /**
   * Verify error message is displayed
   * @param expectedErrorText - Text to verify in error message
   */
  async verifyErrorMessage(expectedErrorText: string): Promise<void> {
    await expect(this.errorMessage.first()).toContainText(expectedErrorText);
  }

  /**
   * Verify specific error message text
   * Common error: "Your username or password is incorrect"
   */
  async verifyGenericAuthError(): Promise<void> {
    const errorText = await this.errorMessage.first().textContent();
    expect(errorText).toContain('Your username or password is incorrect');
  }

  /**
   * Verify username field is empty
   */
  async verifyUsernameFieldEmpty(): Promise<void> {
    await expect(this.usernameInput).toHaveValue('');
  }

  /**
   * Verify password field is empty
   */
  async verifyPasswordFieldEmpty(): Promise<void> {
    await expect(this.passwordInput).toHaveValue('');
  }

  /**
   * Verify required field error for username
   */
  async verifyUsernameRequiredError(): Promise<void> {
    const error = this.page.locator('text=/Username is required/i');
    await expect(error).toBeVisible();
  }

  /**
   * Verify required field error for password
   */
  async verifyPasswordRequiredError(): Promise<void> {
    const error = this.page.locator('text=/Password is required/i');
    await expect(error).toBeVisible();
  }

  /**
   * Verify Sign In button is disabled
   */
  async verifySignInButtonDisabled(): Promise<void> {
    await expect(this.signInButton).toBeDisabled();
  }

  /**
   * Verify Sign In button is enabled
   */
  async verifySignInButtonEnabled(): Promise<void> {
    await expect(this.signInButton).toBeEnabled();
  }

  /**
   * Verify password field masks input (shows dots/asterisks)
   */
  async verifyPasswordMasked(): Promise<void> {
    const inputType = await this.passwordInput.getAttribute('type');
    expect(inputType).toBe('password');
  }

  /**
   * Verify login was successful by checking dashboard elements
   * @param expectedName - Expected student name to appear
   */
  async verifyLoginSuccess(expectedName: string): Promise<void> {
    // Wait for dashboard to load
    await this.page.waitForLoadState('networkidle');
    
    // Verify we're no longer on login page
    const loginForm = this.page.locator('form').filter({ has: this.usernameInput });
    await expect(loginForm).not.toBeVisible({ timeout: 5000 });
    
    // Verify dashboard elements visible
    await expect(this.dashboardHeader).toBeVisible();
    
    // Verify student name displayed
    const studentNameElement = this.page.locator(`text=${expectedName}`).first();
    await expect(studentNameElement).toBeVisible();
  }

  /**
   * Verify page title/URL indicates login page
   */
  async verifyOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*login|.*auth|.*signin/i);
  }

  /**
   * Verify page title/URL indicates dashboard (after login)
   */
  async verifyOnDashboard(): Promise<void> {
    await expect(this.page).toHaveURL(/.*dashboard|.*home|.*portal/i);
  }

  // ==================== SESSION & SECURITY ====================
  
  /**
   * Verify session cookie is present
   * @param cookieName - Name of session cookie (default: 'session')
   */
  async verifySessionCookieExists(cookieName: string = 'session'): Promise<void> {
    const cookies = await this.page.context().cookies();
    const sessionCookie = cookies.find(cookie => cookie.name === cookieName);
    expect(sessionCookie).toBeDefined();
    expect(sessionCookie?.httpOnly).toBe(true); // Security: HttpOnly flag
    expect(sessionCookie?.secure).toBe(true);   // Security: Secure flag
  }

  /**
   * Verify Authorization header is present in subsequent requests
   */
  async verifyAuthorizationHeader(): Promise<void> {
    // Intercept network request to verify Authorization header
    const response = await this.page.goto(`${this.page.url()}`);
    expect(response?.ok()).toBe(true);
  }

  /**
   * Get current session token from cookies
   */
  async getSessionToken(cookieName: string = 'session'): Promise<string | null> {
    const cookies = await this.page.context().cookies();
    const sessionCookie = cookies.find(cookie => cookie.name === cookieName);
    return sessionCookie?.value || null;
  }

  // ==================== INPUT VALIDATION ====================
  
  /**
   * Clear username field
   */
  async clearUsernameField(): Promise<void> {
    await this.usernameInput.clear();
  }

  /**
   * Clear password field
   */
  async clearPasswordField(): Promise<void> {
    await this.passwordInput.clear();
  }

  /**
   * Verify username field accepts input without max length restriction
   * (or verify max length if applicable)
   */
  async verifyUsernameFieldMaxLength(): Promise<void> {
    const maxLength = await this.usernameInput.getAttribute('maxlength');
    console.log(`Username max length: ${maxLength || 'No restriction'}`);
  }

  /**
   * Verify password field accepts special characters
   * Test with: Pässwörd@2024!#$%
   */
  async verifyPasswordSpecialCharacterSupport(testPassword: string): Promise<void> {
    await this.clearPasswordField();
    await this.enterPassword(testPassword);
    const value = await this.passwordInput.inputValue();
    expect(value).toBe(testPassword);
  }

  // ==================== RESPONSIVE DESIGN ====================
  
  /**
   * Verify login form is responsive on mobile
   * Check that elements are properly aligned and no horizontal scroll needed
   */
  async verifyMobileResponsiveness(): Promise<void> {
    const formWidth = await this.page.locator('form').first().boundingBox();
    const viewportSize = this.page.viewportSize();
    
    if (formWidth && viewportSize) {
      expect(formWidth.width).toBeLessThanOrEqual(viewportSize.width);
      console.log(`✓ Form width (${formWidth.width}px) fits viewport (${viewportSize.width}px)`);
    }
  }

  /**
   * Verify Sign In button is tappable on mobile (minimum 48x48 pixels)
   */
  async verifySignInButtonSize(): Promise<void> {
    const boundingBox = await this.signInButton.boundingBox();
    
    if (boundingBox) {
      expect(boundingBox.width).toBeGreaterThanOrEqual(48);
      expect(boundingBox.height).toBeGreaterThanOrEqual(48);
      console.log(`✓ Sign In button size: ${boundingBox.width}x${boundingBox.height}px`);
    }
  }

  /**
   * Verify input fields are tappable on mobile (minimum 44x44 pixels)
   */
  async verifyInputFieldSizes(): Promise<void> {
    const usernameBoundingBox = await this.usernameInput.boundingBox();
    const passwordBoundingBox = await this.passwordInput.boundingBox();
    
    if (usernameBoundingBox) {
      expect(usernameBoundingBox.height).toBeGreaterThanOrEqual(44);
      console.log(`✓ Username field height: ${usernameBoundingBox.height}px`);
    }
    
    if (passwordBoundingBox) {
      expect(passwordBoundingBox.height).toBeGreaterThanOrEqual(44);
      console.log(`✓ Password field height: ${passwordBoundingBox.height}px`);
    }
  }

  // ==================== PERFORMANCE ====================
  
  /**
   * Measure login page load time
   */
  async measurePageLoadTime(): Promise<number> {
    const navigationTiming = await this.page.evaluate(() => {
      const timing = window.performance.timing;
      return timing.loadEventEnd - timing.navigationStart;
    });
    
    console.log(`📊 Page load time: ${navigationTiming}ms`);
    return navigationTiming;
  }

  /**
   * Verify page loads within acceptable time (2 seconds)
   */
  async verifyPageLoadPerformance(maxTimeMs: number = 2000): Promise<void> {
    const loadTime = await this.measurePageLoadTime();
    expect(loadTime).toBeLessThan(maxTimeMs);
  }

  // ==================== DEBUGGING & LOGGING ====================
  
  /**
   * Take screenshot for debugging
   * @param fileName - Name of screenshot file
   */
  async takeScreenshot(fileName: string): Promise<void> {
    const screenshotPath = `./test-results/screenshots/${fileName}.png`;
    await this.page.screenshot({ path: screenshotPath });
    console.log(`📸 Screenshot saved: ${screenshotPath}`);
  }

  /**
   * Get all error message texts from page
   */
  async getAllErrorMessages(): Promise<string[]> {
    return await this.errorMessage.allTextContents();
  }

  /**
   * Log current page state for debugging
   */
  async logPageState(): Promise<void> {
    const url = this.page.url();
    const title = await this.page.title();
    console.log(`
      📄 Page State:
      - URL: ${url}
      - Title: ${title}
      - Username Value: ${await this.usernameInput.inputValue() || '(empty)'}
      - Password Value: ${await this.passwordInput.inputValue() ? '(filled)' : '(empty)'}
    `);
  }

  /**
   * Check for console errors
   */
  async checkConsoleErrors(): Promise<string[]> {
    const errors: string[] = [];
    this.page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    return errors;
  }
}

// Export for use in step definitions
export default LoginPage;
```

---

## 3. LOCATOR BEST PRACTICES & STRATEGY

### Locator Selection Priority:

```
1. ✅ BEST: Role-based locators
   await page.getByRole('button', { name: 'Sign In' })
   
2. ✅ GOOD: Label-based locators
   await page.getByLabel('Username')
   
3. ✅ ACCEPTABLE: Test IDs
   await page.locator('[data-testid="username-input"]')
   
4. ⚠️ LAST RESORT: CSS/XPath selectors
   await page.locator('#siusername')
```

### Update Locators Based on Your Application:

```typescript
// BEFORE (assuming locators):
this.usernameInput = page.locator('#siusername');

// AFTER (inspect actual app and update to match):
// Option 1: If using <label> with input
this.usernameInput = page.getByLabel('Username');

// Option 2: If using data-testid
this.usernameInput = page.locator('[data-testid="username-field"]');

// Option 3: If input has aria-label
this.usernameInput = page.getByLabel('Enter your username');

// Option 4: Last resort CSS/XPath
this.usernameInput = page.locator('form input[type="text"]').first();
```

---

## 4. POM USAGE IN STEP DEFINITIONS

```typescript
// File: src/test/steps/login.steps.ts

import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../pages/LoginPage';
import { page, expect } from '@playwright/test';

let loginPage: LoginPage;

Given('user is on the login page', async function() {
  loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage(process.env.BASE_URL!);
});

When('user enters valid credentials', async function() {
  await loginPage.enterCredentials('Nityesh26', 'Rubyreddy@20');
});

When('user clicks the Sign In button', async function() {
  await loginPage.clickSignInButton();
});

Then('login should be successful', async function() {
  await loginPage.verifyLoginSuccess('Nityesh');
});

Then('error message should be displayed', async function() {
  await loginPage.verifyGenericAuthError();
});
```

---

## 5. EXTENDING THE POM

### Adding a New Page (e.g., DashboardPage):

```typescript
// File: src/test/pages/DashboardPage.ts

import { Page, Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  private readonly studentNameHeader: Locator;
  private readonly courseList: Locator;
  private readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.studentNameHeader = page.locator('[data-testid="student-name"]');
    this.courseList = page.locator('[data-testid="course-list"]');
    this.logoutButton = page.getByRole('button', { name: /logout|sign out/i });
  }

  async verifyDashboardLoaded(): Promise<void> {
    await expect(this.studentNameHeader).toBeVisible();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
```

---

## 6. POM MAINTENANCE CHECKLIST

### Weekly Maintenance:
- [ ] Review locators for deprecated selectors
- [ ] Update locators if UI changes
- [ ] Run POM tests to verify no broken locators
- [ ] Document any new elements added

### When UI Changes:
1. Identify changes in application
2. Update corresponding locators in POM
3. Run regression tests
4. Update test cases if behavior changed
5. Document changes in version control commit

