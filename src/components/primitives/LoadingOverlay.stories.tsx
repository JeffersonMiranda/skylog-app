import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogFullScreen } from "../../storybook/decorators/skyLogDecorator";
import { LoadingOverlay } from "./LoadingOverlay";

const meta = {
	title: "SkyLog/Primitives/LoadingOverlay",
	component: LoadingOverlay,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof LoadingOverlay>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const WithMessage: Story = {
	args: { message: "Loading logbook data…" },
};
