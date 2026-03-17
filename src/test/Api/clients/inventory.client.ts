import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { InventoryCreateRequest, InventoryUpdateRequest } from '../dto/inventory.dto';

export class InventoryClient {
  constructor(private readonly api: APIRequestContext) {}

  getInventory(productId: string): Promise<APIResponse> {
    return this.api.get(`/inventory/${encodeURIComponent(productId)}`);
  }

  createInventory(payload: InventoryCreateRequest): Promise<APIResponse> {
    return this.api.post(`/inventory`, { data: payload });
  }

  updateInventory(productId: string, payload: InventoryUpdateRequest): Promise<APIResponse> {
    return this.api.put(`/inventory/${encodeURIComponent(productId)}`, { data: payload });
  }
}
