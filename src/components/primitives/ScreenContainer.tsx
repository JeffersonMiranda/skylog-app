import type { ReactNode } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { ColorPalette } from "../../constants/colors";
import { useThemedStyles } from "../../hooks/useThemedStyles";

interface Props {
	children: ReactNode;
	scrollable?: boolean;
	contentContainerStyle?: object;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		safe: { flex: 1, backgroundColor: colors.backgroundPrimary },
		scroll: { flex: 1 },
		content: { flexGrow: 1 },
	});

export function ScreenContainer({
	children,
	scrollable,
	contentContainerStyle,
}: Props) {
	const styles = useThemedStyles(createStyles);

	if (scrollable) {
		return (
			<SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
				<ScrollView
					style={styles.scroll}
					contentContainerStyle={[styles.content, contentContainerStyle]}
					showsVerticalScrollIndicator={false}
				>
					{children}
				</ScrollView>
			</SafeAreaView>
		);
	}

	return (
		<SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
			<View style={styles.content}>{children}</View>
		</SafeAreaView>
	);
}
