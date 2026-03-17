/**
 * Test Fixtures & Test Data
 * User Story US-003: Student Login to Access Learning Portal
 * 
 * This file contains centralized test data and fixtures for login tests.
 */

export const TEST_CONFIG = {
  baseURL: 'https://www.ixl.com',
  loginURL: 'https://www.ixl.com/signin',
  dashboardURL: 'https://www.ixl.com/dashboard',
  timeout: 30000,
  navigationWait: 'networkidle',
};

/**
 * Valid test credentials for positive test scenarios
 */
export const VALID_CREDENTIALS = {
  primary: {
    username: 'Nityesh26',
    password: 'Rubyreddy@20',
    firstName: 'Nityesh',
    lastName: 'Reddy',
    fullName: 'Nityesh Reddy',
    email: 'nityesh.reddy@university.edu',
    accountStatus: 'ACTIVE',
    testCaseId: 'valid_001',
    description: 'Primary test account with special characters in password',
  },
  alternate01: {
    username: 'TestUser01',
    password: 'Test@123',
    firstName: 'Test',
    lastName: 'User',
    fullName: 'TestUser',
    email: 'test.user@university.edu',
    accountStatus: 'ACTIVE',
    testCaseId: 'valid_002',
    description: 'Alternate account with numeric suffix in username',
  },
  numericId: {
    username: 'STU12345',
    password: 'SecurePass@123',
    firstName: 'John',
    lastName: 'Doe',
    fullName: 'John',
    email: 'john.doe@university.edu',
    accountStatus: 'ACTIVE',
    testCaseId: 'valid_003',
    description: 'Student account with numeric ID format',
  },
};

/**
 * Invalid/test credentials for negative test scenarios
 */
export const INVALID_CREDENTIALS = {
  wrongPassword: {
    username: 'Nityesh26',
    password: 'WrongPassword@123',
    description: 'Valid username with incorrect password',
    testCaseId: 'invalid_001',
  },
  nonExistentUser: {
    username: 'NonExistentUser999',
    password: 'SomePassword@123',
    description: 'Non-existent username in system',
    testCaseId: 'invalid_002',
  },
  emptyUsername: {
    username: '',
    password: 'SomePassword@123',
    description: 'Empty username field',
    testCaseId: 'invalid_003',
  },
  emptyPassword: {
    username: 'Nityesh26',
    password: '',
    description: 'Empty password field',
    testCaseId: 'invalid_004',
  },
  bothEmpty: {
    username: '',
    password: '',
    description: 'Both username and password empty',
    testCaseId: 'invalid_005',
  },
};

/**
 * Security test payloads for injection testing
 */
export const SECURITY_PAYLOADS = {
  sqlInjection: [
    { payload: "' OR '1'='1", description: 'Basic SQL injection' },
    { payload: "admin'--", description: 'SQL comment injection' },
    { payload: "' OR ''='", description: 'Alternative SQL injection' },
    { payload: "1' UNION SELECT NULL--", description: 'UNION-based injection' },
    { payload: "' OR 1=1;--", description: 'Boolean-based injection' },
  ],
  xss: [
    {
      payload: "<script>alert('XSS')</script>",
      description: 'Basic script tag injection',
    },
    {
      payload: '<img src=x onerror="alert(\'XSS\')">',
      description: 'Image onerror attribute injection',
    },
    {
      payload: '<iframe src="javascript:alert(\'XSS\')"></iframe>',
      description: 'Iframe JavaScript injection',
    },
    {
      payload: '" onfocus="alert(\'XSS\')" autofocus="',
      description: 'Onfocus attribute injection',
    },
    {
      payload: '<svg onload="alert(\'XSS\')">',
      description: 'SVG onload injection',
    },
    {
      payload: 'javascript:alert("XSS")',
      description: 'JavaScript protocol URI',
    },
  ],
};

/**
 * Special characters test data
 */
export const SPECIAL_CHARACTERS = {
  inPassword: '@#$%&*()[]{}!^~+=?',
  unicodeCharacters: 'ПPasswörd中文مرحبا',
  veryLongString: 'a'.repeat(500),
  whitespaceTests: [
    '  Nityesh26',      // Leading spaces
    'Nityesh26  ',      // Trailing spaces
    '  Nityesh26  ',    // Both
  ],
};

/**
 * Error messages expected from the application
 */
export const ERROR_MESSAGES = {
  invalidCredentials: 'Your username or password is incorrect',
  usernameRequired: 'Username is required',
  passwordRequired: 'Password is required',
  accountLocked: 'Your account is locked. Please try again in 30 minutes.',
  sessionExpired: 'Your session has expired. Please log in again.',
};

/**
 * Success messages and indicators
 */
export const SUCCESS_INDICATORS = {
  dashboardUrl: 'dashboard',
  loadingSpinner: 'loading-spinner',
  welcomeDialog: 'Welcome',
  studentNameInHeader: 'Nityesh Reddy',
};

/**
 * Responsive design breakpoints for testing
 */
export const BREAKPOINTS = {
  mobileSE: { width: 375, height: 667, name: 'iPhone SE' },
  mobileX: { width: 375, height: 812, name: 'iPhone 12' },
  tablet: { width: 768, height: 1024, name: 'iPad' },
  tabletLandscape: { width: 1024, height: 768, name: 'iPad Landscape' },
  desktop: { width: 1920, height: 1080, name: 'Desktop' },
  largeDesktop: { width: 3840, height: 2160, name: '4K Desktop' },
};

/**
 * Selectors and locators discovered during exploratory testing
 */
export const SELECTORS = {
  usernameField: '#siusername',
  passwordField: '#sipassword',
  signInButton: 'button:has-text("Sign in")',
  rememberCheckbox: 'input[type="checkbox"]',
  errorBanner: '[role="alert"], [class*="error"]',
  welcomeDialog: '[role="dialog"]',
  studentNameHeader: '[class*="userprofile"], [class*="navbar"]',
  forgotUsernameLink: 'button:has-text("Forgot username?")',
  forgotPasswordLink: 'button:has-text("Forgot password?")',
};

/**
 * Wait strategies and timeouts
 */
export const WAITS = {
  pageLoad: { waitUntil: 'networkidle', timeout: 30000 },
  navigation: { waitUntil: 'networkidle' },
  dialog: { timeout: 5000 },
  element: 5000,
  error: 2000,
};
