import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { withStorybookCanvas } from "../storybook/decorators/storybookDecorator";
import { mockJumpGroup } from "../storybook/fixtures/mockData";
import { CollapsibleJumpGroup } from "./CollapsibleJumpGroup";

const meta = {
	title: "SkyLog/Logbook/CollapsibleJumpGroup",
	component: CollapsibleJumpGroup,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof CollapsibleJumpGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {
	args: {
		group: mockJumpGroup,
		expanded: false,
		onToggle: () => {},
		onJumpPress: () => {},
	},
};

export const Expanded: Story = {
	args: {
		group: mockJumpGroup,
		expanded: true,
		onToggle: () => {},
		onJumpPress: () => {},
	},
};

export const Interactive: Story = {
	render: () => {
		const [expanded, setExpanded] = useState(false);
		return (
			<CollapsibleJumpGroup
				group={mockJumpGroup}
				expanded={expanded}
				onToggle={() => setExpanded((v) => !v)}
				onJumpPress={() => {}}
			/>
		);
	},
};
