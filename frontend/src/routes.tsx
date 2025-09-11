import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Success } from "./pages/Success";
import { Failure } from "./pages/Failure";
import { Intent } from "./pages/Intent";
import { PaymentForm } from "./pages/PaymentForm";

export const getRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intent />} />
        <Route path="/payment/:intentId" element={<PaymentForm />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />
      </Routes>
    </BrowserRouter>
  );
};
