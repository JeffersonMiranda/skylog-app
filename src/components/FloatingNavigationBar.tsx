import { BlurView } from "expo-blur";
import { BookOpen, Camera, User } from "lucide-react-native";
import { useRef } from "react";
import { Animated, Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import type { ColorPalette } from "../constants/colors";
import { layout } from "../constants/layout";
import { useTheme } from "../hooks/useTheme";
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
			width: "82%",
			maxWidth: 320,
			height: layout.navbarHeight,
			borderRadius: 32,
			overflow: "hidden",
			borderWidth: 1,
			borderColor: colors.borderSubtle,
			backgroundColor: colors.backgroundCard,
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			paddingHorizontal: 28,
			...Platform.select({
				ios: {
					shadowColor: "#000",
					shadowOffset: { width: 0, height: 6 },
					shadowOpacity: 0.2,
					shadowRadius: 12,
				},
				android: { elevation: 10 },
			}),
		},
		fallbackBg: {
			...StyleSheet.absoluteFillObject,
			backgroundColor: colors.backgroundCard,
			opacity: 0.92,
		},
		tab: {
			alignItems: "center",
			justifyContent: "center",
			padding: 8,
		},
		fabWrapper: {
			position: "absolute",
			top: -layout.scanFabSize / 2 + 4,
			alignSelf: "center",
		},
		fab: {
			width: layout.scanFabSize,
			height: layout.scanFabSize,
			borderRadius: layout.scanFabSize / 2,
			backgroundColor: colors.actionPrimary,
			alignItems: "center",
			justifyContent: "center",
			borderWidth: 3,
			borderColor: colors.backgroundPrimary,
			...Platform.select({
				ios: {
					shadowColor: colors.actionPrimary,
					shadowOffset: { width: 0, height: 4 },
					shadowOpacity: 0.45,
					shadowRadius: 10,
				},
				android: { elevation: 12 },
			}),
		},
	});

export function FloatingNavigationBar({
	activeTab,
	onChangeTab,
	onScanPress,
}: Props) {
	const insets = useSafeAreaInsets();
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);
	const fabScale = useRef(new Animated.Value(1)).current;

	const handleScanPressIn = () => {
		Animated.spring(fabScale, {
			toValue: 0.95,
			useNativeDriver: true,
			speed: 50,
			bounciness: 4,
		}).start();
	};

	const handleScanPressOut = () => {
		Animated.spring(fabScale, {
			toValue: 1,
			useNativeDriver: true,
			speed: 50,
			bounciness: 4,
		}).start();
	};

	const handleScan = () => {
		hapticLight();
		onScanPress();
	};

	const logbookColor =
		activeTab === "logbook" ? colors.actionPrimary : colors.textSecondary;
	const profileColor =
		activeTab === "profile" ? colors.actionPrimary : colors.textSecondary;

	return (
		<View
			style={[styles.wrapper, { bottom: layout.navbarBottom + insets.bottom }]}
		>
			<View style={styles.fabWrapper}>
				<Animated.View style={{ transform: [{ scale: fabScale }] }}>
					<Pressable
						style={styles.fab}
						onPress={handleScan}
						onPressIn={handleScanPressIn}
						onPressOut={handleScanPressOut}
					>
						<Camera size={24} color={colors.textOnPrimary} strokeWidth={2.5} />
					</Pressable>
				</Animated.View>
			</View>

			<View style={styles.pill}>
				<BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
				<View style={styles.fallbackBg} pointerEvents="none" />

				<Pressable style={styles.tab} onPress={() => onChangeTab("logbook")}>
					<BookOpen size={24} color={logbookColor} strokeWidth={2} />
				</Pressable>

				<View style={{ width: layout.scanFabSize }} />

				<Pressable style={styles.tab} onPress={() => onChangeTab("profile")}>
					<User size={24} color={profileColor} strokeWidth={2} />
				</Pressable>
			</View>
		</View>
	);
}

// Backward-compatible export
export { FloatingNavigationBar as FloatingNavbar };
