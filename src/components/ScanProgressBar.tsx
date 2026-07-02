import { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { useThemedStyles } from "../hooks/useThemedStyles";

const BAR_HEIGHT = 3;
const SEGMENT_WIDTH = 120;

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		track: {
			position: "absolute",
			top: 0,
			left: 0,
			right: 0,
			height: BAR_HEIGHT,
			backgroundColor: colors.borderSubtle,
			overflow: "hidden",
		},
		segment: {
			position: "absolute",
			top: 0,
			height: BAR_HEIGHT,
			width: SEGMENT_WIDTH,
			backgroundColor: colors.actionPrimary,
			borderRadius: BAR_HEIGHT / 2,
		},
	});

export function ScanProgressBar() {
	const styles = useThemedStyles(createStyles);
	const translateX = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		const animation = Animated.loop(
			Animated.timing(translateX, {
				toValue: 1,
				duration: 1200,
				easing: Easing.inOut(Easing.ease),
				useNativeDriver: true,
			}),
		);
		animation.start();
		return () => animation.stop();
	}, [translateX]);

	return (
		<View style={styles.track}>
			<Animated.View
				style={[
					styles.segment,
					{
						transform: [
							{
								translateX: translateX.interpolate({
									inputRange: [0, 1],
									outputRange: [-SEGMENT_WIDTH, 400],
								}),
							},
						],
					},
				]}
			/>
		</View>
	);
}
