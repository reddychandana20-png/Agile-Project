export type InventoryCreateRequest = {
  productId: string;
  storeId: string;
  quantity: number;
  reservedQty?: number;
};

export type InventoryUpdateRequest = {
  quantity?: number;
  reservedQty?: number;
};

export type InventoryResponse = {
  productId: string;
  storeId: string;
  quantity: number;
  reservedQty: number;
  lastUpdated: string; // ISO string
};
