import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ColorPalette } from "../constants/colors";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { hapticLight } from "../services/haptics";
import { HudLaserScanBar } from "./HudLaserScanBar";
import { TriviaRotator } from "./TriviaRotator";

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		root: {
			flex: 1,
			backgroundColor: colors.backgroundPrimary,
		},
		hudSection: {
			borderBottomWidth: 1,
			borderBottomColor: colors.borderSubtle,
			backgroundColor: colors.backgroundCard,
		},
	});

export function TacticalLoadingWorkspace() {
	const insets = useSafeAreaInsets();
	const styles = useThemedStyles(createStyles);

	useEffect(() => {
		hapticLight();
	}, []);

	return (
		<View style={styles.root}>
			<View style={[styles.hudSection, { paddingTop: insets.top }]}>
				<HudLaserScanBar />
			</View>
			<TriviaRotator />
		</View>
	);
}
