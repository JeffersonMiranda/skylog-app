import { Pressable, StyleSheet, Text, View } from "react-native";
import {
	cleanUiStyles,
	cleanUiTokens,
} from "../../storybook/tokens/cleanUiTokens";
import type { VolumeCardProps } from "./types";

export function VolumeCard({
	volumeNumber,
	jumpRangeStart,
	jumpRangeEnd,
	dateStart,
	dateEnd,
	totalFlightHours,
	onPress,
}: VolumeCardProps) {
	const title = `Volume ${volumeNumber}: Jumps ${jumpRangeStart}-${jumpRangeEnd}`;
	const dateRange = `${dateStart} – ${dateEnd}`;

	const content = (
		<View style={styles.card}>
			<Text style={cleanUiStyles.title}>{title}</Text>
			<Text style={cleanUiStyles.subtitle}>{dateRange}</Text>
			<Text style={cleanUiStyles.meta}>
				{totalFlightHours} total flight time
			</Text>
		</View>
	);

	if (onPress) {
		return (
			<Pressable
				onPress={onPress}
				style={({ pressed }) => pressed && styles.pressed}
			>
				{content}
			</Pressable>
		);
	}

	return content;
}

const styles = StyleSheet.create({
	card: {
		...cleanUiStyles.card,
		backgroundColor: cleanUiTokens.surfaceMuted,
	},
	pressed: { opacity: 0.92 },
});
