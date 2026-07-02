import { View, Text, Button, ScrollView, StyleSheet } from "react-native";
import type { Jump } from "../types/jump";
import { JumpEditForm } from "../components/JumpEditForm";

interface Props {
	jumps: Jump[];
	onChangeField: (index: number, field: keyof Jump, value: string) => void;
	onConfirm: () => void;
	onCancel: () => void;
}

export function ReviewScreen({
	jumps,
	onChangeField,
	onConfirm,
	onCancel,
}: Props) {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Review Extracted Data</Text>
			<Text style={styles.subtitle}>Edit logs before finalizing storage.</Text>

			<ScrollView style={styles.scroll}>
				{jumps.map((jump, index) => (
					<JumpEditForm
						key={`${jump.jumpNumber}-${index}`}
						jump={jump}
						index={index}
						onChangeField={onChangeField}
					/>
				))}
			</ScrollView>

			<View style={styles.actions}>
				<Button title="SAVE TO LOGBOOK" color="green" onPress={onConfirm} />
				<Button title="Cancel" color="red" onPress={onCancel} />
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		paddingTop: 50,
		paddingHorizontal: 20,
		backgroundColor: "#fff",
	},
	title: { fontSize: 22, fontWeight: "bold", color: "green" },
	subtitle: { color: "#555", marginBottom: 15 },
	scroll: { flex: 1, marginBottom: 20 },
	actions: { gap: 10, marginBottom: 30 },
});
