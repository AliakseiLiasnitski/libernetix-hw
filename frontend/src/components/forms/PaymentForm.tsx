import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Payment } from "../../types/payment.type";
import { IntentEntity } from "../../types/intent.type";
import {
  Input,
  RadioButton,
  Button,
  CreditCardInput,
  CardExpiryInput,
  CardCvcInput,
} from "../common";
import { PaymentMethod } from "../../enums/paymentMethod";
import { validatePaymentField } from "../../utils/validation/paymentValidation";
import { executeIntent } from "../../repositories/payment-api/executeIntent";

const handle3DSRedirect = (response: any) => {
  if (response.status !== "3DS_required") return;

  const { Method, PaReq, MD, URL, callback_url } = response;

  const form = document.createElement("form");
  form.method = Method || "POST";
  form.action = URL;
  form.style.display = "none";

  const paReqInput = document.createElement("input");
  paReqInput.type = "hidden";
  paReqInput.name = "PaReq";
  paReqInput.value = PaReq;
  form.appendChild(paReqInput);

  if (MD) {
    const mdInput = document.createElement("input");
    mdInput.type = "hidden";
    mdInput.name = "MD";
    mdInput.value = MD;
    form.appendChild(mdInput);
  }

  const termUrlInput = document.createElement("input");
  termUrlInput.type = "hidden";
  termUrlInput.name = "TermUrl";
  // Force HTTPS for 3DS callback
  const origin = window.location.origin.replace("http://", "https://");
  termUrlInput.value = `${origin}/intent/3ds-callback?callback_url=${encodeURIComponent(
    callback_url
  )}`;
  form.appendChild(termUrlInput);

  document.body.appendChild(form);
  form.submit();
};

interface PaymentFormProps {
  intent: IntentEntity;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({ intent }) => {
  const navigate = useNavigate();

  const [pending, setPending] = useState(false);
  const [formData, setFormData] = useState<Payment>({
    paymentMethod: PaymentMethod.S2S,
    cardNumber: "",
    cardholderName: "",
    expirationDate: "",
    securityCode: "",
  });

  const [errors, setErrors] = useState<
    Record<keyof Omit<Payment, "paymentMethod"> | "form", string>
  >({
    cardNumber: "",
    cardholderName: "",
    expirationDate: "",
    securityCode: "",
    form: "",
  });

  const handleInputChange = (field: keyof Payment) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (field !== "paymentMethod" && errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const handleSubmit = useCallback(async () => {
    const currentErrors = {
      ...errors,
      cardNumber: validatePaymentField("cardNumber", formData.cardNumber),
      cardholderName: validatePaymentField(
        "cardholderName",
        formData.cardholderName
      ),
      expirationDate: validatePaymentField(
        "expirationDate",
        formData.expirationDate
      ),
      securityCode: validatePaymentField("securityCode", formData.securityCode),
    };
    const hasErrors = Object.values(currentErrors).some(
      (error) => error !== ""
    );
    if (hasErrors) {
      setErrors(currentErrors);
      return;
    }

    setPending(true);
    try {
      const res = await executeIntent({
        paymentMethod: formData.paymentMethod,
        cardNumber: formData.cardNumber,
        expirationDate: formData.expirationDate,
        securityCode: formData.securityCode,
        cardholderName: formData.cardholderName,
        directPostUrl: intent.directPostUrl,
      });

      if (res.status === "executed") {
        navigate("/success");
      } else if (res.status === "3DS_required") {
        handle3DSRedirect(res);
      } else {
        navigate("/failure");
      }
    } catch (error) {
      setErrors({ ...errors, form: "Something went wrong." });
    } finally {
      setPending(false);
    }
  }, [formData]);

  return (
    <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
      <div className="flex gap-4">
        <Input
          label="Amount"
          value={intent.purchase.total}
          type="number"
          className="flex-1"
          disabled
        />
        <Input
          label="Currency"
          value={intent.purchase.currency}
          className="flex-1"
          disabled
        />
      </div>

      <RadioButton
        name="paymentMethod"
        value="S2S"
        checked={true}
        label="S2S"
      />

      <CreditCardInput
        label="Card Number"
        value={formData.cardNumber}
        onChange={handleInputChange("cardNumber")}
        error={errors.cardNumber}
      />

      <Input
        label="Cardholder Name"
        value={formData.cardholderName}
        onChange={handleInputChange("cardholderName")}
        placeholder="John Doe"
      />

      <div className="flex gap-4">
        <CardExpiryInput
          label="Expiration Date"
          value={formData.expirationDate}
          onChange={handleInputChange("expirationDate")}
          error={errors.expirationDate}
        />
        <CardCvcInput
          label="Security Code"
          value={formData.securityCode}
          onChange={handleInputChange("securityCode")}
          error={errors.securityCode}
        />
      </div>

      <div className="h-3">
        {errors.form && <div className="text-red-500">{errors.form}</div>}
      </div>

      <Button
        onClick={handleSubmit}
        className="w-full mt-4 py-4 text-lg"
        disabled={pending}
      >
        {pending ? "Paying..." : "Pay"}
      </Button>
    </form>
  );
};
