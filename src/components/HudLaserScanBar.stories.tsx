import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { HudLaserScanBar } from "./HudLaserScanBar";

const meta = {
	title: "SkyLog/Loading/HudLaserScanBar",
	component: HudLaserScanBar,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof HudLaserScanBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <HudLaserScanBar />,
};
