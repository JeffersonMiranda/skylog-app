import AsyncStorage from "@react-native-async-storage/async-storage";
import type { ThemeMode } from "../constants/colors";
import { THEME_STORAGE_KEY } from "../constants/storage";

export async function loadThemeMode(): Promise<ThemeMode> {
	const raw = await AsyncStorage.getItem(THEME_STORAGE_KEY);
	return raw === "light" ? "light" : "dark";
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
	await AsyncStorage.setItem(THEME_STORAGE_KEY, mode);
}
