import { View, ActivityIndicator, Text, StyleSheet } from "react-native";

interface Props {
	message?: string;
}

export function LoadingScreen({ message }: Props) {
	return (
		<View style={styles.container}>
			<ActivityIndicator size="large" color="blue" />
			{message && <Text style={styles.message}>{message}</Text>}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#fff",
	},
	message: { marginTop: 20, fontSize: 16, fontWeight: "bold" },
});
