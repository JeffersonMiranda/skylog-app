import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { withStorybookFullScreen } from "../../storybook/decorators/storybookDecorator";
import { fontSizes, fonts, theme, themeStyles } from "../../storybook/theme";
import { CompactJumpRow } from "../CompactJumpRow/CompactJumpRow";
import type { CompactJumpRowProps } from "../CompactJumpRow/types";
import { TacticalBottomSheet } from "./TacticalBottomSheet";
import type { InspectionSegment } from "./types";

const { colors, layout } = theme;

const mockJumps: CompactJumpRowProps[] = [
	{
		jumpNumber: 2847,
		date: "12 Mar 2026",
		jumpType: "Freefall",
		dropzone: "Boituva",
	},
	{
		jumpNumber: 2846,
		date: "11 Mar 2026",
		jumpType: "Wingsuit",
		dropzone: "Fly Up",
	},
	{
		jumpNumber: 2845,
		date: "08 Mar 2026",
		jumpType: "Tandem",
		dropzone: "Skydive Chicago",
	},
];

function buildSegments(jump: CompactJumpRowProps): {
	aircraft: InspectionSegment;
	equipment: InspectionSegment;
	weather: InspectionSegment;
} {
	return {
		aircraft: {
			label: "Aircraft",
			value: "Cessna Caravan",
			detail: `Jump #${jump.jumpNumber} · ${jump.dropzone}`,
		},
		equipment: {
			label: "Equipment",
			value: "Sabre 3 · 150",
			detail: `${jump.jumpType} configuration`,
		},
		weather: {
			label: "Weather & Signatures",
			value: "Clear · 8 kt NW",
			detail: `Logged ${jump.date}`,
		},
	};
}

function InteractiveDemo() {
	const [visible, setVisible] = useState(false);
	const [selected, setSelected] = useState<CompactJumpRowProps | null>(null);

	const segments = selected ? buildSegments(selected) : null;

	return (
		<View style={storyStyles.screen}>
			<Text style={storyStyles.hint}>Tap a jump to inspect</Text>
			<ScrollView
				contentContainerStyle={{
					paddingHorizontal: layout.padding.screen,
				}}
			>
				<View style={themeStyles.mediumCard}>
					{mockJumps.map((jump) => (
						<CompactJumpRow
							key={jump.jumpNumber}
							{...jump}
							onPress={() => {
								setSelected(jump);
								setVisible(true);
							}}
						/>
					))}
				</View>
			</ScrollView>

			{segments ? (
				<TacticalBottomSheet
					visible={visible}
					onClose={() => setVisible(false)}
					onIgnore={() => setVisible(false)}
					onShare={() => {}}
					aircraft={segments.aircraft}
					equipment={segments.equipment}
					weather={segments.weather}
				/>
			) : null}
		</View>
	);
}

function OpenDemo() {
	const [visible, setVisible] = useState(true);
	const segments = buildSegments(mockJumps[0]);

	return (
		<View style={storyStyles.screen}>
			{!visible ? (
				<Pressable
					onPress={() => setVisible(true)}
					style={storyStyles.reopenButton}
				>
					<Text style={storyStyles.reopenLabel}>Open bottom sheet</Text>
				</Pressable>
			) : null}

			<TacticalBottomSheet
				visible={visible}
				onClose={() => setVisible(false)}
				onIgnore={() => setVisible(false)}
				onShare={() => {}}
				aircraft={segments.aircraft}
				equipment={segments.equipment}
				weather={segments.weather}
			/>
		</View>
	);
}

const storyStyles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: colors.background,
	},
	hint: {
		fontFamily: fonts.bold,
		fontSize: fontSizes.bodyLarge,
		color: colors.text.main,
		padding: layout.padding.screen,
	},
	reopenButton: {
		margin: layout.padding.screen,
		padding: layout.padding.cardInternal,
		borderRadius: layout.borderRadius.pillButton,
		backgroundColor: colors.surface,
		borderWidth: 1,
		borderColor: colors.border,
		alignItems: "center",
	},
	reopenLabel: {
		fontFamily: fonts.semiBold,
		color: colors.text.main,
	},
});

const meta = {
	title: "SkyLog/Logbook/TacticalBottomSheet",
	component: TacticalBottomSheet,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof TacticalBottomSheet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
	render: () => <InteractiveDemo />,
};

export const Open: Story = {
	render: () => <OpenDemo />,
};
