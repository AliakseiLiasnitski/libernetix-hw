import { IntentEntity } from "../../types/intent.type";
import { IntentEntity as IntentEntityApiType } from "./payment-api.type";

export const mapIntentEntityApiToIntentEntity = (intentEntityApi: IntentEntityApiType): IntentEntity => {
  return {
    id: intentEntityApi.id,
    type: intentEntityApi.type,
    createdOn: intentEntityApi.created_on,
    updatedOn: intentEntityApi.updated_on,
    purchase: {
      currency: intentEntityApi.purchase.currency,
      total: intentEntityApi.purchase.total,
      products: intentEntityApi.purchase.products.map((product) => ({
        name: product.name,
        price: product.price,
        discount: product.discount,
        taxPercent: product.tax_percent,
        category: product.category,
        totalPriceOverride: product.total_price_override,
      })),
    },
    status: intentEntityApi.status,
    directPostUrl: intentEntityApi.direct_post_url,
  };
};