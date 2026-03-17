/**
 * Debug Test - Focus on Dialog Interaction
 */

import { test, expect, Page } from '@playwright/test';
import { createLoginPage } from './login.helpers';
import { VALID_CREDENTIALS, TEST_CONFIG } from './login.fixtures';

test.describe('DEBUG: Dialog Click Analysis', () => {
  let page: Page;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('DEBUG-DIALOG-001: Inspect dialog structure', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();
    
    // Wait for dialog
    await page.waitForTimeout(3000);
    
    const dialog = page.locator('[role="dialog"]');
    console.log('📍 Dialog exists:', await dialog.count());
    
    if (await dialog.count() > 0) {
      const dialogHTML = await dialog.innerHTML();
      console.log('📍 Dialog HTML length:', dialogHTML?.length);
      
      // Find all buttons in dialog
      const buttons = await dialog.locator('button').all();
      console.log('📍 Buttons in dialog:', buttons.length);
      
      for (let i = 0; i < buttons.length; i++) {
        const text = await buttons[i].textContent();
        const ariaLabel = await buttons[i].getAttribute('aria-label');
        console.log(`  Button ${i}: "${text}" [aria-label: "${ariaLabel}"]`);
      }
      
      // Find all clickable elements
      const clickables = await dialog.locator('[role="button"], button, a').all();
      console.log('📍 Total clickable elements:', clickables.length);
    }
  });

  test('DEBUG-DIALOG-002: Try clicking different elements', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();
    
    await page.waitForTimeout(3000);
    
    // Try different selectors
    console.log('📍 Starting element click attempts...');
    
    // Attempt 1: First button in dialog
    try {
      const firstButton = page.locator('[role="dialog"] button').first();
      if (await firstButton.isVisible()) {
        console.log('  Clicking first button in dialog');
        await firstButton.click();
        await page.waitForTimeout(2000);
        const url = page.url();
        console.log('  URL after first button click:', url);
      }
    } catch (e) {
      console.log('  First button click failed');
    }
    
    if (!page.url().includes('dashboard')) {
      // Attempt 2: Button with specific text
      try {
        const studentButton = page.locator('[role="dialog"] button:has-text("Nityesh")');
        if (await studentButton.isVisible().catch(() => false)) {
          console.log('  Clicking Nityesh button');
          await studentButton.click();
          await page.waitForTimeout(2000);
          console.log('  URL after Nityesh click:', page.url());
        }
      } catch (e) {
        console.log('  Nityesh button click failed');
      }
    }
  });

  test('DEBUG-DIALOG-003: Use JavaScript to click', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();
    
    await page.waitForTimeout(3000);
    
    // Use JavaScript to click button
    console.log('📍 Using JavaScript to click button...');
    const clicked = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      if (dialog) {
        const buttons = dialog.querySelectorAll('button');
        if (buttons.length > 0) {
          console.log('Found ' + buttons.length + ' buttons');
          // Click first button
          (buttons[0] as HTMLButtonElement).click();
          return true;
        }
      }
      return false;
    });
    
    console.log('📍 JavaScript click performed:', clicked);
    await page.waitForTimeout(3000);
    console.log('📍 URL after JS click:', page.url());
  });

  test('DEBUG-DIALOG-004: Monitor navigation events', async () => {
    const loginPage = createLoginPage(page);
    await loginPage.navigateToLogin();
    
    // Listen for navigation
    page.on('framenavigated', (frame) => {
      console.log('📍 Frame navigated:', frame.url());
    });
    
    // Intercept navigations
    await page.route('**/*', (route) => {
      console.log('📍 Navigation attempt to:', route.request().url());
      route.continue();
    });
    
    await loginPage.enterUsername(VALID_CREDENTIALS.primary.username);
    await loginPage.enterPassword(VALID_CREDENTIALS.primary.password);
    await loginPage.clickSignIn();
    
    await page.waitForTimeout(3000);
    console.log('📍 URL before dialog interaction:', page.url());
    
    // Click first button
    const btn = page.locator('[role="dialog"] button').first();
    if (await btn.isVisible()) {
      console.log('📍 Clicking dialog button...');
      await btn.click();
    }
    
    await page.waitForTimeout(5000);
    console.log('📍 Final URL:', page.url());
  });
});
