import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { request } from '@playwright/test';
import type {
  Page,
  Browser,
  BrowserContext,
  APIRequestContext,
  APIResponse
} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import { ENV_CONFIG, type EnvName } from '../config/env.config';

export class CustomWorld extends World {
  // UI
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;

  // ENV
  env: EnvName;

  // API
  api?: APIRequestContext;
  lastResponse?: APIResponse;
  lastJson?: unknown;

  private _loginPage?: LoginPage;

  constructor(options: IWorldOptions) {
    super(options);

    // Support both local VS Code and ADO variable naming
    const runtimeEnv =
      (process.env.TEST_ENV ?? process.env.ENV ?? 'qa') as EnvName;

    this.env = runtimeEnv;
  }

  /** Call from hooks after you create a new page */
  setPage(page: Page) {
    this.page = page;
    this._loginPage = undefined; // reset POM binding
  }

  get loginPage(): LoginPage {
    if (!this.page) throw new Error('World.page not initialized. Create page in Before hook.');
    if (!this._loginPage) this._loginPage = new LoginPage(this.page);
    return this._loginPage;
  }

  /** Call from API hooks (for @api scenarios) */
  async initApi(): Promise<void> {
    const apiBaseUrl = ENV_CONFIG[this.env].apiBaseUrl;
    const token = process.env.API_TOKEN;

    if (!token) {
      throw new Error('API_TOKEN missing. Set it in VS Code launch.json or ADO variables.');
    }

    this.api = await request.newContext({
      baseURL: apiBaseUrl,
      extraHTTPHeaders: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
  }

  async disposeApi(): Promise<void> {
    await this.api?.dispose();
    this.api = undefined;
  }
}

setWorldConstructor(CustomWorld);
