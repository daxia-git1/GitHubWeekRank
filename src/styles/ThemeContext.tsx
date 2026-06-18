import React, { createContext, useContext, useMemo } from "react";
import { ThemeConfig, RankAccent } from "./themes/types";
import { cyberTechTheme } from "./themes/cybertech";
import { themes } from "./themes";

interface ThemeContextValue {
  theme: ThemeConfig;
  getRankAccent: (rank: number) => RankAccent;
  getRankColor: (rank: number) => string;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  themeId: string;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  themeId,
  children,
}) => {
  const value = useMemo(() => {
    const theme = themes[themeId] ?? cyberTechTheme;
    return {
      theme,
      getRankAccent: (rank: number) =>
        theme.rankAccents[rank - 1] ?? theme.rankAccents[3],
      getRankColor: (rank: number) =>
        theme.rankColors[rank - 1] ?? theme.colors.blue,
    };
  }, [themeId]);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
};
