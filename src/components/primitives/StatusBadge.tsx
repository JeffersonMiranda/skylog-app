import { StyleSheet, Text, View } from "react-native";
import type { ColorPalette } from "../../constants/colors";
import { useThemedStyles } from "../../hooks/useThemedStyles";

type Variant = "verified" | "unverified";

interface Props {
	label: string;
	variant?: Variant;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		badge: {
			alignSelf: "flex-start",
			paddingHorizontal: 10,
			paddingVertical: 4,
			borderRadius: 20,
		},
		verified: { backgroundColor: colors.badgeVerifiedBg },
		unverified: { backgroundColor: colors.badgeUnverifiedBg },
		label: { fontSize: 12, fontWeight: "600" },
		labelVerified: { color: colors.actionPrimary },
		labelUnverified: { color: colors.actionDestructive },
	});

export function StatusBadge({ label, variant = "verified" }: Props) {
	const styles = useThemedStyles(createStyles);

	return (
		<View
			style={[
				styles.badge,
				variant === "verified" ? styles.verified : styles.unverified,
			]}
		>
			<Text
				style={[
					styles.label,
					variant === "verified"
						? styles.labelVerified
						: styles.labelUnverified,
				]}
			>
				{label}
			</Text>
		</View>
	);
}
