import {
	useCallback,
	useEffect,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import { getColors, type ThemeMode } from "../constants/colors";
import { ThemeContext } from "../hooks/useTheme";
import { loadThemeMode, saveThemeMode } from "../services/themeStorage";

interface Props {
	children: ReactNode;
}

export function ThemeProvider({ children }: Props) {
	const [mode, setMode] = useState<ThemeMode>("dark");
	const [isHydrated, setIsHydrated] = useState(false);

	useEffect(() => {
		loadThemeMode().then((stored) => {
			setMode(stored);
			setIsHydrated(true);
		});
	}, []);

	useEffect(() => {
		if (isHydrated) saveThemeMode(mode);
	}, [mode, isHydrated]);

	const toggleTheme = useCallback(() => {
		setMode((current) => (current === "dark" ? "light" : "dark"));
	}, []);

	const setTheme = useCallback((next: ThemeMode) => {
		setMode(next);
	}, []);

	const value = useMemo(
		() => ({
			mode,
			isDark: mode === "dark",
			colors: getColors(mode),
			toggleTheme,
			setTheme,
		}),
		[mode, toggleTheme, setTheme],
	);

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
}
