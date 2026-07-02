import { Calendar, Plane } from "lucide-react-native";
import { Pressable, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { useTheme } from "../hooks/useTheme";
import { useThemedStyles } from "../hooks/useThemedStyles";
import type { Jump } from "../types/jump";
import { TextBody } from "./primitives/TextBody";
import { TextDisplay } from "./primitives/TextDisplay";

interface Props {
	jump: Jump;
	onPress: (jump: Jump) => void;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		row: {
			height: 75,
			flexDirection: "row",
			alignItems: "center",
			paddingHorizontal: 16,
			backgroundColor: colors.backgroundCard,
			borderBottomWidth: 1,
			borderBottomColor: colors.borderSubtle,
		},
		numberCol: { width: 52, marginRight: 8 },
		infoCol: { flex: 1, gap: 4 },
		metaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
	});

export function LegacyCompactJumpRow({ jump, onPress }: Props) {
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);

	return (
		<Pressable style={styles.row} onPress={() => onPress(jump)}>
			<View style={styles.numberCol}>
				<TextDisplay
					variant="huge"
					style={{ fontSize: 24, color: colors.actionPrimary }}
				>
					#{jump.jumpNumber}
				</TextDisplay>
			</View>
			<View style={styles.infoCol}>
				<View style={styles.metaRow}>
					<Calendar size={13} color={colors.textSecondary} strokeWidth={2} />
					<TextBody variant="regular">{jump.date}</TextBody>
				</View>
				<View style={styles.metaRow}>
					<Plane size={13} color={colors.textSecondary} strokeWidth={2} />
					<TextBody variant="muted">{jump.aircraft}</TextBody>
				</View>
			</View>
		</Pressable>
	);
}
