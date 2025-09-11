import { Product } from "../../types/product.type";
import { Input, Button } from "../common";

export const ProductListItem = ({
  product,
  updateProduct,
  removeProduct,
}: {
  product: Product;
  updateProduct: (
    id: number,
    field: keyof Product,
    value: string | number
  ) => void;
  removeProduct: (id: number) => void;
}) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
      <div className="flex items-center gap-4">
        <Input
          label="Product Name"
          type="text"
          value={product.name}
          onChange={(value) => updateProduct(product.id, "name", value)}
          placeholder="Enter product name"
        />
        <Input
          label="Price"
          type="number"
          value={product.price}
          onChange={(value) => updateProduct(product.id, "price", value)}
          placeholder="0.00"
        />
        <div className="flex gap-2">
          <Button onClick={() => removeProduct(product.id)} size="sm">
            <span className="text-xl">✕</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
