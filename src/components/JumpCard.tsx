import { View, Text, StyleSheet } from "react-native";
import type { Jump } from "../types/jump";

interface Props {
	jump: Jump;
}

export function JumpCard({ jump }: Props) {
	return (
		<View style={styles.card}>
			<Text style={styles.title}>
				Jump #{jump.jumpNumber} — {jump.date}
			</Text>
			<Text style={styles.detail}>
				📍 {jump.local} | ✈️ {jump.aircraft}
			</Text>
			<Text style={styles.detail}>
				📈 {jump.altitudeExitFeet} ft | ⏱️ {jump.freefallTimeSeconds}s
			</Text>
			<Text style={styles.notes}>"{jump.instructorNotes}"</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	card: {
		marginBottom: 12,
		padding: 12,
		backgroundColor: "#fff",
		borderRadius: 8,
		borderWidth: 1,
		borderColor: "#e4e4e7",
	},
	title: { fontWeight: "bold" },
	detail: { color: "#444", marginTop: 4 },
	notes: {
		fontStyle: "italic",
		color: "#666",
		marginTop: 6,
		paddingLeft: 5,
		borderLeftWidth: 2,
		borderLeftColor: "#ccc",
	},
});
