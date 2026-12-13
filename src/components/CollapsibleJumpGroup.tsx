import { ChevronDown, ChevronUp } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Animated, Easing, Pressable, StyleSheet, View } from "react-native";
import type { ColorPalette } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useTheme } from "../hooks/useTheme";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { hapticLight } from "../services/haptics";
import type { Jump } from "../types/jump";
import type { JumpGroup } from "../utils/groupJumps";
import { LegacyCompactJumpRow } from "./LegacyCompactJumpRow";
import { TextBody } from "./primitives/TextBody";

const EXPAND_DURATION = 280;

interface Props {
	group: JumpGroup;
	expanded: boolean;
	onToggle: () => void;
	onJumpPress: (jump: Jump) => void;
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		container: {
			marginBottom: 12,
			borderRadius: 12,
			overflow: "hidden",
			borderWidth: 1,
			borderColor: colors.borderSubtle,
			backgroundColor: colors.backgroundCard,
		},
		header: {
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
			paddingHorizontal: 16,
			paddingVertical: 14,
			backgroundColor: colors.backgroundCard,
		},
		title: { fontFamily: fonts.bold, flex: 1, paddingRight: 8 },
		body: { overflow: "hidden" },
		collapsed: { height: 0 },
	});

export function CollapsibleJumpGroup({
	group,
	expanded,
	onToggle,
	onJumpPress,
}: Props) {
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);
	const [trackedCount, setTrackedCount] = useState(group.jumps.length);
	const [contentHeight, setContentHeight] = useState(0);
	const animatedHeight = useRef(new Animated.Value(0)).current;

	if (trackedCount !== group.jumps.length) {
		setTrackedCount(group.jumps.length);
		setContentHeight(0);
	}

	const measuredHeight =
		trackedCount === group.jumps.length ? contentHeight : 0;

	useEffect(() => {
		if (measuredHeight === 0) return;

		Animated.timing(animatedHeight, {
			toValue: expanded ? measuredHeight : 0,
			duration: EXPAND_DURATION,
			easing: Easing.out(Easing.cubic),
			useNativeDriver: false,
		}).start();
	}, [expanded, measuredHeight, animatedHeight]);

	const handleToggle = () => {
		hapticLight();
		onToggle();
	};

	const handleLayout = (height: number) => {
		// A collapsed body is forced to height 0. Android then reports that
		// clipped height, which would freeze the accordion shut.
		if (!expanded || measuredHeight > 0) return;
		const nextHeight = Math.round(height);
		if (nextHeight <= 0) return;
		animatedHeight.setValue(nextHeight);
		setContentHeight(nextHeight);
	};

	const ChevronIcon = expanded ? ChevronUp : ChevronDown;
	const bodyStyle =
		measuredHeight > 0
			? { height: animatedHeight }
			: expanded
				? null
				: styles.collapsed;

	return (
		<View style={styles.container}>
			<Pressable style={styles.header} onPress={handleToggle}>
				<TextBody variant="regular" style={styles.title}>
					{group.title}
				</TextBody>
				<ChevronIcon size={20} color={colors.textSecondary} strokeWidth={2} />
			</Pressable>

			<Animated.View
				style={[styles.body, bodyStyle]}
				pointerEvents={expanded ? "auto" : "none"}
			>
				<View
					collapsable={false}
					onLayout={(event) => {
						handleLayout(event.nativeEvent.layout.height);
					}}
				>
					{group.jumps.map((jump) => (
						<LegacyCompactJumpRow
							key={jump.jumpNumber}
							jump={jump}
							onPress={onJumpPress}
						/>
					))}
				</View>
			</Animated.View>
		</View>
	);
}
