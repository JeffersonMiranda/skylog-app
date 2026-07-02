import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { TextBody } from "./primitives/TextBody";
import { TextHeading } from "./primitives/TextHeading";
import { ScanProgressBar } from "./ScanProgressBar";
import { SkeletonCompactJumpRow } from "./SkeletonCompactJumpRow";

interface Props {
	message?: string;
}

const SKELETON_ROW_KEYS = ["a", "b", "c", "d", "e"] as const;

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		root: {
			flex: 1,
			backgroundColor: colors.backgroundPrimary,
		},
		header: {
			paddingTop: 50,
			paddingBottom: 12,
			paddingHorizontal: 20,
			alignItems: "center",
		},
		content: {
			flex: 1,
			paddingHorizontal: 20,
			paddingTop: 8,
		},
		card: {
			borderRadius: 12,
			overflow: "hidden",
			borderWidth: 1,
			borderColor: colors.borderSubtle,
			backgroundColor: colors.backgroundCard,
		},
		message: {
			textAlign: "center",
			marginTop: 24,
			fontWeight: "600",
		},
	});

export function ParsingSkeletonScreen({ message }: Props) {
	const styles = useThemedStyles(createStyles);
	const messageOpacity = useRef(new Animated.Value(1)).current;

	useEffect(() => {
		const animation = Animated.loop(
			Animated.sequence([
				Animated.timing(messageOpacity, {
					toValue: 0.4,
					duration: 800,
					useNativeDriver: true,
				}),
				Animated.timing(messageOpacity, {
					toValue: 1,
					duration: 800,
					useNativeDriver: true,
				}),
			]),
		);
		animation.start();
		return () => animation.stop();
	}, [messageOpacity]);

	return (
		<View style={styles.root}>
			<ScanProgressBar />
			<View style={styles.header}>
				<TextHeading variant="h1">SkyLog AI</TextHeading>
			</View>
			<View style={styles.content}>
				<View style={styles.card}>
					{SKELETON_ROW_KEYS.map((key) => (
						<SkeletonCompactJumpRow key={key} />
					))}
				</View>
				{message ? (
					<Animated.View style={{ opacity: messageOpacity }}>
						<TextBody variant="regular" style={styles.message}>
							{message}
						</TextBody>
					</Animated.View>
				) : null}
			</View>
		</View>
	);
}
