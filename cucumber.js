/**
 * Cucumber.js Configuration
 * Configures formatters, hooks, parallel execution, timeouts, and test settings
 * 
 * Usage: cucumber-js --config cucumber.js
 */

module.exports = {
  // ==================== DEFAULT PROFILE ====================
  default: {
    // Feature files location
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/hooks/hooks.api.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-report.html',
      'json:reports/cucumber-report.json',
      'junit:reports/cucumber-report.xml',
      '@cucumber/pretty-formatter',
    ],
    formatOptions: {
      snippetInterface: 'async-await',
    },
    parallel: 2,
    retry: 1,
    retryTagFilter: '@flaky',
    dryRun: false,
    failFast: false,
    strict: true,
    timeout: 30000,
    worldParameters: {
      baseUrl: process.env.BASE_URL || 'https://learning-portal.local',
      headless: process.env.HEADLESS !== 'false',
      slowMo: parseInt(process.env.SLOW_MO || '0', 10),
      screenshotsDir: 'test-results/screenshots',
      videosDir: 'test-results/videos',
      logsDir: 'test-results/logs',
    },
  },

  // ==================== SMOKE TEST PROFILE ====================
  smoke: {
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'json:reports/cucumber-smoke.json',
    ],
    tags: '@smoke',
    parallel: 3,
    timeout: 30000,
  },

  // ==================== FUNCTIONAL TEST PROFILE ====================
  functional: {
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-functional.html',
      'json:reports/cucumber-functional.json',
    ],
    tags: '@functional and not @skip',
    parallel: 2,
    timeout: 30000,
  },

  // ==================== SECURITY TEST PROFILE ====================
  security: {
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/hooks/hooks.api.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'json:reports/cucumber-security.json',
    ],
    tags: '@security',
    parallel: 1,
    timeout: 60000,
  },

  // ==================== REGRESSION TEST PROFILE ====================
  regression: {
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/hooks/hooks.api.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:reports/cucumber-regression.html',
      'json:reports/cucumber-regression.json',
    ],
    tags: '@regression',
    parallel: 2,
    retry: 1,
    timeout: 30000,
  },

  // ==================== DEBUG PROFILE ====================
  debug: {
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      '@cucumber/pretty-formatter',
    ],
    parallel: 1,
    timeout: 300000,
    dryRun: false,
  },

  // ==================== CI/CD PROFILE ====================
  ci: {
    require: [
      'src/test/hooks/hooks.ts',
      'src/test/hooks/hooks.api.ts',
      'src/test/steps/**/*.ts',
    ],
    requireModule: ['ts-node/register'],
    format: [
      'json:reports/cucumber-report.json',
      'junit:reports/cucumber-report.xml',
      'html:reports/cucumber-report.html',
    ],
    parallel: 4,
    retry: 1,
    retryTagFilter: '@flaky or @unstable',
    timeout: 30000,
    strict: true,
    failFast: false,
  },
};

/**
 * PROFILE USAGE:
 * 
 * Run default profile:
 *   npm test
 * 
 * Run specific profile:
 *   npm test -- --profile smoke
 *   npm test -- --profile functional
 *   npm test -- --profile security
 *   npm test -- --profile regression
 *   npm test -- --profile debug
 *   npm test -- --profile ci
 * 
 * Run with custom tags:
 *   npm test -- --tags "@login and not @skip"
 *   npm test -- --tags "@smoke or @critical"
 * 
 * Run in dry-run mode (no actual execution):
 *   npm test -- --dry-run
 * 
 * Run with specific feature file:
 *   npm test -- src/test/features/login.feature
 * 
 * Run with formatter:
 *   npm test -- --format progress-bar
 *   npm test -- --format pretty
 * 
 * WORLD PARAMETERS:
 * Access in step definitions via this.parameters:
 *   const baseUrl = this.parameters.baseUrl;
 *   const headless = this.parameters.headless;
 *   const screenshotsDir = this.parameters.screenshotsDir;
 * 
 * ENVIRONMENT VARIABLES:
 * - BASE_URL: Application URL
 * - HEADLESS: Run headless browser (true/false)
 * - SLOW_MO: Slow down actions by N milliseconds
 * 
 * CI/CD INTEGRATION:
 * Set CI environment variable to enable CI profile:
 *   CI=true npm test
 * 
 * PARALLEL EXECUTION:
 * - Default: 2 parallel workers
 * - Smoke: 3 workers (fast tests)
 * - Security: 1 worker (sequential for test isolation)
 * - CI: 4 workers (maximize parallelization)
 */
