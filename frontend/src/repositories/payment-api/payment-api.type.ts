import { Currency } from '../../enums/currency';
import { PaymentMethod } from '../../enums/paymentMethod';

export interface CreateIntentData {
  client: {
    email: string;
  };
  currency: Currency;
  purchase: {
    name: string;
    price: number;
  }[];
}

export interface IntentEntity {
  type: string;
  id: string;
  created_on: number;
  updated_on: number;
  purchase: {
    currency: string;
    products: {
      name: string;
      price: number;
      discount?: number;
      tax_percent?: string;
      category?: string;
      total_price_override?: number | null;
    }[];
    total: number;
  };
  status: string;
  direct_post_url: string;
}

export interface ExecuteIntentData {
  paymentMethod: PaymentMethod;
  cardNumber: string;
  expirationDate: string;
  securityCode: string;
  cardholderName: string;
  directPostUrl: string;
}

export interface ExecuteIntentResponse {
  status: string;
}