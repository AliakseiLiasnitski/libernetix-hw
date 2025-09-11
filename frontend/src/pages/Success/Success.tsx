import { NavLink } from "react-router-dom";
import { SimplePage } from "../../components/SimplePage";

export const Success = () => {
  return (
    <SimplePage className="flex flex-col items-center gap-4">
      <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-200">
        <div className="text-green-500 text-4xl font-bold">✓</div>
      </div>
      <div className="mt-2 text-center">
        Your payment was successful.{" "}
        <NavLink className="link" to="/">
          Go back to create Intent
        </NavLink>
      </div>
    </SimplePage>
  );
};
