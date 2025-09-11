import { NavLink } from "react-router-dom";
import { SimplePage } from "../../components/SimplePage";

export const Failure = () => {
  return (
    <SimplePage className="flex flex-col items-center gap-4">
      <div className="w-20 h-20 flex items-center justify-center rounded-full bg-red-200">
        <div className="text-red-500 text-4xl font-bold">x</div>
      </div>
      <div className="mt-2 text-center">
        Your payment was failed.{" "}
        <NavLink className="text-blue-500" to="/">
          Go back to create Intent
        </NavLink>
      </div>
    </SimplePage>
  );
};
