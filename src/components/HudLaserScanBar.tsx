import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Platform, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { TextBody } from "./primitives/TextBody";

const BAR_HEIGHT = 3;
const LASER_WIDTH = 100;
const SCAN_DURATION = 1800;

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		wrapper: {
			paddingHorizontal: 24,
			paddingTop: 24,
		},
		track: {
			height: BAR_HEIGHT,
			backgroundColor: colors.borderSubtle,
			borderRadius: BAR_HEIGHT / 2,
			overflow: "hidden",
		},
		laser: {
			position: "absolute",
			top: 0,
			height: BAR_HEIGHT,
			width: LASER_WIDTH,
			backgroundColor: colors.actionPrimary,
			borderRadius: BAR_HEIGHT / 2,
			...Platform.select({
				ios: {
					shadowColor: colors.actionPrimary,
					shadowOffset: { width: 0, height: 0 },
					shadowOpacity: 0.85,
					shadowRadius: 10,
				},
				android: { elevation: 8 },
			}),
		},
		statusText: {
			marginTop: 12,
			fontSize: 11,
			fontFamily: fonts.bold,
			letterSpacing: 1,
			textTransform: "uppercase",
			color: colors.textSecondary,
			textAlign: "center",
		},
	});

export function HudLaserScanBar() {
	const styles = useThemedStyles(createStyles);
	const translateX = useRef(new Animated.Value(0)).current;
	const [trackWidth, setTrackWidth] = useState(0);

	useEffect(() => {
		if (trackWidth === 0) return;

		translateX.setValue(0);
		const animation = Animated.loop(
			Animated.timing(translateX, {
				toValue: 1,
				duration: SCAN_DURATION,
				easing: Easing.linear,
				useNativeDriver: true,
			}),
		);
		animation.start();
		return () => animation.stop();
	}, [trackWidth, translateX]);

	return (
		<View style={styles.wrapper}>
			<View
				style={styles.track}
				onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
			>
				{trackWidth > 0 ? (
					<Animated.View
						style={[
							styles.laser,
							{
								transform: [
									{
										translateX: translateX.interpolate({
											inputRange: [0, 1],
											outputRange: [-LASER_WIDTH, trackWidth],
										}),
									},
								],
							},
						]}
					/>
				) : null}
			</View>
			<TextBody variant="muted" style={styles.statusText}>
				AI IS DECODING LOGBOOK HANDWRITING...
			</TextBody>
		</View>
	);
}
