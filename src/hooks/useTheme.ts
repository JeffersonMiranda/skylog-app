import { createContext, useContext } from "react";
import type { ColorPalette, ThemeMode } from "../constants/colors";

interface ThemeContextValue {
	mode: ThemeMode;
	isDark: boolean;
	colors: ColorPalette;
	toggleTheme: () => void;
	setTheme: (mode: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
	const context = useContext(ThemeContext);
	if (!context) {
		throw new Error("useTheme must be used within ThemeProvider");
	}
	return context;
}
