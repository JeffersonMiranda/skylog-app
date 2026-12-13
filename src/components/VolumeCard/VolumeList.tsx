import { ScrollView, StyleSheet } from "react-native";
import { theme } from "../../storybook/theme";
import type { VolumeCardProps } from "./types";
import { VolumeCard } from "./VolumeCard";

interface Props {
	volumes: VolumeCardProps[];
}

export function VolumeList({ volumes }: Props) {
	return (
		<ScrollView
			style={styles.scroll}
			contentContainerStyle={styles.list}
			showsVerticalScrollIndicator={false}
		>
			{volumes.map((volume) => (
				<VolumeCard key={volume.volumeNumber} {...volume} />
			))}
		</ScrollView>
	);
}

const { colors, layout } = theme;

const styles = StyleSheet.create({
	scroll: {
		flex: 1,
		backgroundColor: colors.background,
	},
	list: {
		padding: layout.padding.screen,
		gap: layout.padding.cardInternal,
	},
});
