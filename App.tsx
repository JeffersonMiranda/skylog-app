import { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useJumps } from "./src/hooks/useJumps";
import { useScanner } from "./src/hooks/useScanner";
import { LoadingScreen } from "./src/components/LoadingScreen";
import { TabBar, type Tab } from "./src/components/TabBar";
import { LogbookScreen } from "./src/screens/LogbookScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { ReviewScreen } from "./src/screens/ReviewScreen";

export default function App() {
	const { jumps, isReady, appendJumps } = useJumps();
	const [activeTab, setActiveTab] = useState<Tab>("logbook");

	const {
		scannerState,
		scannedJumps,
		startScan,
		updateField,
		confirmScan,
		cancelScan,
	} = useScanner((incoming) => {
		appendJumps(incoming);
		setActiveTab("logbook");
	});

	if (!isReady) return <LoadingScreen />;
	if (scannerState === "loading")
		return <LoadingScreen message="Parsing via Gemini 2.5 Flash..." />;
	if (scannerState === "review") {
		return (
			<ReviewScreen
				jumps={scannedJumps}
				onChangeField={updateField}
				onConfirm={confirmScan}
				onCancel={cancelScan}
			/>
		);
	}

	return (
		<View style={styles.root}>
			<View style={styles.header}>
				<Text style={styles.headerTitle}>SkyLog AI</Text>
			</View>

			{activeTab === "logbook" ? (
				<LogbookScreen jumps={jumps} onScanPress={startScan} />
			) : (
				<ProfileScreen jumps={jumps} />
			)}

			<TabBar activeTab={activeTab} onChangeTab={setActiveTab} />
		</View>
	);
}

const styles = StyleSheet.create({
	root: { flex: 1, backgroundColor: "#f0f2f5" },
	header: {
		paddingTop: 50,
		paddingBottom: 15,
		paddingHorizontal: 20,
		backgroundColor: "#fff",
		borderBottomWidth: 1,
		borderBottomColor: "#ddd",
	},
	headerTitle: { fontSize: 22, fontWeight: "bold" },
});
