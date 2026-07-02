import type { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { useThemedStyles } from "../../hooks/useThemedStyles";

interface Props {
	children: ReactNode;
	pressable?: boolean;
	onPress?: () => void;
	style?: object;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		card: {
			backgroundColor: colors.backgroundCard,
			borderColor: colors.borderSubtle,
			borderWidth: 1,
			borderRadius: 12,
		},
	});

export function Card({ children, pressable, onPress, style }: Props) {
	const styles = useThemedStyles(createStyles);
	const cardStyle = [styles.card, style];

	if (pressable) {
		return (
			<TouchableOpacity
				style={cardStyle}
				activeOpacity={0.75}
				onPress={onPress}
				disabled={!onPress}
			>
				{children}
			</TouchableOpacity>
		);
	}

	return <View style={cardStyle}>{children}</View>;
}
