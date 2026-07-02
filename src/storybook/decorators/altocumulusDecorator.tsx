import {
	PlusJakartaSans_400Regular,
	PlusJakartaSans_600SemiBold,
	PlusJakartaSans_700Bold,
	useFonts,
} from "@expo-google-fonts/plus-jakarta-sans";
import type { ReactElement } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { altocumulusTokens } from "../tokens/altocumulusTokens";

function AltocumulusFontGate({ children }: { children: ReactElement }) {
	const [fontsLoaded] = useFonts({
		PlusJakartaSans_400Regular,
		PlusJakartaSans_600SemiBold,
		PlusJakartaSans_700Bold,
	});

	if (!fontsLoaded) {
		return (
			<View style={styles.loading}>
				<ActivityIndicator color={altocumulusTokens.primaryAccent} />
			</View>
		);
	}

	return children;
}

export function withAltocumulusCanvas(Story: () => ReactElement) {
	return (
		<AltocumulusFontGate>
			<View style={styles.canvas}>
				<Story />
			</View>
		</AltocumulusFontGate>
	);
}

export function withAltocumulusFullScreen(Story: () => ReactElement) {
	return (
		<AltocumulusFontGate>
			<View style={styles.fullScreen}>
				<Story />
			</View>
		</AltocumulusFontGate>
	);
}

const styles = StyleSheet.create({
	loading: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: altocumulusTokens.background,
	},
	canvas: {
		flex: 1,
		backgroundColor: altocumulusTokens.background,
		padding: altocumulusTokens.spacingMd,
	},
	fullScreen: {
		flex: 1,
		backgroundColor: altocumulusTokens.background,
	},
});
