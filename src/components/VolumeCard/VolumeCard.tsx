import { Pressable, StyleSheet, Text, View } from "react-native";
import {
	altocumulusStyles,
	altocumulusTokens,
} from "../../storybook/tokens/altocumulusTokens";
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
			<Text style={altocumulusStyles.title}>{title}</Text>
			<Text style={altocumulusStyles.subtitle}>{dateRange}</Text>
			<Text style={altocumulusStyles.meta}>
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
		...altocumulusStyles.card,
		backgroundColor: altocumulusTokens.surface,
	},
	pressed: { opacity: 0.94 },
});
