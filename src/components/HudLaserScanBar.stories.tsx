import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import { HudLaserScanBar } from "./HudLaserScanBar";

const meta = {
	title: "SkyLog/Loading/HudLaserScanBar",
	component: HudLaserScanBar,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof HudLaserScanBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <HudLaserScanBar />,
};
