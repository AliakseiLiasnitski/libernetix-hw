import { PaymentMethod } from '../enums/payment-method';

export interface ExecuteIntentParams {
  paymentMethod: PaymentMethod;
  cardholderName: string;
  cardNumber: string;
  expires: string;
  cvc: string;
  remoteIp: string;
  userAgent: string;
}