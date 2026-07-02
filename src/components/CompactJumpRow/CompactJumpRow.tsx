import { Pressable, StyleSheet, Text, View } from "react-native";
import { altocumulusTokens } from "../../storybook/tokens/altocumulusTokens";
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
		paddingVertical: 18,
		paddingHorizontal: altocumulusTokens.spacingMd,
		gap: altocumulusTokens.spacingLg,
	},
	number: {
		fontFamily: altocumulusTokens.fontBold,
		fontSize: 17,
		color: altocumulusTokens.primaryAccent,
		minWidth: 64,
	},
	info: {
		flex: 1,
		gap: 4,
	},
	date: {
		fontFamily: altocumulusTokens.fontSemiBold,
		fontSize: 15,
		color: altocumulusTokens.textMain,
	},
	metaRow: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: altocumulusTokens.spacingMd,
	},
	type: {
		fontFamily: altocumulusTokens.fontRegular,
		fontSize: 14,
		color: altocumulusTokens.textMain,
	},
	dropzone: {
		flex: 1,
		fontFamily: altocumulusTokens.fontRegular,
		fontSize: 14,
		color: altocumulusTokens.textMuted,
		textAlign: "right",
	},
	pressed: { opacity: 0.75 },
});
