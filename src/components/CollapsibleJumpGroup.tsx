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
		bodyInner: {},
	});

export function CollapsibleJumpGroup({
	group,
	expanded,
	onToggle,
	onJumpPress,
}: Props) {
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);
	const [contentHeight, setContentHeight] = useState(0);
	const animatedHeight = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		if (contentHeight === 0) return;

		Animated.timing(animatedHeight, {
			toValue: expanded ? contentHeight : 0,
			duration: EXPAND_DURATION,
			easing: Easing.out(Easing.cubic),
			useNativeDriver: false,
		}).start();
	}, [expanded, contentHeight, animatedHeight]);

	const handleToggle = () => {
		hapticLight();
		onToggle();
	};

	const ChevronIcon = expanded ? ChevronUp : ChevronDown;

	return (
		<View style={styles.container}>
			<Pressable style={styles.header} onPress={handleToggle}>
				<TextBody variant="regular" style={styles.title}>
					{group.title}
				</TextBody>
				<ChevronIcon size={20} color={colors.textSecondary} strokeWidth={2} />
			</Pressable>

			<Animated.View style={[styles.body, { height: animatedHeight }]}>
				<View
					style={styles.bodyInner}
					onLayout={(e) => {
						const height = e.nativeEvent.layout.height;
						if (height > 0 && height !== contentHeight) {
							setContentHeight(height);
							if (expanded) animatedHeight.setValue(height);
						}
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
