import {
	View,
	Text,
	TouchableOpacity,
	Platform,
	StyleSheet,
} from "react-native";

export type Tab = "logbook" | "profile";

interface Props {
	activeTab: Tab;
	onChangeTab: (tab: Tab) => void;
}

const TABS: { id: Tab; label: string }[] = [
	{ id: "logbook", label: "📖 Logbook" },
	{ id: "profile", label: "👤 Profile" },
];

export function TabBar({ activeTab, onChangeTab }: Props) {
	return (
		<View style={styles.bar}>
			{TABS.map(({ id, label }) => (
				<TouchableOpacity
					key={id}
					style={styles.tab}
					onPress={() => onChangeTab(id)}
				>
					<Text style={[styles.label, activeTab === id && styles.active]}>
						{label}
					</Text>
				</TouchableOpacity>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	bar: {
		position: "absolute",
		bottom: 0,
		left: 0,
		right: 0,
		backgroundColor: "#fff",
		borderTopWidth: 1,
		borderTopColor: "#ddd",
		flexDirection: "row",
		justifyContent: "space-around",
		alignItems: "center",
		height: Platform.OS === "android" ? 80 : 65,
		paddingBottom: Platform.OS === "android" ? 15 : 0,
	},
	tab: { alignItems: "center", flex: 1, paddingVertical: 10 },
	label: { fontSize: 14, color: "#666" },
	active: { fontWeight: "bold", color: "blue" },
});
