import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogCanvas } from "../storybook/decorators/skyLogDecorator";
import { mockJump } from "../storybook/fixtures/mockData";
import { LegacyCompactJumpRow } from "./LegacyCompactJumpRow";

const meta = {
	title: "SkyLog/Logbook/LegacyCompactJumpRow",
	component: LegacyCompactJumpRow,
	decorators: [withSkyLogCanvas],
} satisfies Meta<typeof LegacyCompactJumpRow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		jump: mockJump,
		onPress: () => {},
	},
};

export const List: Story = {
	render: () => (
		<>
			<LegacyCompactJumpRow jump={mockJump} onPress={() => {}} />
		</>
	),
};
