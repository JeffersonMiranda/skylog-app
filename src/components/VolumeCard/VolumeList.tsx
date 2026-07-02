import { ScrollView, StyleSheet } from "react-native";
import { altocumulusTokens } from "../../storybook/tokens/altocumulusTokens";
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

const styles = StyleSheet.create({
	scroll: {
		flex: 1,
		backgroundColor: altocumulusTokens.background,
	},
	list: {
		padding: altocumulusTokens.spacingMd,
		gap: altocumulusTokens.spacingMd,
	},
});
