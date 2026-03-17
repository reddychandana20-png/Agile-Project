import { Given } from '@cucumber/cucumber';
import { CustomWorld } from '@support/world';
import { ENV_CONFIG } from '../config/env.config';

Given('Provide the url', async function (this: CustomWorld) {
  await this.loginPage.goto(ENV_CONFIG[this.env].baseUrl);
});
