import React from "react";

interface InputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "number" | "password";
  className?: string;
}

const Input: React.FC<InputProps> = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  className = "",
}) => {
  return (
    <div className={`flex flex-col mb-4 ${className}`}>
      <label className="text-sm font-medium text-gray-700 mb-2">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="px-4 py-3 border border-gray-200 rounded-lg text-base text-gray-700 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 transition placeholder-gray-400 hover:border-gray-300"
      />
    </div>
  );
};

export default Input;
