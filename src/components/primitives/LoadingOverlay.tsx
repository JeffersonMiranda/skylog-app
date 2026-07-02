import { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { useTheme } from "../../hooks/useTheme";
import { useThemedStyles } from "../../hooks/useThemedStyles";
import { TextBody } from "./TextBody";

interface Props {
	message?: string;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		container: {
			flex: 1,
			justifyContent: "center",
			alignItems: "center",
			backgroundColor: colors.backgroundPrimary,
		},
		message: { textAlign: "center", fontWeight: "600" },
	});

export function LoadingOverlay({ message }: Props) {
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);
	const pulse = useRef(new Animated.Value(1)).current;

	useEffect(() => {
		const animation = Animated.loop(
			Animated.sequence([
				Animated.timing(pulse, {
					toValue: 0.4,
					duration: 800,
					useNativeDriver: true,
				}),
				Animated.timing(pulse, {
					toValue: 1,
					duration: 800,
					useNativeDriver: true,
				}),
			]),
		);
		animation.start();
		return () => animation.stop();
	}, [pulse]);

	return (
		<View style={styles.container}>
			<ActivityIndicator size="large" color={colors.actionPrimary} />
			{message && (
				<Animated.View style={{ opacity: pulse, marginTop: 20 }}>
					<TextBody variant="regular" style={styles.message}>
						{message}
					</TextBody>
				</Animated.View>
			)}
		</View>
	);
}
