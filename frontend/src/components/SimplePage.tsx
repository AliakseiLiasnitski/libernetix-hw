import { ReactNode } from "react";

export const SimplePage = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
          {children}
        </div>
      </div>
    </div>
  );
};
