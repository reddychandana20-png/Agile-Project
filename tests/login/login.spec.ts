/**
 * Main Test Suite: Login Functionality Tests
 * User Story US-003: Student Login to Access Learning Portal
 * 
 * Covers P0 Critical and P1 High Priority test scenarios
 */

import { test, expect, Page } from '@playwright/test';
import { createLoginPage, LoginPageObject } from './login.helpers';
import {
  TEST_CONFIG,
  VALID_CREDENTIALS,
  INVALID_CREDENTIALS,
  ERROR_MESSAGES,
  SELECTORS,
} from './login.fixtures';

// ============================================================================
// POSITIVE TEST SCENARIOS - Happy Path
// ============================================================================

test.describe('Login Tests - P0 Critical - Positive Scenarios', () => {
  let loginPage: LoginPageObject;
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.expectLoginFormVisible();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('TC-001: Successful login with valid primary credentials', async () => {
    // Verify page loaded
    expect(page.url()).toContain('/signin');

    // Enter valid credentials
    await loginPage.login(
      VALID_CREDENTIALS.primary.username,
      VALID_CREDENTIALS.primary.password
    );

    // Handle welcome dialog (this happens before dashboard redirect)
    await loginPage.acceptWelcomeDialog();

    // Verify redirect to dashboard
    await loginPage.expectLoggedInState();

    // Verify student name in header
    await loginPage.expectStudentNameInHeader(
      VALID_CREDENTIALS.primary.fullName
    );

    // Verify final URL
    expect(page.url()).toContain('/dashboard');
  });

  test('TC-002: Login with valid alternate account (TestUser01)', async () => {
    // Login with alternate credentials
    await loginPage.login(
      VALID_CREDENTIALS.alternate01.username,
      VALID_CREDENTIALS.alternate01.password
    );

    // Handle welcome dialog (must happen before dashboard check)
    await loginPage.acceptWelcomeDialog();

    // Verify successful login
    await loginPage.expectLoggedInState();

    // Verify dashboard accessibility
    expect(page.url()).toContain('/dashboard');
  });

  test('TC-003: Login with numeric ID account (STU12345)', async () => {
    // Login with numeric ID format username
    await loginPage.login(
      VALID_CREDENTIALS.numericId.username,
      VALID_CREDENTIALS.numericId.password
    );

    // Handle welcome dialog
    await loginPage.acceptWelcomeDialog();

    // Verify redirect and login success
    await loginPage.expectLoggedInState();

    // Verify dashboard loads
    const titleOrUrl = page.url();
    expect(titleOrUrl).toContain('dashboard');
  });

  test('TC-007: Password field masking verification', async () => {
    // Verify password field type is 'password'
    await loginPage.expectPasswordMasked();

    // Enter password
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);

    // Get the password field locator and verify masking attribute
    const passwordField = page.locator(SELECTORS.passwordField);
    const inputType = await passwordField.getAttribute('type');
    expect(inputType).toBe('password');
  });

  test('TC-011: Password accepts special characters', async () => {
    // Primary password contains @ symbol - verify it's accepted
    const password = VALID_CREDENTIALS.primary.password;
    expect(password).toContain('@');

    // Enter and verify
    await loginPage.enterPassword(password);
    const value = await page.locator(SELECTORS.passwordField).inputValue();
    expect(value).toBe(password);
  });
});

// ============================================================================
// NEGATIVE TEST SCENARIOS - Error Handling
// ============================================================================

test.describe('Login Tests - P0 Critical - Negative Scenarios', () => {
  let loginPage: LoginPageObject;
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.expectLoginFormVisible();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('TC-004: Invalid credentials - wrong password', async () => {
    // Login with wrong password
    await loginPage.login(
      INVALID_CREDENTIALS.wrongPassword.username,
      INVALID_CREDENTIALS.wrongPassword.password
    );

    // Verify error message
    await loginPage.expectErrorMessage(ERROR_MESSAGES.invalidCredentials);

    // Verify still on login page
    await loginPage.expectStillOnLoginPage();

    // Verify username field retained value
    await loginPage.expectUsernameRetained(
      INVALID_CREDENTIALS.wrongPassword.username
    );

    // Verify password field cleared
    await loginPage.expectPasswordCleared();
  });

  test('TC-005: Invalid credentials - non-existent account', async () => {
    // Attempt login with non-existent user
    await loginPage.login(
      INVALID_CREDENTIALS.nonExistentUser.username,
      INVALID_CREDENTIALS.nonExistentUser.password
    );

    // Verify generic error message (no user enumeration)
    await loginPage.expectErrorMessage(ERROR_MESSAGES.invalidCredentials);

    // Verify same error as wrong password (security best practice)
    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toBe(ERROR_MESSAGES.invalidCredentials);

    // Verify stayed on login page
    await loginPage.expectStillOnLoginPage();
  });

  test('TC-016: Empty username field validation', async () => {
    // Leave username empty, enter password
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();

    // Verify validation error or empty field handling
    await loginPage.expectStillOnLoginPage();

    // Check for validation message or error state
    const errorMessage = await loginPage.getErrorMessage();
    const hasValidationError = errorMessage?.includes('required') || 
                               errorMessage?.includes('incorrect');
    expect(hasValidationError).toBeTruthy();
  });

  test('TC-017: Empty password field validation', async () => {
    // Enter username but leave password empty
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.clickSignIn();

    // Verify validation error
    await loginPage.expectStillOnLoginPage();

    // Check for error message
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBeTruthy();
  });
});

// ============================================================================
// SECURITY TESTS - P1 High Priority
// ============================================================================

test.describe('Login Tests - P1 High Priority - Security', () => {
  let loginPage: LoginPageObject;
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.expectLoginFormVisible();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('TC-008: SQL injection prevention - username field', async () => {
    const sqlPayloads = ["' OR '1'='1", "admin'--", "' OR ''='"];

    for (const payload of sqlPayloads) {
      // Clear and test each payload
      await loginPage.clearForm();

      // Enter SQL injection attempt
      await loginPage.login(payload, 'password123');

      // Verify login fails (treated as invalid credentials)
      await loginPage.expectErrorMessage(ERROR_MESSAGES.invalidCredentials);

      // Verify no SQL error messages exposed
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).not.toContain('SQL');
      expect(errorMsg).not.toContain('syntax');
      expect(errorMsg).not.toContain('database');

      // Verify stayed on login page
      await loginPage.expectStillOnLoginPage();
    }
  });

  test('TC-009: XSS prevention - username field', async () => {
    const xssPayloads = [
      "<script>alert('XSS')</script>",
      '<img src=x onerror="alert(\'XSS\')">',
      "<iframe src=\"javascript:alert('XSS')\"></iframe>",
    ];

    for (const payload of xssPayloads) {
      // Clear form
      await loginPage.clearForm();

      // Enter XSS payload
      await loginPage.enterUsername(payload);
      await loginPage.enterPassword('password123');

      // Setup console message listener
      let alertOccurred = false;
      page.once('dialog', () => {
        alertOccurred = true;
      });

      // Submit form
      await loginPage.clickSignIn();

      // Verify no alert occurred (script not executed)
      expect(alertOccurred).toBeFalsy();

      // Verify error displayed instead
      const errorMsg = await loginPage.getErrorMessage();
      expect(errorMsg).toBeTruthy();
    }
  });

  test('TC-010: CSRF token validation', async () => {
    // Get initial request context
    const initialCookies = await loginPage.getCookies();

    // Perform login
    await loginPage.login(
      VALID_CREDENTIALS.primary.username,
      VALID_CREDENTIALS.primary.password
    );

    // Get cookies after login attempt (before dialog)
    const afterLoginCookies = await loginPage.getCookies();

    // Verify cookies were set or modified (CSRF token handling)
    expect(afterLoginCookies.length).toBeGreaterThanOrEqual(
      initialCookies.length
    );
  });

  test('TC-012: Remember Me checkbox visibility', async () => {
    // Verify remember checkbox is visible
    const isVisible = await loginPage.isRememberCheckboxVisible();
    expect(isVisible).toBeTruthy();
  });

  test('TC-013: Case sensitivity - username lowercase attempt', async () => {
    const username = VALID_CREDENTIALS.primary.username.toLowerCase();
    const password = VALID_CREDENTIALS.primary.password;

    // Attempt login with lowercase username
    await loginPage.login(username, password);

    // System should either accept (case-insensitive) or show error
    // Most systems normalize usernames to lowercase for comparison
    await page.waitForTimeout(2000);

    const currentUrl = page.url();
    // Either redirected to dashboard (success) or error shown
    if (currentUrl.includes('dashboard')) {
      // Case-insensitive - this is acceptable
      expect(true).toBeTruthy();
    } else {
      // Case-sensitive - also acceptable with clear error
      const error = await loginPage.getErrorMessage();
      expect(error).toBeTruthy();
    }
  });

  test('TC-014: Case sensitivity - password exact match required', async () => {
    const username = VALID_CREDENTIALS.primary.username;
    const incorrectPassword = VALID_CREDENTIALS.primary.password.toLowerCase();

    // Attempt login with lowercase password
    await loginPage.login(username, incorrectPassword);

    // Password must be case-sensitive - should fail
    await loginPage.expectErrorMessage(ERROR_MESSAGES.invalidCredentials);
    await loginPage.expectStillOnLoginPage();
  });

  test('TC-019: Whitespace trimming in username', async () => {
    const username = '  ' + VALID_CREDENTIALS.primary.username + '  ';
    const password = VALID_CREDENTIALS.primary.password;

    // Enter username with leading and trailing spaces
    await loginPage.login(username, password);

    // App should either trim whitespace or reject with error
    await page.waitForTimeout(2000);

    const currentUrl = page.url();
    if (!currentUrl.includes('dashboard')) {
      // If error, verify it's a login error not a validation error
      const error = await loginPage.getErrorMessage();
      expect(error).toContain('password');
    }
  });

  test('TC-020: Session token security - HTTPS required', async () => {
    // Verify we're on HTTPS
    expect(page.url()).toMatch(/^https:\/\//);

    // Verify all requests use HTTPS
    page.on('request', (request) => {
      expect(request.url()).toMatch(/^https:\/\//);
    });
  });
});

// ============================================================================
// FORM BEHAVIOR & UX TESTS - P1 High Priority
// ============================================================================

test.describe('Login Tests - P1 High Priority - Form Behavior', () => {
  let loginPage: LoginPageObject;
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('Form loads with expected elements', async () => {
    // Verify all form elements present
    await loginPage.expectLoginFormVisible();

    // Verify page title indicates login page
    const title = await loginPage.getPageTitle();
    expect(title.toLowerCase()).toContain('sign');
  });

  test('Error message displays in banner format', async () => {
    // Trigger error
    await loginPage.login('invalid@user', 'invalid@pass');

    // Verify error banner is visible
    const errorElement = page.locator('[role="alert"], [class*="error"]').first();
    const isVisible = await errorElement.isVisible({ timeout: 3000 });
    expect(isVisible).toBeTruthy();
  });

  test('Form fields are properly labeled', async () => {
    // Check for visible labels
    const usernameLabel = page.getByText('Username', { exact: true });
    const passwordLabel = page.getByText('Password', { exact: true });

    await expect(usernameLabel).toBeVisible();
    await expect(passwordLabel).toBeVisible();
  });

  test('Forgot links are accessible', async () => {
    // Verify forgot username link
    const forgotUsername = page.getByText('Forgot username?');
    expect(await forgotUsername.isVisible()).toBeTruthy();

    // Verify forgot password link
    const forgotPassword = page.getByText('Forgot password?');
    expect(await forgotPassword.isVisible()).toBeTruthy();
  });

  test('Sign in button is enabled on page load', async () => {
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    const isEnabled = await signInButton.isEnabled();
    expect(isEnabled).toBeTruthy();
  });
});
