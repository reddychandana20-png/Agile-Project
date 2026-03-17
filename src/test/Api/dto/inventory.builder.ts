import type { InventoryCreateRequest } from './inventory.dto';

export class InventoryBuilder {
  private req: InventoryCreateRequest = {
    productId: `P-${Date.now()}`,
    storeId: '1001',
    quantity: 10,
    reservedQty: 0
  };

  withProductId(productId: string) {
    this.req.productId = productId;
    return this;
  }

  withStoreId(storeId: string) {
    this.req.storeId = storeId;
    return this;
  }

  withQuantity(quantity: number) {
    this.req.quantity = quantity;
    return this;
  }

  withReservedQty(reservedQty: number) {
    this.req.reservedQty = reservedQty;
    return this;
  }

  build(): InventoryCreateRequest {
    return { ...this.req };
  }
}
