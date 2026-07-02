import { StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import type { ColorPalette } from "../constants/colors";
import { layout } from "../constants/layout";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { TextBody } from "./primitives/TextBody";
import { TextDisplay } from "./primitives/TextDisplay";
import { TextHeading } from "./primitives/TextHeading";

interface Props {
	jump: Jump;
	style?: object;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		card: {
			backgroundColor: colors.backgroundCard,
			borderColor: colors.borderSubtle,
			borderWidth: 1,
			borderRadius: layout.focusCardRadius,
			padding: 24,
		},
		jumpNumber: { marginBottom: 4 },
		date: { marginBottom: 8 },
		meta: { marginBottom: 12 },
	});

export function FocusCard({ jump, style }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<View style={[styles.card, style]}>
			<TextDisplay variant="huge" style={styles.jumpNumber}>
				#{jump.jumpNumber}
			</TextDisplay>
			<TextHeading variant="h2" style={styles.date}>
				{jump.date}
			</TextHeading>
			<TextBody variant="muted" style={styles.meta}>
				{jump.local} · {jump.aircraft}
			</TextBody>
			<TextDisplay variant="metric">
				{jump.altitudeExitFeet} ft · {jump.freefallTimeSeconds}s
			</TextDisplay>
		</View>
	);
}
