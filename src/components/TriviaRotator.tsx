import { useEffect, useRef, useState } from "react";
import { Animated, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { SKYDIVING_TRIVIA } from "../constants/skydivingTrivia";
import { fonts } from "../constants/typography";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { TextBody } from "./primitives/TextBody";

const ROTATION_MS = 4000;
const FADE_MS = 350;

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		container: {
			flex: 1,
			justifyContent: "center",
			paddingHorizontal: 28,
		},
		label: {
			fontSize: 10,
			letterSpacing: 1.2,
			textTransform: "uppercase",
			color: colors.actionPrimary,
			marginBottom: 16,
			fontFamily: fonts.bold,
			textAlign: "center",
		},
		fact: {
			fontSize: 16,
			lineHeight: 24,
			color: colors.textPrimary,
			textAlign: "center",
			fontFamily: fonts.regular,
		},
	});

export function TriviaRotator() {
	const styles = useThemedStyles(createStyles);
	const [index, setIndex] = useState(0);
	const opacity = useRef(new Animated.Value(1)).current;

	useEffect(() => {
		const interval = setInterval(() => {
			Animated.timing(opacity, {
				toValue: 0,
				duration: FADE_MS,
				useNativeDriver: true,
			}).start(({ finished }) => {
				if (!finished) return;
				setIndex((prev) => (prev + 1) % SKYDIVING_TRIVIA.length);
				Animated.timing(opacity, {
					toValue: 1,
					duration: FADE_MS,
					useNativeDriver: true,
				}).start();
			});
		}, ROTATION_MS);

		return () => clearInterval(interval);
	}, [opacity]);

	return (
		<View style={styles.container}>
			<TextBody variant="regular" style={styles.label}>
				Dropzone Trivia
			</TextBody>
			<Animated.View style={{ opacity }}>
				<TextBody variant="regular" style={styles.fact}>
					{SKYDIVING_TRIVIA[index]}
				</TextBody>
			</Animated.View>
		</View>
	);
}
