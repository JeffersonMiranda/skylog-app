import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { ScanProgressBar } from "./ScanProgressBar";

const meta = {
	title: "SkyLog/Loading/ScanProgressBar",
	component: ScanProgressBar,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof ScanProgressBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <ScanProgressBar />,
};
