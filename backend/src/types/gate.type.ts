export interface GateCreatePurchaseRequest {
  client: {
    email: string;
  },
  purchase: {
    products: {
      name: string;
      price: number;
    }[];
    currency: string;
  },
  brand_id: string;
  success_redirect: string;
  failure_redirect: string;
}

export interface GatePurchaseResponse {
  type: string;
  id: string;
  created_on: number;
  updated_on: number;
  purchase: {
    currency: string;
    products: [
      {
        name: string;
        price: number;
        discount?: number;
        tax_percent?: number;
        category?: string;
        total_price_override?: number;
      }
    ],
    total: number;
  },
  status: string;
  [key: string]: any;
}

export interface GateS2SRequest {
  cardholder_name: string;
  card_number: string;
  expires: string;
  cvc: string;
  remote_ip: string;
  user_agent: string;
}

export interface GateS2SResponse {
  status: 'executed' | 'authorized' | 'pending' | 'error' | '3DS_required';
  Method?: 'GET' | 'POST';
  PaReq?: string;
  MD?: string;
  URL?: string;
  callback_url?: string;
  [key: string]: any;
}

export interface Gate3DSCallbackResponse {
  status: 'executed' | 'authorized' | 'pending' | 'error';
  [key: string]: any;
}