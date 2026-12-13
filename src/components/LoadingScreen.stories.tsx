import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { LoadingScreen } from "./LoadingScreen";

const meta = {
	title: "SkyLog/Loading/LoadingScreen",
	component: LoadingScreen,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof LoadingScreen>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const WithMessage: Story = {
	args: { message: "Syncing jump data…" },
};
