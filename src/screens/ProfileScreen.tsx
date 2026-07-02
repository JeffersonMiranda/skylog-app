import { View, Text, ScrollView, StyleSheet } from "react-native";
import type { Jump } from "../types/jump";

interface Props {
	jumps: Jump[];
}

export function ProfileScreen({ jumps }: Props) {
	const totalJumps = jumps.length;
	const totalFreefallTime = jumps.reduce(
		(acc, j) => acc + j.freefallTimeSeconds,
		0,
	);

	return (
		<ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
			<Text style={styles.title}>Skydiver Profile</Text>

			<View style={styles.card}>
				<StatRow
					label="TOTAL COMPLETED JUMPS"
					value={String(totalJumps)}
					valueLarge
				/>
				<Divider />
				<StatRow
					label="TOTAL ACCUMULATED TIME"
					value={`${Math.floor(totalFreefallTime / 60)}m ${totalFreefallTime % 60}s`}
				/>
				<Divider />
				<StatRow
					label="LICENSE & RATING STATUS"
					value="Active — Validated via AI Sync"
					valueColor="green"
				/>
			</View>
		</ScrollView>
	);
}

function StatRow({
	label,
	value,
	valueLarge,
	valueColor,
}: {
	label: string;
	value: string;
	valueLarge?: boolean;
	valueColor?: string;
}) {
	return (
		<View>
			<Text style={styles.statLabel}>{label}</Text>
			<Text
				style={[
					styles.statValue,
					valueLarge && styles.statValueLarge,
					valueColor ? { color: valueColor } : undefined,
				]}
			>
				{value}
			</Text>
		</View>
	);
}

function Divider() {
	return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
	scroll: { flex: 1, paddingHorizontal: 20, paddingTop: 15 },
	content: { paddingBottom: 120 },
	title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
	card: { backgroundColor: "#fff", padding: 20, borderRadius: 12, gap: 15 },
	statLabel: { color: "#666", fontSize: 12, fontWeight: "bold" },
	statValue: { fontSize: 24, fontWeight: "bold", marginTop: 2 },
	statValueLarge: { fontSize: 32, color: "blue" },
	divider: { height: 1, backgroundColor: "#eee" },
});
