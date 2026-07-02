import { Modal, Pressable, StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import type { ColorPalette } from "../constants/colors";
import { layout } from "../constants/layout";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { TextBody } from "./primitives/TextBody";
import { TextDisplay } from "./primitives/TextDisplay";
import { TextHeading } from "./primitives/TextHeading";

interface Props {
	jump: Jump | null;
	visible: boolean;
	onClose: () => void;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		overlay: {
			flex: 1,
			backgroundColor: "rgba(0,0,0,0.6)",
			justifyContent: "flex-end",
		},
		sheet: {
			backgroundColor: colors.backgroundCard,
			borderTopLeftRadius: layout.focusCardRadius,
			borderTopRightRadius: layout.focusCardRadius,
			borderWidth: 1,
			borderColor: colors.borderSubtle,
			padding: 24,
			paddingBottom: 40,
		},
		header: { marginBottom: 20 },
		row: { marginBottom: 12 },
		notes: {
			marginTop: 8,
			paddingTop: 12,
			borderTopWidth: 1,
			borderTopColor: colors.borderSubtle,
		},
		close: {
			marginTop: 20,
			alignItems: "center",
			paddingVertical: 12,
		},
	});

export function JumpDetailModal({ jump, visible, onClose }: Props) {
	const styles = useThemedStyles(createStyles);

	if (!jump) return null;

	return (
		<Modal
			visible={visible}
			transparent
			animationType="slide"
			onRequestClose={onClose}
		>
			<Pressable style={styles.overlay} onPress={onClose}>
				<Pressable style={styles.sheet} onPress={(e) => e.stopPropagation()}>
					<View style={styles.header}>
						<TextDisplay variant="huge">#{jump.jumpNumber}</TextDisplay>
						<TextHeading variant="h2">{jump.date}</TextHeading>
					</View>

					<View style={styles.row}>
						<TextBody variant="muted">Location</TextBody>
						<TextBody variant="regular">{jump.local}</TextBody>
					</View>
					<View style={styles.row}>
						<TextBody variant="muted">Aircraft</TextBody>
						<TextBody variant="regular">{jump.aircraft}</TextBody>
					</View>
					<View style={styles.row}>
						<TextBody variant="muted">Altitude</TextBody>
						<TextDisplay variant="metric">
							{jump.altitudeExitFeet} ft
						</TextDisplay>
					</View>
					<View style={styles.row}>
						<TextBody variant="muted">Freefall</TextBody>
						<TextDisplay variant="metric">
							{jump.freefallTimeSeconds}s
						</TextDisplay>
					</View>

					{jump.instructorNotes ? (
						<View style={styles.notes}>
							<TextBody variant="muted">Instructor Notes</TextBody>
							<TextBody variant="italic" style={{ marginTop: 6 }}>
								{jump.instructorNotes}
							</TextBody>
						</View>
					) : null}

					<Pressable style={styles.close} onPress={onClose}>
						<TextBody variant="regular">Close</TextBody>
					</Pressable>
				</Pressable>
			</Pressable>
		</Modal>
	);
}
