import { Platform, StyleSheet, type ViewStyle } from "react-native";
import { theme } from "./theme";

const { typography, colors, layout } = theme;

export const fonts = typography.weights;
export const fontSizes = typography.sizes;

export function getSoftShadow(): ViewStyle {
	return Platform.select({
		ios: {
			shadowColor: layout.shadows.soft.shadowColor,
			shadowOffset: layout.shadows.soft.shadowOffset,
			shadowOpacity: layout.shadows.soft.shadowOpacity,
			shadowRadius: layout.shadows.soft.shadowRadius,
		},
		android: { elevation: layout.shadows.soft.elevation },
		default: {},
	}) as ViewStyle;
}

export function getMediumShadow(): ViewStyle {
	return Platform.select({
		ios: {
			shadowColor: layout.shadows.medium.shadowColor,
			shadowOffset: layout.shadows.medium.shadowOffset,
			shadowOpacity: layout.shadows.medium.shadowOpacity,
			shadowRadius: layout.shadows.medium.shadowRadius,
		},
		android: { elevation: layout.shadows.medium.elevation },
		default: {},
	}) as ViewStyle;
}

export const themeStyles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: colors.background,
	},
	macroCard: {
		backgroundColor: colors.surface,
		borderRadius: layout.borderRadius.largeCard,
		borderWidth: 1,
		borderColor: colors.border,
		padding: layout.padding.cardInternal,
		...getSoftShadow(),
	},
	mediumCard: {
		backgroundColor: colors.surface,
		borderRadius: layout.borderRadius.mediumCard,
		borderWidth: 1,
		borderColor: colors.border,
		overflow: "hidden",
		...getSoftShadow(),
	},
	volumeTitle: {
		fontFamily: fonts.bold,
		fontSize: fontSizes.h2,
		color: colors.text.main,
	},
	volumeSubtitle: {
		fontFamily: fonts.regular,
		fontSize: fontSizes.bodyMain,
		color: colors.text.muted,
		marginTop: 6,
	},
	volumeMeta: {
		fontFamily: fonts.regular,
		fontSize: fontSizes.bodySmall,
		color: colors.text.muted,
		marginTop: 4,
	},
});
