import { ChevronDown, ChevronUp } from "lucide-react-native";
import {
	LayoutAnimation,
	Platform,
	Pressable,
	StyleSheet,
	UIManager,
	View,
} from "react-native";
import type { ColorPalette } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useTheme } from "../hooks/useTheme";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { hapticLight } from "../services/haptics";
import type { Jump } from "../types/jump";
import type { JumpGroup } from "../utils/groupJumps";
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
		title: { fontFamily: fonts.bold, flex: 1, paddingRight: 8 },
		body: { overflow: "hidden" },
	});

export function CollapsibleJumpGroup({
	group,
	expanded,
	onToggle,
	onJumpPress,
}: Props) {
	const { colors } = useTheme();
	const styles = useThemedStyles(createStyles);

	const handleToggle = () => {
		LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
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
