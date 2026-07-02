import { Pressable, StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import type { ColorPalette } from "../constants/colors";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { TextBody } from "./primitives/TextBody";
import { TextDisplay } from "./primitives/TextDisplay";

interface Props {
	jump: Jump;
	onPress: (jump: Jump) => void;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		row: {
			height: 70,
			flexDirection: "row",
			alignItems: "center",
			paddingHorizontal: 16,
			backgroundColor: colors.backgroundCard,
			borderBottomWidth: 1,
			borderBottomColor: colors.borderSubtle,
		},
		numberCol: { width: 56 },
		infoCol: { flex: 1 },
		date: { marginBottom: 2 },
	});

export function CompactJumpRow({ jump, onPress }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<Pressable style={styles.row} onPress={() => onPress(jump)}>
			<View style={styles.numberCol}>
				<TextDisplay variant="huge" style={{ fontSize: 22 }}>
					#{jump.jumpNumber}
				</TextDisplay>
			</View>
			<View style={styles.infoCol}>
				<TextBody variant="regular" style={styles.date}>
					{jump.date}
				</TextBody>
				<TextBody variant="muted">
					{jump.local} · {jump.aircraft}
				</TextBody>
			</View>
		</Pressable>
	);
}
