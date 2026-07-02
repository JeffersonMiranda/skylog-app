import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import { ScanProgressBar } from "./ScanProgressBar";

const meta = {
	title: "SkyLog/Loading/ScanProgressBar",
	component: ScanProgressBar,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof ScanProgressBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <ScanProgressBar />,
};
