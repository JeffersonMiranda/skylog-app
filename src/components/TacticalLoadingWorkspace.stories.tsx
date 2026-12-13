import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { TacticalLoadingWorkspace } from "./TacticalLoadingWorkspace";

const meta = {
	title: "SkyLog/Loading/TacticalLoadingWorkspace",
	component: TacticalLoadingWorkspace,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof TacticalLoadingWorkspace>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <TacticalLoadingWorkspace />,
};
