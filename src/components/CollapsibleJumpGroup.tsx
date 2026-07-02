import { useEffect, useRef } from "react";
import {
	Animated,
	LayoutAnimation,
	Platform,
	Pressable,
	StyleSheet,
	UIManager,
	View,
} from "react-native";
import type { JumpGroup } from "../utils/groupJumps";
import type { Jump } from "../types/jump";
import type { ColorPalette } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { hapticLight } from "../services/haptics";
import { CompactJumpRow } from "./CompactJumpRow";
import { TextBody } from "./primitives/TextBody";

if (
	Platform.OS === "android" &&
	UIManager.setLayoutAnimationEnabledExperimental
) {
	UIManager.setLayoutAnimationEnabledExperimental(true);
}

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
		title: { fontFamily: fonts.bold, flex: 1 },
		chevron: { color: colors.textSecondary, fontSize: 12 },
		body: { overflow: "hidden" },
	});

export function CollapsibleJumpGroup({
	group,
	expanded,
	onToggle,
	onJumpPress,
}: Props) {
	const styles = useThemedStyles(createStyles);
	const rotate = useRef(new Animated.Value(expanded ? 1 : 0)).current;

	useEffect(() => {
		Animated.timing(rotate, {
			toValue: expanded ? 1 : 0,
			duration: 200,
			useNativeDriver: true,
		}).start();
	}, [expanded, rotate]);

	const chevronRotate = rotate.interpolate({
		inputRange: [0, 1],
		outputRange: ["0deg", "90deg"],
	});

	const handleToggle = () => {
		LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
		hapticLight();
		onToggle();
	};

	return (
		<View style={styles.container}>
			<Pressable style={styles.header} onPress={handleToggle}>
				<TextBody variant="regular" style={styles.title}>
					{group.title}
				</TextBody>
				<Animated.Text
					style={[styles.chevron, { transform: [{ rotate: chevronRotate }] }]}
				>
					▸
				</Animated.Text>
			</Pressable>

			{expanded && (
				<View style={styles.body}>
					{group.jumps.map((jump) => (
						<CompactJumpRow
							key={jump.jumpNumber}
							jump={jump}
							onPress={onJumpPress}
						/>
					))}
				</View>
			)}
		</View>
	);
}
