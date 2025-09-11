import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SimplePage } from "../../components/SimplePage";
import { Input, Button } from "../../components/common";
import { ProductList } from "../../components/intent/ProductList";
import { useProductsContext } from "../../contexts/ProductsContext";
import { useIntentContext } from "../../contexts/IntentContext";
import { createIntent } from "../../repositories/payment-api/createIntent";

export const Intent = () => {
  const { products, currency } = useProductsContext();
  const { setIntent } = useIntentContext();

  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleCreateIntent = useCallback(async () => {
    const invalidProducts = products.filter((p) => !p.name.trim() || !p.price);

    if (invalidProducts.length > 0) {
      setErrorMessage("Please fill name and price for all products");
      return;
    }

    setPending(true);
    try {
      const intent = await createIntent({
        client: { email },
        currency,
        purchase: products.map((product) => ({
          name: product.name,
          price: product.price,
        })),
      });

      setIntent(intent);
      navigate(`/payment/${intent.id}`);
    } catch (error: unknown) {
      setErrorMessage((error as Error).message || "Something went wrong.");
    }
    setPending(false);
  }, [navigate, products, currency, email]);

  const total = products.reduce(
    (acc, product) => acc + Number(product.price),
    0
  );

  const isFormValid = email.trim() && total > 0;

  return (
    <SimplePage>
      <h1 className="text-3xl font-bold text-gray-900 text-center mb-8">
        Create Payment Intent
      </h1>
      <ProductList />
      <div className="mt-6">
        <div className="text-sm font-bold mb-4">
          Total: {total} {currency}
        </div>
        <Input
          label="Email"
          value={email}
          onChange={setEmail}
          placeholder="Enter your email"
        />
      </div>
      <div className="h-3">
        {errorMessage && <div className="text-red-500">{errorMessage}</div>}
      </div>
      <div className="mt-8 flex justify-center">
        <Button onClick={handleCreateIntent} disabled={!isFormValid || pending}>
          {pending ? "Creating Intent..." : "Create Intent"}
        </Button>
      </div>
    </SimplePage>
  );
};
