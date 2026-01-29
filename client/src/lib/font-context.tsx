import { createContext, useContext, useEffect, useState } from "react";

export type FontFamily = "sans" | "serif" | "mono";

interface FontContextType {
  font: FontFamily;
  setFont: (font: FontFamily) => void;
  fontClassName: string;
}

const FontContext = createContext<FontContextType | undefined>(undefined);

const fontClassMap: Record<FontFamily, string> = {
  sans: "font-sans-app",
  serif: "font-serif-app", 
  mono: "font-mono-app",
};

export function FontProvider({ children }: { children: React.ReactNode }) {
  const [font, setFontState] = useState<FontFamily>(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("dictionary-font") as FontFamily;
      if (stored && ["sans", "serif", "mono"].includes(stored)) return stored;
    }
    return "sans";
  });

  useEffect(() => {
    localStorage.setItem("dictionary-font", font);
  }, [font]);

  const setFont = (newFont: FontFamily) => {
    setFontState(newFont);
  };

  const fontClassName = fontClassMap[font];

  return (
    <FontContext.Provider value={{ font, setFont, fontClassName }}>
      {children}
    </FontContext.Provider>
  );
}

export function useFont() {
  const context = useContext(FontContext);
  if (!context) {
    throw new Error("useFont must be used within a FontProvider");
  }
  return context;
}
