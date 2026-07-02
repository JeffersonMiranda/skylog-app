import { View, StyleSheet } from "react-native";
import type { Jump } from "../types/jump";
import { JUMP_FIELDS } from "../constants/jumpFields";
import { Card } from "./primitives/Card";
import { InputField } from "./primitives/InputField";
import { TextBody } from "./primitives/TextBody";
import { TextHeading } from "./primitives/TextHeading";

interface Props {
	jump: Jump;
	index: number;
	onChangeField: (index: number, field: keyof Jump, value: string) => void;
}

export function JumpEditForm({ jump, index, onChangeField }: Props) {
	return (
		<Card style={styles.card}>
			<TextHeading variant="h2" style={styles.header}>
				Entry #{index + 1}
			</TextHeading>
			{JUMP_FIELDS.map(({ label, field, numeric, multiline }) => (
				<View key={field}>
					<TextBody variant="muted" style={styles.label}>
						{label}:
					</TextBody>
					<InputField
						value={String(jump[field] ?? "")}
						keyboardType={numeric ? "numeric" : "default"}
						multiline={multiline}
						onChangeText={(val) => onChangeField(index, field, val)}
					/>
				</View>
			))}
		</Card>
	);
}

const styles = StyleSheet.create({
	card: { padding: 15, marginBottom: 15 },
	header: { marginBottom: 8 },
	label: { marginBottom: 4 },
});
