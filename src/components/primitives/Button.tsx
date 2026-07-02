import { StyleSheet, Text, TouchableOpacity } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { fonts } from "../../constants/typography";
import { useThemedStyles } from "../../hooks/useThemedStyles";

type Variant = "primary" | "secondary" | "destructive";

interface Props {
	title: string;
	onPress: () => void;
	variant?: Variant;
	disabled?: boolean;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		base: {
			borderRadius: 10,
			paddingVertical: 14,
			paddingHorizontal: 20,
			alignItems: "center",
			justifyContent: "center",
		},
		primary: { backgroundColor: colors.actionPrimary },
		secondary: {
			backgroundColor: "transparent",
			borderWidth: 1,
			borderColor: colors.borderSubtle,
		},
		destructive: { backgroundColor: colors.actionDestructive },
		disabled: { opacity: 0.5 },
		label: { fontSize: 16, fontFamily: fonts.bold },
		labelPrimary: { color: colors.textOnPrimary },
		labelSecondary: { color: colors.textPrimary },
		labelDestructive: { color: colors.textPrimary },
	});

export function Button({
	title,
	onPress,
	variant = "primary",
	disabled,
}: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<TouchableOpacity
			style={[
				styles.base,
				variant === "primary" && styles.primary,
				variant === "secondary" && styles.secondary,
				variant === "destructive" && styles.destructive,
				disabled && styles.disabled,
			]}
			onPress={onPress}
			activeOpacity={0.8}
			disabled={disabled}
		>
			<Text
				style={[
					styles.label,
					variant === "primary" && styles.labelPrimary,
					variant === "secondary" && styles.labelSecondary,
					variant === "destructive" && styles.labelDestructive,
				]}
			>
				{title}
			</Text>
		</TouchableOpacity>
	);
}
