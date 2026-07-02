import type { Meta, StoryObj } from "@storybook/react-native";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import { TacticalLoadingWorkspace } from "./TacticalLoadingWorkspace";

const meta = {
	title: "SkyLog/Loading/TacticalLoadingWorkspace",
	component: TacticalLoadingWorkspace,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof TacticalLoadingWorkspace>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => <TacticalLoadingWorkspace />,
};
