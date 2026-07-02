import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { typography } from "../../constants/typography";
import { useThemedStyles } from "../../hooks/useThemedStyles";

type Variant = "h1" | "h2";

interface Props {
	children: ReactNode;
	variant?: Variant;
	style?: object;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		base: { color: colors.textPrimary },
		h1: typography.h1,
		h2: typography.h2,
	});

export function TextHeading({ children, variant = "h1", style }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<Text
			style={[styles.base, variant === "h1" ? styles.h1 : styles.h2, style]}
		>
			{children}
		</Text>
	);
}
