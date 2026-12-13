import { Pressable, StyleSheet, Text, View } from "react-native";
import { themeStyles } from "../../storybook/theme";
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
			<Text style={themeStyles.volumeTitle}>{title}</Text>
			<Text style={themeStyles.volumeSubtitle}>{dateRange}</Text>
			<Text style={themeStyles.volumeMeta}>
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
	card: themeStyles.macroCard,
	pressed: { opacity: 0.92 },
});
