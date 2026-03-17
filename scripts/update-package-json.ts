#!/usr/bin/env node

/**
 * REQUIRED SCRIPTS FOR PACKAGE.JSON
 * 
 * Add the following scripts section to your package.json file:
 * 
 * "scripts": {
 *   // ==================== TEST EXECUTION ====================
 *   "test": "cucumber-js",
 *   "test:smoke": "cucumber-js --tags '@smoke'",
 *   "test:functional": "cucumber-js --tags '@functional and not @skip'",
 *   "test:security": "cucumber-js --tags '@security'",
 *   "test:regression": "cucumber-js --tags '@regression'",
 *   "test:cross-browser": "cucumber-js --tags '@cross-browser'",
 *   "test:debug": "cucumber-js --require-module ts-node/register --format progress-bar --parallel 1",
 *   
 *   // ==================== PLAYWRIGHT TESTS ====================
 *   "playwright:test": "playwright test",
 *   "playwright:debug": "playwright test --debug",
 *   "playwright:headed": "playwright test --headed",
 *   "playwright:report": "playwright show-report",
 *   "playwright:codegen": "playwright codegen https://learning-portal.local",
 *   
 *   // ==================== COVERAGE & QUALITY ====================
 *   "coverage": "nyc cucumber-js",
 *   "lint": "eslint 'src/**/*.{ts,tsx}'",
 *   "type-check": "tsc --noEmit",
 *   "format": "prettier --write 'src/**/*.{ts,tsx,json,md}'",
 *   "format:check": "prettier --check 'src/**/*.{ts,tsx,json,md}'",
 *   
 *   // ==================== AZURE DEVOPS ====================
 *   "ado:create-tests": "powershell -File scripts/create-test-cases-ado.ps1",
 *   "ado:publish-results": "node scripts/publish-results-ado.js",
 *   
 *   // ==================== UTILITY ====================
 *   "dev": "ts-node src/",
 *   "build": "tsc",
 *   "clean": "rimraf dist test-results playwright-report coverage",
 *   "pretest": "npm run lint && npm run type-check",
 *   "posttest": "npm run coverage"
 * }
 * 
 * REQUIRED DEPENDENCIES:
 * npm install --save-dev \
 *   @cucumber/cucumber \
 *   @playwright/test \
 *   @typescript-eslint/eslint-plugin \
 *   @typescript-eslint/parser \
 *   eslint \
 *   prettier \
 *   typescript \
 *   ts-node \
 *   nyc \
 *   rimraf
 * 
 * INSTALLATION COMMAND:
 * npm install --save-dev @cucumber/cucumber @playwright/test \
 * @typescript-eslint/eslint-plugin @typescript-eslint/parser \
 * eslint prettier typescript ts-node nyc rimraf
 */

import fs from 'fs';
import path from 'path';

const REQUIRED_SCRIPTS = {
  // Test execution
  'test': 'cucumber-js',
  'test:smoke': "cucumber-js --tags '@smoke'",
  'test:functional': "cucumber-js --tags '@functional and not @skip'",
  'test:security': "cucumber-js --tags '@security'",
  'test:regression': "cucumber-js --tags '@regression'",
  'test:cross-browser': "cucumber-js --tags '@cross-browser'",
  'test:debug': 'cucumber-js --require-module ts-node/register --format progress-bar --parallel 1',
  
  // Playwright
  'playwright:test': 'playwright test',
  'playwright:debug': 'playwright test --debug',
  'playwright:headed': 'playwright test --headed',
  'playwright:report': 'playwright show-report',
  'playwright:codegen': 'playwright codegen https://learning-portal.local',
  
  // Quality
  'coverage': 'nyc cucumber-js',
  'lint': "eslint 'src/**/*.{ts,tsx}'",
  'type-check': 'tsc --noEmit',
  'format': "prettier --write 'src/**/*.{ts,tsx,json,md}'",
  'format:check': "prettier --check 'src/**/*.{ts,tsx,json,md}'",
  
  // Azure DevOps
  'ado:create-tests': 'powershell -File scripts/create-test-cases-ado.ps1',
  'ado:publish-results': 'node scripts/publish-results-ado.js',
  
  // Utility
  'dev': 'ts-node src/',
  'build': 'tsc',
  'clean': 'rimraf dist test-results playwright-report coverage',
};

const REQUIRED_DEV_DEPENDENCIES = {
  '@cucumber/cucumber': '^10.0.0',
  '@playwright/test': '^1.58.0',
  '@typescript-eslint/eslint-plugin': '^7.0.0',
  '@typescript-eslint/parser': '^7.0.0',
  'eslint': '^8.0.0',
  'prettier': '^3.0.0',
  'typescript': '^5.0.0',
  'ts-node': '^10.0.0',
  'nyc': '^15.0.0',
  'rimraf': '^5.0.0',
  'dotenv': '^16.0.0',
};

/**
 * Function to validate and merge package.json scripts
 */
function updatePackageJson(packageJsonPath: string): void {
  try {
    // Read existing package.json
    const packageJsonContent = fs.readFileSync(packageJsonPath, 'utf-8');
    const packageJson = JSON.parse(packageJsonContent);

    // Initialize scripts if not present
    if (!packageJson.scripts) {
      packageJson.scripts = {};
    }

    // Merge required scripts
    const missingScripts = [];
    for (const [scriptName, scriptCmd] of Object.entries(REQUIRED_SCRIPTS)) {
      if (!packageJson.scripts[scriptName]) {
        packageJson.scripts[scriptName] = scriptCmd as string;
        missingScripts.push(scriptName);
      }
    }

    // Initialize devDependencies if not present
    if (!packageJson.devDependencies) {
      packageJson.devDependencies = {};
    }

    // Check missing dependencies
    const missingDeps = [];
    for (const [depName, version] of Object.entries(REQUIRED_DEV_DEPENDENCIES)) {
      if (!packageJson.devDependencies[depName]) {
        packageJson.devDependencies[depName] = version as string;
        missingDeps.push(`${depName}@${version}`);
      }
    }

    // Write updated package.json if changes were made
    if (missingScripts.length > 0 || missingDeps.length > 0) {
      fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
      
      console.log('✅ package.json updated successfully!\n');
      
      if (missingScripts.length > 0) {
        console.log('📝 Added scripts:');
        missingScripts.forEach(script => console.log(`   - ${script}`));
      }
      
      if (missingDeps.length > 0) {
        console.log('\n📦 New dev dependencies to install:');
        missingDeps.forEach(dep => console.log(`   - ${dep}`));
        console.log('\n🚀 Run: npm install');
      }
    } else {
      console.log('✅ package.json already has all required scripts and dependencies!');
    }

  } catch (error) {
    console.error('❌ Error updating package.json:', error);
    process.exit(1);
  }
}

// Execute
const packageJsonPath = path.join(process.cwd(), 'package.json');
if (fs.existsSync(packageJsonPath)) {
  updatePackageJson(packageJsonPath);
} else {
  console.error('❌ package.json not found in current directory');
  process.exit(1);
}
