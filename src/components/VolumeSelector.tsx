import { Layers } from "lucide-react-native";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useTheme } from "../hooks/useTheme";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { hapticLight } from "../services/haptics";
import type { Volume } from "../utils/volumes";

interface Props {
	volumes: Volume[];
	activeVolumeId: string;
	onSelect: (volumeId: string) => void;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		container: { marginBottom: 16 },
		pill: {
			flexDirection: "row",
			alignItems: "center",
			gap: 6,
			paddingHorizontal: 14,
			paddingVertical: 10,
			borderRadius: 20,
			borderWidth: 1,
			borderColor: colors.borderSubtle,
			backgroundColor: colors.backgroundCard,
			marginRight: 10,
		},
		pillActive: {
			borderColor: colors.actionPrimary,
			backgroundColor: `${colors.actionPrimary}22`,
		},
		label: {
			fontSize: 13,
			fontFamily: fonts.semiBold,
			color: colors.textSecondary,
		},
		labelActive: {
			color: colors.actionPrimary,
			fontFamily: fonts.bold,
		},
	});

export function VolumeSelector({ volumes, activeVolumeId, onSelect }: Props) {
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);

	return (
		<View style={styles.container}>
			<ScrollView
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={{ paddingHorizontal: 20 }}
			>
				{volumes.map((volume) => {
					const isActive = volume.id === activeVolumeId;
					const iconColor = isActive
						? colors.actionPrimary
						: colors.textSecondary;
					return (
						<Pressable
							key={volume.id}
							style={[styles.pill, isActive && styles.pillActive]}
							onPress={() => {
								hapticLight();
								onSelect(volume.id);
							}}
						>
							<Layers size={14} color={iconColor} strokeWidth={2} />
							<Text style={[styles.label, isActive && styles.labelActive]}>
								{volume.label}
							</Text>
						</Pressable>
					);
				})}
			</ScrollView>
		</View>
	);
}
