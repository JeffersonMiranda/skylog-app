import {
	Inter_400Regular,
	Inter_600SemiBold,
	Inter_700Bold,
	Inter_900Black,
	useFonts,
} from "@expo-google-fonts/inter";
import { StatusBar } from "expo-status-bar";
import { type ReactNode, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
	FloatingNavigationBar,
	type Tab,
} from "./src/components/FloatingNavigationBar";
import { LoadingScreen } from "./src/components/LoadingScreen";
import { ParsingSkeletonScreen } from "./src/components/ParsingSkeletonScreen";
import { TextHeading } from "./src/components/primitives/TextHeading";
import { TabTransition } from "./src/components/TabTransition";
import type { ColorPalette } from "./src/constants/colors";
import { darkColors } from "./src/constants/colors";
import { ThemeProvider } from "./src/context/ThemeProvider";
import { useJumps } from "./src/hooks/useJumps";
import { useScanner } from "./src/hooks/useScanner";
import { useTheme } from "./src/hooks/useTheme";
import { useThemedStyles } from "./src/hooks/useThemedStyles";
import { LogbookScreen } from "./src/screens/LogbookScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { ReviewScreen } from "./src/screens/ReviewScreen";

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		root: { flex: 1, backgroundColor: colors.backgroundPrimary },
		header: {
			paddingTop: 50,
			paddingBottom: 12,
			paddingHorizontal: 20,
			alignItems: "center",
		},
		content: { flex: 1 },
	});

function AppContent() {
	const { jumps, isReady, appendJumps } = useJumps();
	const [activeTab, setActiveTab] = useState<Tab>("logbook");
	const { isDark } = useTheme();
	const styles = useThemedStyles(createStyles);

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

	if (!isReady) {
		return (
			<>
				<StatusBar style={isDark ? "light" : "dark"} />
				<LoadingScreen />
			</>
		);
	}
	if (scannerState === "loading") {
		return (
			<>
				<StatusBar style={isDark ? "light" : "dark"} />
				<ParsingSkeletonScreen message="Parsing via Gemini 2.5 Flash..." />
			</>
		);
	}
	if (scannerState === "review") {
		return (
			<>
				<StatusBar style={isDark ? "light" : "dark"} />
				<ReviewScreen
					jumps={scannedJumps}
					onChangeField={updateField}
					onConfirm={confirmScan}
					onCancel={cancelScan}
				/>
			</>
		);
	}

	return (
		<>
			<StatusBar style={isDark ? "light" : "dark"} />
			<View style={styles.root}>
				<View style={styles.header}>
					<TextHeading variant="h1">SkyLog AI</TextHeading>
				</View>

				<View style={styles.content}>
					<TabTransition tabKey="logbook" activeTab={activeTab}>
						<LogbookScreen jumps={jumps} />
					</TabTransition>
					<TabTransition tabKey="profile" activeTab={activeTab}>
						<ProfileScreen jumps={jumps} />
					</TabTransition>
				</View>

				<FloatingNavigationBar
					activeTab={activeTab}
					onChangeTab={setActiveTab}
					onScanPress={startScan}
				/>
			</View>
		</>
	);
}

function FontBootstrap({ children }: { children: ReactNode }) {
	const [fontsLoaded] = useFonts({
		Inter_400Regular,
		Inter_600SemiBold,
		Inter_700Bold,
		Inter_900Black,
	});

	if (!fontsLoaded) {
		return (
			<View style={bootstrapStyles.container}>
				<ActivityIndicator size="large" color={darkColors.actionPrimary} />
			</View>
		);
	}

	return <>{children}</>;
}

const bootstrapStyles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: darkColors.backgroundPrimary,
	},
});

export default function App() {
	return (
		<SafeAreaProvider>
			<FontBootstrap>
				<ThemeProvider>
					<AppContent />
				</ThemeProvider>
			</FontBootstrap>
		</SafeAreaProvider>
	);
}
