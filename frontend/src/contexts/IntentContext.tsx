import { createContext, ReactElement, useContext, useState } from "react";
import { IntentEntity } from "../types/intent.type";

export type IntentContextType = {
  intent: IntentEntity | null;
  setIntent: (intent: IntentEntity | null) => void;
};

const IntentContext = createContext<IntentContextType | undefined>(undefined);

export const IntentProvider = ({
  children,
}: {
  children: React.ReactNode;
}): ReactElement => {
  const [intent, setIntent] = useState<IntentEntity | null>(null);

  return (
    <IntentContext.Provider value={{ intent, setIntent }}>
      {children}
    </IntentContext.Provider>
  );
};

export const useIntentContext = (): IntentContextType => {
  const context = useContext(IntentContext);
  if (!context) {
    throw new Error("IntentContext must be used within a IntentProvider");
  }
  return context;
};
