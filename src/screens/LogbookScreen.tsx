import { View, Text, Button, ScrollView, StyleSheet } from "react-native";
import type { Jump } from "../types/jump";
import { JumpCard } from "../components/JumpCard";

interface Props {
	jumps: Jump[];
	onScanPress: () => void;
}

export function LogbookScreen({ jumps, onScanPress }: Props) {
	const totalFreefallTime = jumps.reduce(
		(acc, j) => acc + j.freefallTimeSeconds,
		0,
	);

	return (
		<ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
			<View style={styles.summary}>
				<Text style={styles.summaryLabel}>CURRENT PAGE SUMMARY:</Text>
				<Text style={styles.summaryRow}>Jumps Processed: {jumps.length}</Text>
				<Text style={styles.summaryRow}>
					Accumulated Freefall: {totalFreefallTime}s
				</Text>
			</View>

			<Button title="📸 SCAN LOGBOOK PAGE" color="blue" onPress={onScanPress} />

			<Text style={styles.feedTitle}>Logs Feed:</Text>

			{jumps.map((jump) => (
				<JumpCard key={jump.jumpNumber} jump={jump} />
			))}
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	scroll: { flex: 1, paddingHorizontal: 20, paddingTop: 15 },
	content: { paddingBottom: 120 },
	summary: {
		padding: 15,
		backgroundColor: "#fff",
		borderRadius: 8,
		marginBottom: 20,
	},
	summaryLabel: { fontWeight: "bold", color: "#666" },
	summaryRow: { fontSize: 16, marginTop: 5 },
	feedTitle: {
		fontSize: 18,
		fontWeight: "bold",
		marginTop: 25,
		marginBottom: 10,
	},
});
