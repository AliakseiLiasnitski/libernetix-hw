import { getRoutes } from "./routes";
import { ProductsProvider } from "./contexts/ProductsContext";
import { IntentProvider } from "./contexts/IntentContext";

function App() {
  return (
    <ProductsProvider>
      <IntentProvider>{getRoutes()}</IntentProvider>
    </ProductsProvider>
  );
}

export default App;
