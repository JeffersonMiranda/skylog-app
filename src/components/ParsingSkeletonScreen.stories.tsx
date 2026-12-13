import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { ParsingSkeletonScreen } from "./ParsingSkeletonScreen";

const meta = {
	title: "SkyLog/Loading/ParsingSkeletonScreen",
	component: ParsingSkeletonScreen,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof ParsingSkeletonScreen>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {},
};

export const WithMessage: Story = {
	args: { message: "Decoding handwritten logbook entries…" },
};
