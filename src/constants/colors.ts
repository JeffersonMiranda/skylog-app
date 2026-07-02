export const darkColors = {
	backgroundPrimary: "#0A0E17",
	backgroundCard: "#131A26",
	borderSubtle: "#202B3E",
	textPrimary: "#FFFFFF",
	textSecondary: "#8A99AD",
	actionPrimary: "#00E5FF",
	actionDestructive: "#FF5252",
	textOnPrimary: "#0A0E17",
	badgeVerifiedBg: "#0D2B1A",
	badgeUnverifiedBg: "#2B0D0D",
} as const;

export const lightColors = {
	backgroundPrimary: "#F0F2F5",
	backgroundCard: "#FFFFFF",
	borderSubtle: "#E4E4E7",
	textPrimary: "#0A0E17",
	textSecondary: "#6B7280",
	actionPrimary: "#00B8D4",
	actionDestructive: "#FF5252",
	textOnPrimary: "#0A0E17",
	badgeVerifiedBg: "#E0F7FA",
	badgeUnverifiedBg: "#FFEBEE",
} as const;

export type ColorPalette = typeof darkColors;
export type ThemeMode = "dark" | "light";

export const colors = darkColors;

export function getColors(mode: ThemeMode): ColorPalette {
	return mode === "dark" ? darkColors : lightColors;
}
