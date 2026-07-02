import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import { ParsingSkeletonScreen } from "./ParsingSkeletonScreen";

const meta = {
	title: "SkyLog/Loading/ParsingSkeletonScreen",
	component: ParsingSkeletonScreen,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof ParsingSkeletonScreen>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const WithMessage: Story = {
	args: { message: "Decoding handwritten logbook entries…" },
};
