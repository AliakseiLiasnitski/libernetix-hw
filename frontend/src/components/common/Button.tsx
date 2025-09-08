import React from "react";

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
  className?: string;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = "primary",
  className = "",
  disabled = false,
}) => {
  const baseClasses =
    "px-6 py-3 rounded-lg text-base font-semibold cursor-pointer transition-all min-w-30";

  const variantClasses = {
    primary:
      "bg-blue-500 text-white hover:bg-blue-600 hover:-translate-y-1 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed",
    secondary:
      "bg-gray-100 text-gray-700 border border-gray-200 hover:bg-gray-200 hover:border-gray-300 hover:-translate-y-1",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;
