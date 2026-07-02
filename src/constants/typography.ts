export const fonts = {
	regular: "Inter_400Regular",
	semiBold: "Inter_600SemiBold",
	bold: "Inter_700Bold",
	black: "Inter_900Black",
} as const;

export const typography = {
	h1: { fontSize: 24, fontFamily: fonts.black },
	h2: { fontSize: 18, fontFamily: fonts.bold },
	displayHuge: { fontSize: 36, fontFamily: fonts.black },
	displayMetric: { fontSize: 16, fontFamily: fonts.bold },
	bodyRegular: { fontSize: 14, fontFamily: fonts.regular },
	bodyMuted: { fontSize: 12, fontFamily: fonts.regular },
	bodyItalic: {
		fontSize: 14,
		fontFamily: fonts.regular,
		fontStyle: "italic" as const,
	},
} as const;
