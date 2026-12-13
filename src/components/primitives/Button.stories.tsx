import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookCanvas } from "../../storybook/decorators/storybookDecorator";
import { Button } from "./Button";

const meta = {
	title: "SkyLog/Primitives/Button",
	component: Button,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: { title: "Scan Logbook", onPress: () => {} },
};

export const Secondary: Story = {
	args: {
		title: "Cancel",
		variant: "secondary",
		onPress: () => {},
	},
};

export const Destructive: Story = {
	args: {
		title: "Delete Entry",
		variant: "destructive",
		onPress: () => {},
	},
};

export const Disabled: Story = {
	args: {
		title: "Processing…",
		disabled: true,
		onPress: () => {},
	},
};
