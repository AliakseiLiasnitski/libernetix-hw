import { Select, Button } from "../common";
import { ProductListItem } from "./ProductListItem";
import { useProductsContext } from "../../contexts/ProductsContext";
import { CURRENCIES } from "../../constants";

export const ProductList = () => {
  const {
    products,
    currency,
    setCurrency,
    addProduct,
    updateProduct,
    removeProduct,
  } = useProductsContext();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Products</h2>
        <div className="flex gap-2">
          <Select
            value={currency}
            onChange={setCurrency}
            className="w-[100px]"
            options={CURRENCIES}
          />
          <Button onClick={addProduct} size="sm">
            <span className="text-xl">+</span>
          </Button>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          <p>No products added yet. Click "Add Product" to get started.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {products.map((product) => (
            <ProductListItem
              key={product.id}
              product={product}
              updateProduct={updateProduct}
              removeProduct={removeProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
};
