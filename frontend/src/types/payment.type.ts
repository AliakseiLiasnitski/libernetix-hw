import { PaymentMethod } from "../enums/paymentMethod";

export interface Payment {
  paymentMethod: PaymentMethod;
  cardNumber: string;
  cardholderName: string;
  expirationDate: string;
  securityCode: string;
}
