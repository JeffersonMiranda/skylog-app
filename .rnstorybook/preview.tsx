import {
	Inter_400Regular,
	Inter_600SemiBold,
	Inter_700Bold,
	Inter_900Black,
	useFonts,
} from "@expo-google-fonts/inter";
import type { Preview } from "@storybook/react-native";
import type { ReactNode } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "../src/context/ThemeProvider";
import { darkColors } from "../src/constants/colors";

function FontDecorator({ children }: { children: ReactNode }) {
	const [fontsLoaded] = useFonts({
		Inter_400Regular,
		Inter_600SemiBold,
		Inter_700Bold,
		Inter_900Black,
	});

	if (!fontsLoaded) {
		return (
			<View style={decoratorStyles.loading}>
				<ActivityIndicator color={darkColors.actionPrimary} />
			</View>
		);
	}

	return <>{children}</>;
}

const decoratorStyles = StyleSheet.create({
	loading: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: darkColors.backgroundPrimary,
	},
	canvas: {
		flex: 1,
		backgroundColor: darkColors.backgroundPrimary,
	},
});

const preview: Preview = {
	decorators: [
		(Story) => (
			<SafeAreaProvider>
				<ThemeProvider>
					<FontDecorator>
						<View style={decoratorStyles.canvas}>
							<Story />
						</View>
					</FontDecorator>
				</ThemeProvider>
			</SafeAreaProvider>
		),
	],
	parameters: {
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/,
			},
		},
	},
};

export default preview;
