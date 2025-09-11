import React from "react";

interface InputProps<T> {
  label: string;
  value: T;
  onChange?: (value: T) => void;
  placeholder?: string;
  type?: "text" | "number" | "password";
  className?: string;
  disabled?: boolean;
}

export const Input = <T extends string | number>({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className = "",
  disabled = false,
}: InputProps<T>) => {
  return (
    <div className={`flex w-full flex-col mb-4 ${className}`}>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value as T) : undefined}
        placeholder={placeholder}
        disabled={disabled}
        className="px-4 py-3 border border-gray-200 rounded-lg text-base text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 transition placeholder-gray-400 hover:border-gray-300"
      />
    </div>
  );
};
