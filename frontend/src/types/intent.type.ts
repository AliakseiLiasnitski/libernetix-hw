export interface ProductEntity {
  name: string;
  price: number;
  discount?: number;
  taxPercent?: string;
  category?: string;
  totalPriceOverride?: number | null;
}
export interface PurchaseEntity {
  currency: string;
  products: ProductEntity[];
  total: number;
}

export interface IntentEntity {
  type: string;
  id: string;
  createdOn: number;
  updatedOn: number;
  purchase: PurchaseEntity;
  status: string;
  directPostUrl: string;
}