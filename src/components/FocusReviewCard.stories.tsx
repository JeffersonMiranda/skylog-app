import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { withStorybookCanvas } from "../storybook/decorators/storybookDecorator";
import { mockJump } from "../storybook/fixtures/mockData";
import type { Jump } from "../types/jump";
import { FocusReviewCard } from "./FocusReviewCard";

const meta = {
	title: "SkyLog/Logbook/FocusReviewCard",
	component: FocusReviewCard,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof FocusReviewCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => {
		const [jump, setJump] = useState<Jump>(mockJump);
		return (
			<FocusReviewCard
				jump={jump}
				index={0}
				onChangeField={(_, field, value) =>
					setJump((prev) => ({ ...prev, [field]: value }))
				}
			/>
		);
	},
};
