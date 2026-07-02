import { useState } from "react";
import { StyleSheet, TextInput, type TextInputProps } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { useTheme } from "../../hooks/useTheme";
import { useThemedStyles } from "../../hooks/useThemedStyles";

interface Props extends Omit<TextInputProps, "style"> {
	multiline?: boolean;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		input: {
			backgroundColor: colors.backgroundPrimary,
			borderColor: colors.borderSubtle,
			borderWidth: 1,
			borderRadius: 8,
			padding: 10,
			color: colors.textPrimary,
			fontSize: 14,
			marginBottom: 8,
		},
		focused: { borderColor: colors.actionPrimary },
		multiline: { minHeight: 80, textAlignVertical: "top" },
	});

export function InputField({ multiline, onFocus, onBlur, ...props }: Props) {
	const [focused, setFocused] = useState(false);
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);

	return (
		<TextInput
			{...props}
			multiline={multiline}
			placeholderTextColor={colors.textSecondary}
			style={[
				styles.input,
				focused && styles.focused,
				multiline && styles.multiline,
			]}
			onFocus={(e) => {
				setFocused(true);
				onFocus?.(e);
			}}
			onBlur={(e) => {
				setFocused(false);
				onBlur?.(e);
			}}
		/>
	);
}
