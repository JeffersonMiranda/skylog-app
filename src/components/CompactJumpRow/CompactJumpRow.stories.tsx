import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { withAltocumulusCanvas } from "../../storybook/decorators/altocumulusDecorator";
import { altocumulusTokens } from "../../storybook/tokens/altocumulusTokens";
import { CompactJumpRow } from "./CompactJumpRow";
import type { CompactJumpRowProps } from "./types";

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

const meta = {
	title: "Altocumulus/CompactJumpRow",
	component: CompactJumpRow,
	decorators: [withAltocumulusCanvas],
} satisfies Meta<typeof CompactJumpRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: mockJumps[0],
};

export const List: Story = {
	render: () => (
		<View
			style={{
				backgroundColor: altocumulusTokens.surface,
				borderRadius: altocumulusTokens.radiusCard,
				overflow: "hidden",
			}}
		>
			{mockJumps.map((jump) => (
				<CompactJumpRow key={jump.jumpNumber} {...jump} />
			))}
		</View>
	),
};
