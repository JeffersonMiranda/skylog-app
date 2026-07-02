import { Platform, StyleSheet } from "react-native";

export const altocumulusTokens = {
	primaryAccent: "#0052FF",
	secondaryAccent: "#00D4FF",
	background: "#F4F7FA",
	surface: "#FFFFFF",
	textMain: "#0A1128",
	textMuted: "#64748B",
	spacingSm: 8,
	spacingMd: 16,
	spacingLg: 24,
	radiusCard: 16,
	radiusPill: 12,
	segmentGreenBg: "#E8F8EF",
	segmentGreenFg: "#15803D",
	segmentYellowBg: "#FFF4E5",
	segmentYellowFg: "#C2410C",
	segmentPurpleBg: "#F3E8FF",
	segmentPurpleFg: "#7E22CE",
	fontRegular: "PlusJakartaSans_400Regular",
	fontSemiBold: "PlusJakartaSans_600SemiBold",
	fontBold: "PlusJakartaSans_700Bold",
} as const;

export const altocumulusShadow = Platform.select({
	ios: {
		shadowColor: "#0A1128",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.06,
		shadowRadius: 10,
	},
	android: { elevation: 3 },
	default: {},
});

export const altocumulusStyles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: altocumulusTokens.background,
	},
	card: {
		backgroundColor: altocumulusTokens.surface,
		borderRadius: altocumulusTokens.radiusCard,
		padding: altocumulusTokens.spacingLg,
		...altocumulusShadow,
	},
	title: {
		fontFamily: altocumulusTokens.fontBold,
		fontSize: 17,
		color: altocumulusTokens.textMain,
	},
	subtitle: {
		fontFamily: altocumulusTokens.fontRegular,
		fontSize: 14,
		color: altocumulusTokens.textMuted,
		marginTop: 6,
	},
	meta: {
		fontFamily: altocumulusTokens.fontRegular,
		fontSize: 13,
		color: altocumulusTokens.textMuted,
		marginTop: 4,
	},
});
