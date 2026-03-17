/**
 * Debug Test - Identify specific failure points
 */

import { test, expect, Page } from '@playwright/test';
import { createLoginPage } from './login.helpers';
import { VALID_CREDENTIALS, TEST_CONFIG } from './login.fixtures';

test.describe('DEBUG: Login Flow Analysis', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('DEBUG-001: Navigate to login page', async () => {
    console.log('📍 Starting navigation...');
    await page.goto(TEST_CONFIG.loginURL);
    console.log('📍 Page loaded, URL:', page.url());
    
    const title = await page.title();
    console.log('📍 Page title:', title);
    
    expect(page.url()).toContain('/signin');
  });

  test('DEBUG-002: Verify form elements', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    console.log('📍 Checking username field...');
    const usernameField = page.locator('#siusername');
    await expect(usernameField).toBeVisible({ timeout: 5000 });
    console.log('✓ Username field visible');
    
    console.log('📍 Checking password field...');
    const passwordField = page.locator('#sipassword');
    await expect(passwordField).toBeVisible({ timeout: 5000 });
    console.log('✓ Password field visible');
    
    console.log('📍 Checking sign-in button...');
    const signInButton = page.getByRole('button', { name: 'Sign in' });
    await expect(signInButton).toBeVisible({ timeout: 5000 });
    console.log('✓ Sign-in button visible');
  });

  test('DEBUG-003: Enter credentials step-by-step', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    console.log('📍 Entering username:', VALID_CREDENTIALS.primary.username);
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    const enteredUsername = await page.locator('#siusername').inputValue();
    console.log('✓ Username entered:', enteredUsername);
    
    console.log('📍 Entering password...');
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    const passwordFieldType = await page.locator('#sipassword').getAttribute('type');
    console.log('✓ Password entered (type:', passwordFieldType + ')');
  });

  test('DEBUG-004: Click sign-in and wait', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    
    console.log('📍 Clicking sign-in button...');
    await loginPage.clickSignIn();
    console.log('✓ Button clicked, waiting for navigation...');
    
    // Wait and monitor URL changes
    for (let i = 0; i < 15; i++) {
      const currentUrl = page.url();
      console.log(`  [${i}s] Current URL: ${currentUrl}`);
      await page.waitForTimeout(1000);
    }
  });

  test('DEBUG-005: Check for dialogs/popups', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    // Intercept dialogs
    page.on('dialog', (dialog) => {
      console.log('📍 Dialog detected:', dialog.type(), dialog.message());
      dialog.dismiss().catch(() => {});
    });
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();
    
    // Wait 5 seconds and check for any visible dialogs
    await page.waitForTimeout(5000);
    
    const dialogs = await page.locator('[role="dialog"]').count();
    console.log('📍 Dialogs found on page:', dialogs);
    
    if (dialogs > 0) {
      const dialogText = await page.locator('[role="dialog"]').first().textContent();
      console.log('📍 Dialog content:', dialogText?.substring(0, 100));
    }
  });

  test('DEBUG-006: Check console errors', async () => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
        console.log('❌ Console error:', msg.text());
      }
    });
    
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();
    
    await page.waitForTimeout(5000);
    
    console.log('📍 Total console errors:', errors.length);
  });
});
