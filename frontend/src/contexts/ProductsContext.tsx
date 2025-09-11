import {
  createContext,
  ReactElement,
  useCallback,
  useContext,
  useState,
} from "react";
import { Product } from "../types/product.type";
import { Currency } from "../enums/currency";

export type ProductsContextType = {
  products: Product[];
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  addProduct: () => void;
  updateProduct: (
    id: number,
    field: keyof Product,
    value: string | number
  ) => void;
  removeProduct: (id: number) => void;
};

const ProductsContext = createContext<ProductsContextType | undefined>(
  undefined
);

export const ProductsProvider = ({
  children,
}: {
  children: React.ReactNode;
}): ReactElement => {
  const [products, setProducts] = useState<Product[]>([]);
  const [currency, setCurrency] = useState(Currency.EUR);

  const addProduct = useCallback(() => {
    const newProduct: Product = {
      id: products.length,
      name: "",
      price: 0,
    };
    setProducts([...products, newProduct]);
  }, [products]);

  const updateProduct = useCallback(
    (id: number, field: keyof Product, value: string | number) => {
      setProducts(
        products.map((product) =>
          product.id === id ? { ...product, [field]: value } : product
        )
      );
    },
    [products]
  );

  const removeProduct = useCallback(
    (id: number) => {
      setProducts(products.filter((product) => product.id !== id));
    },
    [products]
  );

  return (
    <ProductsContext.Provider
      value={{
        products: Array.from(products.values()),
        currency,
        setCurrency,
        addProduct,
        updateProduct,
        removeProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export const useProductsContext = (): ProductsContextType => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("ProductsContext must be used within a ProductsProvider");
  }
  return context;
};
