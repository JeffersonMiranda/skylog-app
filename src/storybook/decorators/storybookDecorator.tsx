import {
	Inter_400Regular,
	Inter_500Medium,
	Inter_600SemiBold,
	Inter_700Bold,
	Inter_900Black,
	useFonts,
} from "@expo-google-fonts/inter";
import type { ReactElement } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { theme } from "../theme";

const { colors, layout } = theme;

function StorybookFontGate({ children }: { children: ReactElement }) {
	const [fontsLoaded] = useFonts({
		Inter_400Regular,
		Inter_500Medium,
		Inter_600SemiBold,
		Inter_700Bold,
		Inter_900Black,
	});

	if (!fontsLoaded) {
		return (
			<View style={styles.loading}>
				<ActivityIndicator color={colors.brand.primary} />
			</View>
		);
	}

	return children;
}

export function withStorybookCanvas(Story: () => ReactElement) {
	return (
		<StorybookFontGate>
			<View style={styles.canvas}>
				<Story />
			</View>
		</StorybookFontGate>
	);
}

export function withStorybookFullScreen(Story: () => ReactElement) {
	return (
		<StorybookFontGate>
			<View style={styles.fullScreen}>
				<Story />
			</View>
		</StorybookFontGate>
	);
}

const styles = StyleSheet.create({
	loading: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: colors.background,
	},
	canvas: {
		flex: 1,
		backgroundColor: colors.background,
		padding: layout.padding.screen,
	},
	fullScreen: {
		flex: 1,
		backgroundColor: colors.background,
	},
});
