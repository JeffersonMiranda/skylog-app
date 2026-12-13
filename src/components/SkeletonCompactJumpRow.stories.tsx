import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { withStorybookCanvas } from "../storybook/decorators/storybookDecorator";
import { SkeletonCompactJumpRow } from "./SkeletonCompactJumpRow";

const meta = {
	title: "SkyLog/Loading/SkeletonCompactJumpRow",
	component: SkeletonCompactJumpRow,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof SkeletonCompactJumpRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <SkeletonCompactJumpRow />,
};

export const List: Story = {
	render: () => (
		<View style={{ borderRadius: 12, overflow: "hidden" }}>
			<SkeletonCompactJumpRow />
			<SkeletonCompactJumpRow />
			<SkeletonCompactJumpRow />
		</View>
	),
};
