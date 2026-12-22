import { createContext, useState } from "react";

export const FontContext = createContext();

export function FontProvider({ children }) {
  const [fontSize, setFontSize] = useState("16px");

  return (
    <FontContext.Provider value={{ fontSize, setFontSize }}>
      <div className="app" style={{ fontSize }}>
        {children}
      </div>
    </FontContext.Provider>
  );
}
