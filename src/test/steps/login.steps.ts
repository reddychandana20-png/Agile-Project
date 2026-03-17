import { When, Then, Given } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '@support/world';

Given('user clicks sign in', async function (this: CustomWorld) {
  await this.loginPage.clickSignIn();
});

Then(
  'user provides user name {string} and password {string}',
  async function (this: CustomWorld, username: string, password: string) {
    await this.loginPage.login(username, password);
  }
);

Then(
  'verify username in dashboard {string}',
  async function (this: CustomWorld, expectedName: string) {
    const dashText = await this.loginPage.getDashboardNameText();
    expect(dashText).toContain(expectedName);
  }
);
