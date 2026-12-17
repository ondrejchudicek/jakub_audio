import { createContext, useContext } from "react";

export const IsMobileContext = createContext<boolean | null>(null);

export function useIsMobileContext() {
  const context = useContext(IsMobileContext);

  if (context === null) {
    throw new Error(
      "useIsMobileContext must be used in useIsMobileContext.Provider",
    );
  }

  return context;
}
