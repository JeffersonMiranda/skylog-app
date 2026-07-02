import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { typography } from "../../constants/typography";
import { useThemedStyles } from "../../hooks/useThemedStyles";

type Variant = "regular" | "muted" | "italic";

interface Props {
	children: ReactNode;
	variant?: Variant;
	style?: object;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		regular: { ...typography.bodyRegular, color: colors.textPrimary },
		muted: { ...typography.bodyMuted, color: colors.textSecondary },
		italic: { ...typography.bodyItalic, color: colors.textSecondary },
	});

export function TextBody({ children, variant = "regular", style }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<Text
			style={[
				variant === "regular" && styles.regular,
				variant === "muted" && styles.muted,
				variant === "italic" && styles.italic,
				style,
			]}
		>
			{children}
		</Text>
	);
}
