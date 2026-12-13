import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { withStorybookCanvas } from "../storybook/decorators/storybookDecorator";
import { mockJump } from "../storybook/fixtures/mockData";
import type { Jump } from "../types/jump";
import { JumpEditForm } from "./JumpEditForm";

const meta = {
	title: "SkyLog/Logbook/JumpEditForm",
	component: JumpEditForm,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof JumpEditForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => {
		const [jump, setJump] = useState<Jump>(mockJump);
		return (
			<JumpEditForm
				jump={jump}
				index={0}
				onChangeField={(_, field, value) =>
					setJump((prev) => ({ ...prev, [field]: value }))
				}
			/>
		);
	},
};
