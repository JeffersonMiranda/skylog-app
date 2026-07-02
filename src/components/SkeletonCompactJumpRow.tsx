import { Animated, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { useColorPulse } from "../hooks/useColorPulse";
import { useThemedStyles } from "../hooks/useThemedStyles";

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		row: {
			height: 75,
			flexDirection: "row",
			alignItems: "center",
			paddingHorizontal: 16,
			backgroundColor: colors.backgroundCard,
			borderBottomWidth: 1,
			borderBottomColor: colors.borderSubtle,
		},
		numberCol: { width: 52, marginRight: 8 },
		numberBlock: { width: 36, height: 24, borderRadius: 6 },
		infoCol: { flex: 1, gap: 8 },
		metaRow: { flexDirection: "row", alignItems: "center", gap: 6 },
		iconBlock: { width: 13, height: 13, borderRadius: 3 },
		textBlockShort: { width: 100, height: 14, borderRadius: 4 },
		textBlockLong: { width: 140, height: 14, borderRadius: 4 },
	});

function SkeletonBlock({
	style,
	animatedStyle,
}: {
	style: object;
	animatedStyle: { backgroundColor: Animated.AnimatedInterpolation<string> };
}) {
	return <Animated.View style={[style, animatedStyle]} />;
}

export function SkeletonCompactJumpRow() {
	const styles = useThemedStyles(createStyles);
	const { animatedStyle } = useColorPulse();

	return (
		<View style={styles.row}>
			<View style={styles.numberCol}>
				<SkeletonBlock
					style={styles.numberBlock}
					animatedStyle={animatedStyle}
				/>
			</View>
			<View style={styles.infoCol}>
				<View style={styles.metaRow}>
					<SkeletonBlock
						style={styles.iconBlock}
						animatedStyle={animatedStyle}
					/>
					<SkeletonBlock
						style={styles.textBlockShort}
						animatedStyle={animatedStyle}
					/>
				</View>
				<View style={styles.metaRow}>
					<SkeletonBlock
						style={styles.iconBlock}
						animatedStyle={animatedStyle}
					/>
					<SkeletonBlock
						style={styles.textBlockLong}
						animatedStyle={animatedStyle}
					/>
				</View>
			</View>
		</View>
	);
}
