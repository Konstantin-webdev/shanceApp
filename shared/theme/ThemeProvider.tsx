import React, { createContext, useContext, useEffect } from "react";
import { Platform, StatusBar, useColorScheme } from "react-native";
import { useThemeStore } from "./useThemeStore";
import { lightColors, darkColors, ThemeColors } from "./colors";
import { spacing, radius, shadow } from "./tokens";
import { typography } from "./typography";

export type { ThemeColors } from "./colors";

type ThemeContextType = {
  theme: "light" | "dark";
  themePreference: "light" | "dark" | "auto";
  colors: ThemeColors;
  isDark: boolean;
  tokens: { spacing: typeof spacing; radius: typeof radius; shadow: typeof shadow };
  typography: typeof typography;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const systemTheme = useColorScheme();
  const { theme: themePreference } = useThemeStore();

  const currentTheme =
    themePreference === "auto" ? systemTheme || "light" : themePreference;
  const isDark = currentTheme === "dark";
  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    if (Platform.OS === "android") {
      StatusBar.setBackgroundColor(colors.background);
      StatusBar.setTranslucent(false);
    }
    StatusBar.setBarStyle(isDark ? "light-content" : "dark-content");
  }, [isDark, colors.background]);

  const contextValue: ThemeContextType = {
    theme: currentTheme,
    themePreference,
    colors,
    isDark,
    tokens: { spacing, radius, shadow },
    typography,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
