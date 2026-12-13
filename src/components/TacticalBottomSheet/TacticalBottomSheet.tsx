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
import { fontSizes, fonts, theme } from "../../storybook/theme";
import type { InspectionSegment, TacticalBottomSheetProps } from "./types";

const { colors, layout } = theme;

interface ContextualPillStyle {
	bg: string;
	text: string;
	icon: string;
}

interface SegmentConfig {
	icon: LucideIcon;
	pill: ContextualPillStyle;
}

function SegmentPill({
	segment,
	config,
}: {
	segment: InspectionSegment;
	config: SegmentConfig;
}) {
	const Icon = config.icon;
	const { pill } = config;

	return (
		<View style={[styles.segment, { backgroundColor: pill.bg }]}>
			<View
				style={[
					styles.iconCircle,
					{ backgroundColor: colors.brand.accentLight },
				]}
			>
				<Icon size={20} color={pill.icon} strokeWidth={2} />
			</View>
			<View style={styles.segmentText}>
				<Text style={[styles.segmentLabel, { color: pill.text }]}>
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
						intensity={40}
						tint="dark"
						style={StyleSheet.absoluteFill}
						pointerEvents="none"
					/>
					<View style={styles.backdropTint} pointerEvents="none" />
				</Pressable>

				<Animated.View
					style={[
						styles.sheet,
						{
							paddingBottom: insets.bottom + layout.padding.cardInternal,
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
							<X size={20} color={colors.text.muted} strokeWidth={2} />
						</Pressable>
					</View>

					<Text style={styles.sheetTitle}>Jump Inspection</Text>

					<SegmentPill
						segment={aircraft}
						config={{
							icon: Plane,
							pill: colors.contextualPills.aircraft,
						}}
					/>
					<SegmentPill
						segment={equipment}
						config={{
							icon: Package,
							pill: colors.contextualPills.equipment,
						}}
					/>
					<SegmentPill
						segment={weather}
						config={{
							icon: CloudSun,
							pill: colors.contextualPills.weather,
						}}
					/>

					<View style={styles.signatureRow}>
						<PenLine
							size={14}
							color={colors.contextualPills.weather.icon}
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
		backgroundColor: "rgba(0, 0, 0, 0.45)",
	},
	sheetHeader: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		marginBottom: layout.padding.cardInternal,
	},
	handleHitArea: {
		flex: 1,
		alignItems: "center",
		paddingVertical: layout.padding.rowInternal,
	},
	closeButton: {
		position: "absolute",
		right: 0,
		top: 0,
		padding: layout.padding.rowInternal,
	},
	sheet: {
		backgroundColor: colors.surface,
		borderTopLeftRadius: layout.borderRadius.largeCard,
		borderTopRightRadius: layout.borderRadius.largeCard,
		borderTopWidth: 1,
		borderLeftWidth: 1,
		borderRightWidth: 1,
		borderColor: colors.border,
		paddingHorizontal: layout.padding.screen,
		paddingTop: layout.padding.cardInternal,
	},
	handle: {
		width: 40,
		height: 4,
		borderRadius: 2,
		backgroundColor: colors.border,
	},
	sheetTitle: {
		fontFamily: fonts.bold,
		fontSize: fontSizes.h2,
		color: colors.text.main,
		marginBottom: layout.padding.cardInternal,
	},
	segment: {
		flexDirection: "row",
		alignItems: "center",
		borderRadius: layout.borderRadius.pillButton,
		padding: layout.padding.cardInternal,
		marginBottom: layout.padding.rowInternal,
		gap: layout.padding.cardInternal,
	},
	iconCircle: {
		width: layout.borderRadius.avatar,
		height: layout.borderRadius.avatar,
		borderRadius: layout.borderRadius.avatar / 2,
		alignItems: "center",
		justifyContent: "center",
	},
	segmentText: { flex: 1 },
	segmentLabel: {
		fontFamily: fonts.semiBold,
		fontSize: fontSizes.caption,
		textTransform: "uppercase",
		letterSpacing: 0.6,
	},
	segmentValue: {
		fontFamily: fonts.bold,
		fontSize: fontSizes.bodyLarge,
		color: colors.text.main,
		marginTop: 2,
	},
	segmentDetail: {
		fontFamily: fonts.regular,
		fontSize: fontSizes.bodySmall,
		color: colors.text.muted,
		marginTop: 2,
	},
	signatureRow: {
		flexDirection: "row",
		alignItems: "center",
		gap: 6,
		marginTop: layout.padding.rowInternal,
		marginBottom: layout.padding.cardInternal,
	},
	signatureText: {
		fontFamily: fonts.regular,
		fontSize: fontSizes.bodySmall,
		color: colors.contextualPills.weather.text,
	},
	footer: {
		flexDirection: "row",
		gap: layout.padding.cardInternal,
	},
	ignoreButton: {
		flex: 1,
		paddingVertical: layout.padding.cardInternal,
		borderRadius: layout.borderRadius.pillButton,
		borderWidth: 1,
		borderColor: colors.border,
		alignItems: "center",
		backgroundColor: colors.surface,
	},
	ignoreLabel: {
		fontFamily: fonts.semiBold,
		fontSize: fontSizes.bodyLarge,
		color: colors.text.main,
	},
	shareButton: {
		flex: 1,
		paddingVertical: layout.padding.cardInternal,
		borderRadius: layout.borderRadius.pillButton,
		backgroundColor: colors.brand.primary,
		alignItems: "center",
	},
	shareLabel: {
		fontFamily: fonts.bold,
		fontSize: fontSizes.bodyLarge,
		color: colors.text.inverse,
	},
});
