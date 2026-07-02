import { Pressable, StyleSheet, Text, View } from "react-native";
import { cleanUiTokens } from "../../storybook/tokens/cleanUiTokens";
import type { CompactJumpRowProps } from "./types";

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
			<Text style={styles.field}>{date}</Text>
			<Text style={styles.field}>{jumpType}</Text>
			<Text style={[styles.field, styles.dropzone]}>{dropzone}</Text>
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
		paddingVertical: 14,
		paddingHorizontal: 4,
		gap: cleanUiTokens.spacingMd,
	},
	number: {
		fontFamily: cleanUiTokens.fontBold,
		fontSize: 15,
		color: cleanUiTokens.textPrimary,
		minWidth: 52,
	},
	field: {
		fontFamily: cleanUiTokens.fontRegular,
		fontSize: 14,
		color: cleanUiTokens.textSecondary,
	},
	dropzone: {
		flex: 1,
		textAlign: "right",
	},
	pressed: { opacity: 0.7 },
});
