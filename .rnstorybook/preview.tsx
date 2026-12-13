import type { Preview } from "@storybook/react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "../src/context/ThemeProvider";

const preview: Preview = {
	decorators: [
		(Story) => (
			<SafeAreaProvider>
				<ThemeProvider>
					<Story />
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
