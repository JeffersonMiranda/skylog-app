import { BlurView } from "expo-blur";
import {
	CloudSun,
	type LucideIcon,
	Package,
	PenLine,
	Plane,
	X,
} from "lucide-react-native";
import { useEffect, useRef } from "react";
import {
	Animated,
	Modal,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { altocumulusTokens } from "../../storybook/tokens/altocumulusTokens";
import type { InspectionSegment, TacticalBottomSheetProps } from "./types";

interface SegmentConfig {
	icon: LucideIcon;
	backgroundColor: string;
	foregroundColor: string;
}

function SegmentPill({
	segment,
	config,
}: {
	segment: InspectionSegment;
	config: SegmentConfig;
}) {
	const Icon = config.icon;

	return (
		<View style={[styles.segment, { backgroundColor: config.backgroundColor }]}>
			<View
				style={[
					styles.iconCircle,
					{ backgroundColor: `${config.foregroundColor}22` },
				]}
			>
				<Icon size={18} color={config.foregroundColor} strokeWidth={2} />
			</View>
			<View style={styles.segmentText}>
				<Text style={[styles.segmentLabel, { color: config.foregroundColor }]}>
					{segment.label}
				</Text>
				<Text style={styles.segmentValue}>{segment.value}</Text>
				{segment.detail ? (
					<Text style={styles.segmentDetail}>{segment.detail}</Text>
				) : null}
			</View>
		</View>
	);
}

export function TacticalBottomSheet({
	visible,
	onClose,
	onIgnore,
	onShare,
	aircraft,
	equipment,
	weather,
}: TacticalBottomSheetProps) {
	const insets = useSafeAreaInsets();
	const translateY = useRef(new Animated.Value(320)).current;

	useEffect(() => {
		if (visible) {
			Animated.spring(translateY, {
				toValue: 0,
				useNativeDriver: true,
				speed: 14,
				bounciness: 4,
			}).start();
		} else {
			translateY.setValue(320);
		}
	}, [visible, translateY]);

	const handleClose = () => {
		Animated.timing(translateY, {
			toValue: 320,
			duration: 220,
			useNativeDriver: true,
		}).start(({ finished }) => {
			if (finished) onClose();
		});
	};

	return (
		<Modal
			visible={visible}
			transparent
			animationType="none"
			onRequestClose={handleClose}
		>
			<View style={styles.overlay}>
				<Pressable style={styles.backdrop} onPress={handleClose}>
					<BlurView
						intensity={48}
						tint="light"
						style={StyleSheet.absoluteFill}
						pointerEvents="none"
					/>
					<View style={styles.backdropTint} pointerEvents="none" />
				</Pressable>

				<Animated.View
					style={[
						styles.sheet,
						{
							paddingBottom: insets.bottom + altocumulusTokens.spacingMd,
							transform: [{ translateY }],
						},
					]}
				>
					<View style={styles.sheetHeader}>
						<Pressable
							style={styles.handleHitArea}
							onPress={handleClose}
							accessibilityRole="button"
							accessibilityLabel="Close inspection sheet"
						>
							<View style={styles.handle} />
						</Pressable>
						<Pressable
							style={styles.closeButton}
							onPress={handleClose}
							hitSlop={12}
							accessibilityRole="button"
							accessibilityLabel="Close"
						>
							<X
								size={20}
								color={altocumulusTokens.textMuted}
								strokeWidth={2}
							/>
						</Pressable>
					</View>

					<Text style={styles.sheetTitle}>Jump Inspection</Text>

					<SegmentPill
						segment={aircraft}
						config={{
							icon: Plane,
							backgroundColor: altocumulusTokens.segmentGreenBg,
							foregroundColor: altocumulusTokens.segmentGreenFg,
						}}
					/>
					<SegmentPill
						segment={equipment}
						config={{
							icon: Package,
							backgroundColor: altocumulusTokens.segmentYellowBg,
							foregroundColor: altocumulusTokens.segmentYellowFg,
						}}
					/>
					<SegmentPill
						segment={weather}
						config={{
							icon: CloudSun,
							backgroundColor: altocumulusTokens.segmentPurpleBg,
							foregroundColor: altocumulusTokens.segmentPurpleFg,
						}}
					/>

					<View style={styles.signatureRow}>
						<PenLine
							size={14}
							color={altocumulusTokens.segmentPurpleFg}
							strokeWidth={2}
						/>
						<Text style={styles.signatureText}>
							Instructor signature on file
						</Text>
					</View>

					<View style={styles.footer}>
						<Pressable
							style={styles.ignoreButton}
							onPress={() => {
								onIgnore();
								handleClose();
							}}
						>
							<Text style={styles.ignoreLabel}>Ignore</Text>
						</Pressable>
						<Pressable style={styles.shareButton} onPress={onShare}>
							<Text style={styles.shareLabel}>Share</Text>
						</Pressable>
					</View>
				</Animated.View>
			</View>
		</Modal>
	);
}

const styles = StyleSheet.create({
	overlay: {
		flex: 1,
		justifyContent: "flex-end",
	},
	backdrop: {
		...StyleSheet.absoluteFillObject,
	},
	backdropTint: {
		...StyleSheet.absoluteFillObject,
		backgroundColor: "rgba(10, 17, 40, 0.18)",
	},
	sheetHeader: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		marginBottom: altocumulusTokens.spacingMd,
	},
	handleHitArea: {
		flex: 1,
		alignItems: "center",
		paddingVertical: altocumulusTokens.spacingSm,
	},
	closeButton: {
		position: "absolute",
		right: 0,
		top: 0,
		padding: altocumulusTokens.spacingSm,
	},
	sheet: {
		backgroundColor: altocumulusTokens.surface,
		borderTopLeftRadius: 24,
		borderTopRightRadius: 24,
		paddingHorizontal: altocumulusTokens.spacingLg,
		paddingTop: altocumulusTokens.spacingMd,
	},
	handle: {
		width: 40,
		height: 4,
		borderRadius: 2,
		backgroundColor: altocumulusTokens.background,
	},
	sheetTitle: {
		fontFamily: altocumulusTokens.fontBold,
		fontSize: 18,
		color: altocumulusTokens.textMain,
		marginBottom: altocumulusTokens.spacingMd,
	},
	segment: {
		flexDirection: "row",
		alignItems: "center",
		borderRadius: altocumulusTokens.radiusPill,
		padding: altocumulusTokens.spacingMd,
		marginBottom: altocumulusTokens.spacingSm,
		gap: altocumulusTokens.spacingMd,
	},
	iconCircle: {
		width: 36,
		height: 36,
		borderRadius: 18,
		alignItems: "center",
		justifyContent: "center",
	},
	segmentText: { flex: 1 },
	segmentLabel: {
		fontFamily: altocumulusTokens.fontSemiBold,
		fontSize: 11,
		textTransform: "uppercase",
		letterSpacing: 0.6,
	},
	segmentValue: {
		fontFamily: altocumulusTokens.fontBold,
		fontSize: 15,
		color: altocumulusTokens.textMain,
		marginTop: 2,
	},
	segmentDetail: {
		fontFamily: altocumulusTokens.fontRegular,
		fontSize: 12,
		color: altocumulusTokens.textMuted,
		marginTop: 2,
	},
	signatureRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		marginTop: altocumulusTokens.spacingSm,
		marginBottom: altocumulusTokens.spacingMd,
	},
	signatureText: {
		fontFamily: altocumulusTokens.fontRegular,
		fontSize: 12,
		color: altocumulusTokens.segmentPurpleFg,
	},
	footer: {
		flexDirection: "row",
		gap: altocumulusTokens.spacingMd,
	},
	ignoreButton: {
		flex: 1,
		paddingVertical: 14,
		borderRadius: altocumulusTokens.radiusPill,
		borderWidth: 1,
		borderColor: altocumulusTokens.textMuted,
		alignItems: "center",
		backgroundColor: altocumulusTokens.surface,
	},
	ignoreLabel: {
		fontFamily: altocumulusTokens.fontSemiBold,
		fontSize: 15,
		color: altocumulusTokens.textMain,
	},
	shareButton: {
		flex: 1,
		paddingVertical: 14,
		borderRadius: altocumulusTokens.radiusPill,
		backgroundColor: altocumulusTokens.primaryAccent,
		alignItems: "center",
	},
	shareLabel: {
		fontFamily: altocumulusTokens.fontBold,
		fontSize: 15,
		color: altocumulusTokens.surface,
	},
});
