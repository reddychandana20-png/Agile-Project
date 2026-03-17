import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import type { CustomWorld } from '@support/world';

import { InventoryClient } from '../../api/clients/inventory.client';
import { InventoryBuilder } from '../../api/dto/inventory.builder';
import type { InventoryResponse } from '../../api/dto/inventory.dto';

let client: InventoryClient;

Given('Inventory API client is ready', async function (this: CustomWorld) {
  if (!this.api) {
    throw new Error('API context not initialized. Make sure scenario has @api tag and API hooks call initApi().');
  }
  client = new InventoryClient(this.api);
});

When(
  'I GET inventory for product {string}',
  async function (this: CustomWorld, productId: string) {
    this.lastResponse = await client.getInventory(productId);

    // Some APIs return empty body for 404; handle safely
    this.lastJson = await this.lastResponse.json().catch(() => undefined);
  }
);

When(
  'I create inventory for store {string} with quantity {int}',
  async function (this: CustomWorld, storeId: string, quantity: number) {
    const payload = new InventoryBuilder()
      .withStoreId(storeId)
      .withQuantity(quantity)
      .build();

    this.lastResponse = await client.createInventory(payload);
    this.lastJson = await this.lastResponse.json();
  }
);

When(
  'I update inventory for product {string} to quantity {int}',
  async function (this: CustomWorld, productId: string, quantity: number) {
    this.lastResponse = await client.updateInventory(productId, { quantity });
    this.lastJson = await this.lastResponse.json();
  }
);

Then(
  'API status should be {int}',
  async function (this: CustomWorld, status: number) {
    expect(this.lastResponse, 'No response captured').toBeTruthy();
    expect(this.lastResponse!.status()).toBe(status);
  }
);

Then(
  'response inventory should have quantity {int}',
  async function (this: CustomWorld, expectedQty: number) {
    const body = this.lastJson as InventoryResponse;
    expect(body).toBeTruthy();
    expect(body.quantity).toBe(expectedQty);
  }
);
