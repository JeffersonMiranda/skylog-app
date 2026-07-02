import { View, Text, TextInput, StyleSheet } from "react-native";
import type { Jump } from "../types/jump";

interface Props {
	jump: Jump;
	index: number;
	onChangeField: (index: number, field: keyof Jump, value: string) => void;
}

interface FieldConfig {
	label: string;
	field: keyof Jump;
	numeric?: boolean;
	multiline?: boolean;
}

const FIELDS: FieldConfig[] = [
	{ label: "Jump Number", field: "jumpNumber", numeric: true },
	{ label: "Date", field: "date" },
	{ label: "Location", field: "local" },
	{ label: "Aircraft", field: "aircraft" },
	{ label: "Altitude (ft)", field: "altitudeExitFeet", numeric: true },
	{ label: "Freefall (s)", field: "freefallTimeSeconds", numeric: true },
	{ label: "Notes", field: "instructorNotes", multiline: true },
];

export function JumpEditForm({ jump, index, onChangeField }: Props) {
	return (
		<View style={styles.card}>
			<Text style={styles.header}>Entry #{index + 1}</Text>
			{FIELDS.map(({ label, field, numeric, multiline }) => (
				<View key={field}>
					<Text style={styles.label}>{label}:</Text>
					<TextInput
						style={[styles.input, multiline && styles.multiline]}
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

const styles = StyleSheet.create({
	card: {
		padding: 15,
		backgroundColor: "#f9f9f9",
		borderRadius: 8,
		marginBottom: 15,
		borderWidth: 1,
		borderColor: "#ddd",
	},
	header: { fontWeight: "bold", marginBottom: 8 },
	label: { fontSize: 12, color: "#333" },
	input: {
		borderWidth: 1,
		borderColor: "#ccc",
		padding: 5,
		marginBottom: 8,
		backgroundColor: "#fff",
	},
	multiline: { minHeight: 60, textAlignVertical: "top" },
});
