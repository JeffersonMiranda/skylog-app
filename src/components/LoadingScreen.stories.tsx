import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import { LoadingScreen } from "./LoadingScreen";

const meta = {
	title: "SkyLog/Loading/LoadingScreen",
	component: LoadingScreen,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof LoadingScreen>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const WithMessage: Story = {
	args: { message: "Syncing jump data…" },
};
