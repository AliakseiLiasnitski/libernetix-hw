import React from "react";
import { IMaskInput } from "react-imask";
import { validatePaymentField } from "../../utils/validation/paymentValidation";

interface CardCvcInputProps {
  label: string;
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  error?: string;
}

export const CardCvcInput: React.FC<CardCvcInputProps> = ({
  label,
  value,
  onChange,
  placeholder = "CVC",
  className = "",
  disabled = false,
  error,
}) => {
  const baseClass =
    "px-4 py-3 border border-gray-200 rounded-lg text-base text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 transition placeholder-gray-400 hover:border-gray-300";

  const errorMessage = validatePaymentField("securityCode", value);
  const showError = errorMessage && value.length === 3;

  return (
    <div className={`flex w-full flex-col mb-4 ${className}`}>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <IMaskInput
        mask="000"
        value={value}
        onAccept={(val) => onChange && onChange(val)}
        placeholder={placeholder}
        className={`${baseClass} ${showError ? "border-red-500" : ""}`}
        disabled={disabled}
        type="password"
      />
      {(showError || error) && (
        <span className="text-red-500 text-sm mt-1">
          {error || errorMessage}
        </span>
      )}
    </div>
  );
};
