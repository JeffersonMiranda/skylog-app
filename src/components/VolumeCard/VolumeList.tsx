import { ScrollView, StyleSheet } from "react-native";
import { cleanUiTokens } from "../../storybook/tokens/cleanUiTokens";
import type { VolumeCardProps } from "./types";
import { VolumeCard } from "./VolumeCard";

interface Props {
	volumes: VolumeCardProps[];
}

export function VolumeList({ volumes }: Props) {
	return (
		<ScrollView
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
	list: {
		padding: cleanUiTokens.spacingMd,
		gap: cleanUiTokens.spacingMd,
	},
});
