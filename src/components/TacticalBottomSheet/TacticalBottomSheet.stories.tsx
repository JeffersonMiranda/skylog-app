import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { withAltocumulusFullScreen } from "../../storybook/decorators/altocumulusDecorator";
import { altocumulusTokens } from "../../storybook/tokens/altocumulusTokens";
import { CompactJumpRow } from "../CompactJumpRow/CompactJumpRow";
import type { CompactJumpRowProps } from "../CompactJumpRow/types";
import { TacticalBottomSheet } from "./TacticalBottomSheet";
import type { InspectionSegment } from "./types";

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
		<View style={{ flex: 1, backgroundColor: altocumulusTokens.background }}>
			<Text
				style={{
					fontFamily: altocumulusTokens.fontBold,
					fontSize: 16,
					color: altocumulusTokens.textMain,
					padding: altocumulusTokens.spacingMd,
				}}
			>
				Tap a jump to inspect
			</Text>
			<ScrollView
				contentContainerStyle={{
					paddingHorizontal: altocumulusTokens.spacingMd,
				}}
			>
				<View
					style={{
						backgroundColor: altocumulusTokens.surface,
						borderRadius: altocumulusTokens.radiusCard,
						overflow: "hidden",
					}}
				>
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
		<View style={{ flex: 1, backgroundColor: altocumulusTokens.background }}>
			{!visible ? (
				<Pressable
					onPress={() => setVisible(true)}
					style={{
						margin: altocumulusTokens.spacingMd,
						padding: altocumulusTokens.spacingMd,
						borderRadius: altocumulusTokens.radiusPill,
						backgroundColor: altocumulusTokens.surface,
						alignItems: "center",
					}}
				>
					<Text
						style={{
							fontFamily: altocumulusTokens.fontSemiBold,
							color: altocumulusTokens.textMain,
						}}
					>
						Open bottom sheet
					</Text>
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

const meta = {
	title: "Altocumulus/TacticalBottomSheet",
	component: TacticalBottomSheet,
	decorators: [withAltocumulusFullScreen],
} satisfies Meta<typeof TacticalBottomSheet>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
	render: () => <InteractiveDemo />,
};

export const Open: Story = {
	render: () => <OpenDemo />,
};
