import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { withStorybookCanvas } from "../../storybook/decorators/storybookDecorator";
import { StatusBadge } from "./StatusBadge";

const meta = {
	title: "SkyLog/Primitives/StatusBadge",
	component: StatusBadge,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof StatusBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Verified: Story = {
	args: { label: "Verified", variant: "verified" },
};

export const Unverified: Story = {
	args: { label: "Needs Review", variant: "unverified" },
};

export const Both: Story = {
	render: () => (
		<View style={{ flexDirection: "row", gap: 8 }}>
			<StatusBadge label="Verified" variant="verified" />
			<StatusBadge label="Unverified" variant="unverified" />
		</View>
	),
};
