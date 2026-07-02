import type { ReactNode } from "react";
import { StyleSheet, Text } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { typography } from "../../constants/typography";
import { useThemedStyles } from "../../hooks/useThemedStyles";

type Variant = "huge" | "metric";

interface Props {
	children: ReactNode;
	variant?: Variant;
	style?: object;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		huge: { ...typography.displayHuge, color: colors.actionPrimary },
		metric: { ...typography.displayMetric, color: colors.textPrimary },
	});

export function TextDisplay({ children, variant = "metric", style }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<Text style={[variant === "huge" ? styles.huge : styles.metric, style]}>
			{children}
		</Text>
	);
}
