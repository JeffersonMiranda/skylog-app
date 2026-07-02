import { StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import type { ColorPalette } from "../constants/colors";
import { JUMP_FIELDS } from "../constants/jumpFields";
import { layout } from "../constants/layout";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { InputField } from "./primitives/InputField";
import { TextBody } from "./primitives/TextBody";
import { TextDisplay } from "./primitives/TextDisplay";
import { TextHeading } from "./primitives/TextHeading";

interface Props {
	jump: Jump;
	index: number;
	onChangeField: (index: number, field: keyof Jump, value: string) => void;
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
		summary: { marginBottom: 20 },
		jumpNumber: { marginBottom: 4 },
		date: { marginBottom: 6 },
		label: { marginBottom: 4 },
	});

export function FocusReviewCard({ jump, index, onChangeField }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<View style={styles.card}>
			<View style={styles.summary}>
				<TextDisplay variant="huge" style={styles.jumpNumber}>
					#{jump.jumpNumber}
				</TextDisplay>
				<TextHeading variant="h2" style={styles.date}>
					{jump.date}
				</TextHeading>
				<TextBody variant="muted">
					{jump.local} · {jump.aircraft}
				</TextBody>
			</View>

			{JUMP_FIELDS.map(({ label, field, numeric, multiline }) => (
				<View key={field}>
					<TextBody variant="muted" style={styles.label}>
						{label}
					</TextBody>
					<InputField
						value={String(jump[field] ?? "")}
						keyboardType={numeric ? "numeric" : "default"}
						multiline={multiline}
						onChangeText={(val) => onChangeField(index, field, val)}
					/>
				</View>
			))}
		</View>
	);
}
