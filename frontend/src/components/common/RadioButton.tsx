import React from "react";

interface RadioButtonProps {
  name: string;
  value: string;
  checked: boolean;
  onChange?: (value: string) => void;
  label: string;
  className?: string;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  name,
  value,
  checked,
  onChange,
  label,
  className = "",
}) => {
  return (
    <div className={`flex items-center mb-4 ${className}`}>
      <input
        type="radio"
        id={`${name}-${value}`}
        name={name}
        value={value}
        checked={checked}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-5 h-5 mr-3 cursor-pointer"
      />
      <label
        htmlFor={`${name}-${value}`}
        className="text-base text-gray-700 cursor-pointer select-none"
      >
        {label}
      </label>
    </div>
  );
};
