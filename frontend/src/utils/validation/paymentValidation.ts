import valid from "card-validator";
import { Payment } from "../../types/payment.type";

export const validatePaymentField = (field: keyof Payment, value: string): string => {
  switch (field) {
    case "cardNumber": {
      const result = valid.number(value);
      return result.isValid ? "" : "Invalid card number";
    }
    case "cardholderName": {
      return value.trim().length >= 2 ? "" : "Invalid cardholder name";
    }
    case "expirationDate": {
      const result = valid.expirationDate(value);
      return result.isValid ? "" : "Invalid expiration date";
    }
    case "securityCode": {
      const result = valid.cvv(value);
      return result.isValid ? "" : "Invalid CVC";
    }
    default:
      return "";
  }
};
