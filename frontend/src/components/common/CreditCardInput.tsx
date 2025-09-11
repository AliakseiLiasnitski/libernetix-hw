import React from "react";
import { IMaskInput } from "react-imask";
import { validatePaymentField } from "../../utils/validation/paymentValidation";

interface CreditCardInputProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: string;
}

export const CreditCardInput: React.FC<CreditCardInputProps> = ({
  label,
  value,
  onChange,
  placeholder = "1234 5678 9012 3456",
  className = "",
  disabled = false,
  error,
}) => {
  const baseClass =
    "px-4 py-3 border border-gray-200 rounded-lg text-base text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 transition placeholder-gray-400 hover:border-gray-300";

  const errorMessage = validatePaymentField("cardNumber", value);
  const showError = errorMessage && value.length === 19;

  return (
    <div className={`flex w-full flex-col mb-4 ${className}`}>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <IMaskInput
        mask="0000 0000 0000 0000"
        value={value}
        onAccept={(val) => onChange && onChange(val)}
        placeholder={placeholder}
        className={`${baseClass} ${showError ? "border-red-500" : ""}`}
        disabled={disabled}
      />
      {(showError || error) && (
        <span className="text-red-500 text-sm mt-1">
          {error || errorMessage}
        </span>
      )}
    </div>
  );
};
