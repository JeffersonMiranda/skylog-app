import { Pressable, StyleSheet, Text, View } from "react-native";
import { fontSizes, fonts, theme } from "../../storybook/theme";
import type { CompactJumpRowProps } from "./types";

const { colors, layout } = theme;

export function CompactJumpRow({
	jumpNumber,
	date,
	jumpType,
	dropzone,
	onPress,
}: CompactJumpRowProps) {
	const content = (
		<View style={styles.row}>
			<Text style={styles.number}>#{jumpNumber}</Text>

			<View style={styles.info}>
				<Text style={styles.date}>{date}</Text>
				<View style={styles.metaRow}>
					<Text style={styles.type}>{jumpType}</Text>
					<Text style={styles.dropzone}>{dropzone}</Text>
				</View>
			</View>
		</View>
	);

	if (onPress) {
		return (
			<Pressable
				onPress={onPress}
				style={({ pressed }) => [pressed && styles.pressed]}
			>
				{content}
			</Pressable>
		);
	}

	return content;
}

const styles = StyleSheet.create({
	row: {
		flexDirection: "row",
		alignItems: "center",
		paddingVertical: layout.padding.rowInternal,
		paddingHorizontal: layout.padding.cardInternal,
		gap: layout.padding.cardInternal,
	},
	number: {
		fontFamily: fonts.bold,
		fontSize: fontSizes.bodyLarge,
		color: colors.brand.primary,
		minWidth: 64,
	},
	info: {
		flex: 1,
		gap: 4,
	},
	date: {
		fontFamily: fonts.semiBold,
		fontSize: fontSizes.bodyLarge,
		color: colors.text.main,
	},
	metaRow: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: layout.padding.cardInternal,
	},
	type: {
		fontFamily: fonts.regular,
		fontSize: fontSizes.bodyMain,
		color: colors.text.main,
	},
	dropzone: {
		flex: 1,
		fontFamily: fonts.regular,
		fontSize: fontSizes.bodyMain,
		color: colors.text.muted,
		textAlign: "right",
	},
	pressed: { opacity: 0.75 },
});
