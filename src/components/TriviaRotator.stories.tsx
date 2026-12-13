import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { TriviaRotator } from "./TriviaRotator";

const meta = {
	title: "SkyLog/Loading/TriviaRotator",
	component: TriviaRotator,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof TriviaRotator>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <TriviaRotator />,
};
