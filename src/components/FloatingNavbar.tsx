import { BlurView } from "expo-blur";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ColorPalette } from "../constants/colors";
import { layout } from "../constants/layout";
import { fonts } from "../constants/typography";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { hapticLight } from "../services/haptics";

export type Tab = "logbook" | "profile";

interface Props {
	activeTab: Tab;
	onChangeTab: (tab: Tab) => void;
	onScanPress: () => void;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		wrapper: {
			position: "absolute",
			left: 0,
			right: 0,
			alignItems: "center",
		},
		pill: {
			width: "88%",
			maxWidth: 340,
			height: layout.navbarHeight,
			borderRadius: 32,
			overflow: "hidden",
			borderWidth: 1,
			borderColor: colors.borderSubtle,
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			paddingHorizontal: 20,
			...Platform.select({
				ios: {
					shadowColor: "#000",
					shadowOffset: { width: 0, height: 8 },
					shadowOpacity: 0.25,
					shadowRadius: 16,
				},
				android: { elevation: 12 },
			}),
		},
		fallbackBg: {
			...StyleSheet.absoluteFillObject,
			backgroundColor: colors.backgroundCard,
			opacity: 0.85,
		},
		tab: { flex: 1, alignItems: "center" },
		tabLabel: { fontSize: 13, fontFamily: fonts.semiBold },
		tabActive: { color: colors.actionPrimary },
		tabInactive: { color: colors.textSecondary },
		fab: {
			width: layout.scanFabSize,
			height: layout.scanFabSize,
			borderRadius: layout.scanFabSize / 2,
			backgroundColor: colors.actionPrimary,
			alignItems: "center",
			justifyContent: "center",
			marginHorizontal: 8,
			...Platform.select({
				ios: {
					shadowColor: colors.actionPrimary,
					shadowOffset: { width: 0, height: 4 },
					shadowOpacity: 0.4,
					shadowRadius: 8,
				},
				android: { elevation: 8 },
			}),
		},
		fabLabel: {
			fontSize: 11,
			fontFamily: fonts.bold,
			color: colors.textOnPrimary,
		},
	});

export function FloatingNavbar({ activeTab, onChangeTab, onScanPress }: Props) {
	const insets = useSafeAreaInsets();
	const styles = useThemedStyles(createStyles);

	const handleScan = () => {
		hapticLight();
		onScanPress();
	};

	return (
		<View
			style={[styles.wrapper, { bottom: layout.navbarBottom + insets.bottom }]}
		>
			<View style={styles.pill}>
				<BlurView intensity={40} tint="dark" style={StyleSheet.absoluteFill} />
				<View style={styles.fallbackBg} pointerEvents="none" />

				<Pressable style={styles.tab} onPress={() => onChangeTab("logbook")}>
					<Text
						style={[
							styles.tabLabel,
							activeTab === "logbook" ? styles.tabActive : styles.tabInactive,
						]}
					>
						Logbook
					</Text>
				</Pressable>

				<Pressable style={styles.fab} onPress={handleScan}>
					<Text style={styles.fabLabel}>SCAN</Text>
				</Pressable>

				<Pressable style={styles.tab} onPress={() => onChangeTab("profile")}>
					<Text
						style={[
							styles.tabLabel,
							activeTab === "profile" ? styles.tabActive : styles.tabInactive,
						]}
					>
						Profile
					</Text>
				</Pressable>
			</View>
		</View>
	);
}
