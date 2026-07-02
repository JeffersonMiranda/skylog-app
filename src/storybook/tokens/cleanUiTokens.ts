import { Platform, StyleSheet } from "react-native";

export const cleanUiTokens = {
	background: "#F7F8FA",
	surface: "#FFFFFF",
	surfaceMuted: "#F0F2F5",
	textPrimary: "#1A1D23",
	textSecondary: "#6B7280",
	spacingSm: 8,
	spacingMd: 16,
	spacingLg: 24,
	radiusCard: 16,
	radiusPill: 12,
	segmentGreenBg: "#E8F5E9",
	segmentGreenFg: "#2E7D32",
	segmentYellowBg: "#FFF8E1",
	segmentYellowFg: "#F9A825",
	segmentPurpleBg: "#F3E5F5",
	segmentPurpleFg: "#7B1FA2",
	fontRegular: "Inter_400Regular",
	fontSemiBold: "Inter_600SemiBold",
	fontBold: "Inter_700Bold",
} as const;

export const cleanUiShadow = Platform.select({
	ios: {
		shadowColor: "#000",
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.06,
		shadowRadius: 8,
	},
	android: { elevation: 2 },
	default: {},
});

export const cleanUiStyles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: cleanUiTokens.background,
	},
	card: {
		backgroundColor: cleanUiTokens.surfaceMuted,
		borderRadius: cleanUiTokens.radiusCard,
		padding: cleanUiTokens.spacingLg,
		...cleanUiShadow,
	},
	title: {
		fontFamily: cleanUiTokens.fontBold,
		fontSize: 17,
		color: cleanUiTokens.textPrimary,
	},
	subtitle: {
		fontFamily: cleanUiTokens.fontRegular,
		fontSize: 14,
		color: cleanUiTokens.textSecondary,
		marginTop: 6,
	},
	meta: {
		fontFamily: cleanUiTokens.fontRegular,
		fontSize: 13,
		color: cleanUiTokens.textSecondary,
		marginTop: 4,
	},
});
