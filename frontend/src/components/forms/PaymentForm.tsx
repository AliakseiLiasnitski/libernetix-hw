import React, { useState } from "react";
import Input from "../common/Input";
import RadioButton from "../common/RadioButton";
import Button from "../common/Button";

interface PaymentData {
  amount: string;
  currency: string;
  paymentMethod: string;
  cardNumber: string;
  cardholderName: string;
  expirationDate: string;
  securityCode: string;
}

const PaymentForm: React.FC = () => {
  const [formData, setFormData] = useState<PaymentData>({
    amount: "5",
    currency: "EUR",
    paymentMethod: "S2S",
    cardNumber: "",
    cardholderName: "",
    expirationDate: "",
    securityCode: "",
  });

  const handleInputChange = (field: keyof PaymentData) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePaymentMethodChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      paymentMethod: value,
    }));
  };

  const handleSubmit = () => {
    console.log("Payment data:", formData);
    // Здесь будет логика обработки платежа
    alert("Payment form submitted!");
  };

  return (
    <div className="max-w-lg mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-100">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-8">
        Payment Form
      </h1>

      <form className="flex flex-col" onSubmit={(e) => e.preventDefault()}>
        <div className="flex gap-4 sm:flex-col sm:gap-0">
          <Input
            label="Amount"
            value={formData.amount}
            onChange={handleInputChange("amount")}
            type="number"
            className="flex-1"
          />
          <Input
            label="Currency"
            value={formData.currency}
            onChange={handleInputChange("currency")}
            className="flex-1"
          />
        </div>

        <div className="flex gap-6 sm:flex-col sm:gap-2 mb-2">
          <RadioButton
            name="paymentMethod"
            value="Payform"
            checked={formData.paymentMethod === "Payform"}
            onChange={handlePaymentMethodChange}
            label="Payform"
          />
          <RadioButton
            name="paymentMethod"
            value="S2S"
            checked={formData.paymentMethod === "S2S"}
            onChange={handlePaymentMethodChange}
            label="S2S"
          />
        </div>

        <Input
          label="Card Number"
          value={formData.cardNumber}
          onChange={handleInputChange("cardNumber")}
          placeholder="1234 5678 9012 3456"
        />

        <Input
          label="Cardholder Name"
          value={formData.cardholderName}
          onChange={handleInputChange("cardholderName")}
          placeholder="John Doe"
        />

        <div className="flex gap-4 sm:flex-col sm:gap-0">
          <Input
            label="Expiration Date"
            value={formData.expirationDate}
            onChange={handleInputChange("expirationDate")}
            placeholder="MM/YY"
            className="flex-1"
          />
          <Input
            label="Security Code"
            value={formData.securityCode}
            onChange={handleInputChange("securityCode")}
            type="password"
            placeholder="123"
            className="flex-1"
          />
        </div>

        <Button onClick={handleSubmit} className="w-full mt-4 py-4 text-lg">
          Pay
        </Button>
      </form>
    </div>
  );
};

export default PaymentForm;
