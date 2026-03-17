import { defineConfig, devices, expect } from '@playwright/test';

/**
 * Playwright Configuration for Login Feature Testing
 * Supports: Multi-browser, Mobile, Device emulation, Screenshots, Videos, Traces
 */

const BASE_URL = process.env.BASE_URL || 'https://learning-portal.local';
const HEADLESS = process.env.HEADLESS !== 'false';
const BROWSER = process.env.BROWSER || 'chromium';
const SLOW_MO = process.env.SLOW_MO ? parseInt(process.env.SLOW_MO) : 0;
const TIMEOUT = process.env.TIMEOUT ? parseInt(process.env.TIMEOUT) : 30000;
const RETRY_FAILED_TESTS = process.env.RETRY_FAILED_TESTS === 'true' ? 1 : 0;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',

  // ==================== TIMEOUT SETTINGS ====================
  timeout: TIMEOUT,
  expect: {
    timeout: 5000,
  },

  // ==================== RETRY CONFIGURATION ====================
  retries: RETRY_FAILED_TESTS,
  
  // ==================== WORKERS & PARALLEL EXECUTION ====================
  workers: process.env.CI ? 1 : undefined,
  fullyParallel: false,

  // ==================== REPORTERS ====================
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
    ['list'],
    ...(process.env.CI ? [['github']] : []),
  ],

  // ==================== GLOBAL SETTINGS ====================
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10000,
    navigationTimeout: 30000,
    httpCredentials: process.env.HTTP_AUTH ? {
      username: process.env.HTTP_AUTH_USER || '',
      password: process.env.HTTP_AUTH_PASS || '',
    } : undefined,
  },

  // ==================== WEBSERVER CONFIGURATION ====================
  webServer: process.env.START_SERVER === 'true' ? {
    command: 'npm run dev',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  } : undefined,

  // ==================== DEVICE CONFIGURATIONS ====================
  projects: [
    // ==================== DESKTOP BROWSERS ====================
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchArgs: [
          '--disable-blink-features=AutomationControlled',
          process.env.PROXY ? `--proxy-server=${process.env.PROXY}` : '',
        ].filter(Boolean),
      },
      skip: BROWSER !== 'chromium' && BROWSER !== 'all',
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
      skip: BROWSER !== 'firefox' && BROWSER !== 'all',
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
      skip: BROWSER !== 'webkit' && BROWSER !== 'all',
    },
    {
      name: 'msedge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
      },
      skip: BROWSER !== 'msedge' && BROWSER !== 'all',
    },

    // ==================== MOBILE DEVICES ====================
    {
      name: 'Mobile Chrome',
      use: {
        ...devices['Pixel 5'],
      },
      skip: !process.env.MOBILE_TESTS,
    },
    {
      name: 'Mobile Safari',
      use: {
        ...devices['iPhone 12'],
      },
      skip: !process.env.MOBILE_TESTS,
    },
    {
      name: 'iPad',
      use: {
        ...devices['iPad Pro'],
      },
      skip: !process.env.MOBILE_TESTS,
    },

    // ==================== ACCESSIBILITY TESTING ====================
    {
      name: 'accessibility-chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
      skip: process.env.ACCESSIBILITY_TESTS !== 'true',
    },
  ],

  // ==================== PERFORMANCE SETTINGS ====================
  expect: {
    toHaveText: {
      timeout: 5000,
    },
    toBeVisible: {
      timeout: 5000,
    },
  },
});

/**
 * CONFIGURATION NOTES:
 * 
 * Environment Variables:
 * - BASE_URL: Application URL (default: https://learning-portal.local)
 * - HEADLESS: Run in headless mode (default: true)
 * - BROWSER: Browser to run (chromium|firefox|webkit|msedge|all, default: chromium)
 * - SLOW_MO: Slow down actions ms (debug mode)
 * - TIMEOUT: Test timeout in ms (default: 30000)
 * - RETRY_FAILED_TESTS: Retry count (default: 0, set to 1 for CI)
 * - CI: Auto-detected, uses 1 worker
 * - MOBILE_TESTS: Enable mobile device testing
 * - ACCESSIBILITY_TESTS: Enable accessibility testing
 * - HTTP_AUTH: Enable HTTP Basic Auth
 * - START_SERVER: Start dev server before tests
 * - PROXY: Use proxy server
 *
 * Usage Examples:
 * 
 * // Run Chrome only
 * npx playwright test --config=playwright.config.ts
 * 
 * // Run all browsers
 * BROWSER=all npx playwright test
 * 
 * // Run mobile tests
 * MOBILE_TESTS=true npx playwright test
 * 
 * // Debug mode
 * SLOW_MO=1000 npx playwright test --debug
 * 
 * // Run specific test file
 * npx playwright test login.feature
 * 
 * // Generate report
 * npx playwright show-report
 */
