import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { withStorybookCanvas } from "../../storybook/decorators/storybookDecorator";
import { themeStyles } from "../../storybook/theme";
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
	title: "SkyLog/Logbook/CompactJumpRow",
	component: CompactJumpRow,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof CompactJumpRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: mockJumps[0],
};

export const List: Story = {
	render: () => (
		<View style={themeStyles.mediumCard}>
			{mockJumps.map((jump) => (
				<CompactJumpRow key={jump.jumpNumber} {...jump} />
			))}
		</View>
	),
};
