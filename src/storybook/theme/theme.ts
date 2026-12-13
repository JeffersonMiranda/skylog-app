export const theme = {
	themeName: "Stratosphere Blue - Adaptive Tactical UI",
	version: "1.1.0",
	typography: {
		fontFamily: "Inter",
		weights: {
			regular: "Inter_400Regular",
			medium: "Inter_500Medium",
			semiBold: "Inter_600SemiBold",
			bold: "Inter_700Bold",
			heavy: "Inter_900Black",
		},
		sizes: {
			h1: 24,
			h2: 20,
			bodyLarge: 16,
			bodyMain: 14,
			bodySmall: 12,
			caption: 11,
		},
	},
	colors: {
		background: "#0A0E17",
		surface: "#131A26",
		border: "#202B3E",
		text: {
			main: "#FFFFFF",
			muted: "#8A99AD",
			inverse: "#0A0E17",
		},
		brand: {
			primary: "#00E5FF",
			secondary: "#0052FF",
			accentLight: "rgba(0, 229, 255, 0.08)",
		},
		contextualPills: {
			aircraft: {
				bg: "rgba(46, 125, 50, 0.15)",
				text: "#81C784",
				icon: "#4CAF50",
			},
			equipment: {
				bg: "rgba(230, 81, 0, 0.15)",
				text: "#FFB74D",
				icon: "#FF9800",
			},
			weather: {
				bg: "rgba(74, 20, 140, 0.15)",
				text: "#BA68C8",
				icon: "#9C27B0",
			},
		},
	},
	layout: {
		borderRadius: {
			largeCard: 24,
			mediumCard: 16,
			pillButton: 12,
			avatar: 50,
		},
		padding: {
			screen: 20,
			cardInternal: 16,
			rowInternal: 12,
		},
		shadows: {
			soft: {
				shadowColor: "#000000",
				shadowOffset: { width: 0, height: 4 },
				shadowOpacity: 0.2,
				shadowRadius: 12,
				elevation: 2,
			},
			medium: {
				shadowColor: "#00E5FF",
				shadowOffset: { width: 0, height: 6 },
				shadowOpacity: 0.1,
				shadowRadius: 16,
				elevation: 4,
			},
		},
	},
} as const;

export type AppTheme = typeof theme;
