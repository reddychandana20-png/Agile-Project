import { Before, After } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';

Before({ tags: '@api' }, async function (this: CustomWorld) {
  await this.initApi();
});

After({ tags: '@api' }, async function (this: CustomWorld) {
  await this.disposeApi();
});
