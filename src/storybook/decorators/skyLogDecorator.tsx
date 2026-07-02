import type { ReactElement } from "react";
import { StyleSheet, View } from "react-native";
import { darkColors } from "../../constants/colors";

export function withSkyLogCanvas(Story: () => ReactElement) {
	return (
		<View style={styles.canvas}>
			<Story />
		</View>
	);
}

export function withSkyLogFullScreen(Story: () => ReactElement) {
	return (
		<View style={styles.fullScreen}>
			<Story />
		</View>
	);
}

const styles = StyleSheet.create({
	canvas: {
		flex: 1,
		backgroundColor: darkColors.backgroundPrimary,
		padding: 16,
	},
	fullScreen: {
		flex: 1,
		backgroundColor: darkColors.backgroundPrimary,
	},
});
