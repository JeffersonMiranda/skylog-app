import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { withSkyLogCanvas } from "../storybook/decorators/skyLogDecorator";
import { mockVolumes } from "../storybook/fixtures/mockData";
import { VolumeSelector } from "./VolumeSelector";

const meta = {
	title: "SkyLog/Logbook/VolumeSelector",
	component: VolumeSelector,
	decorators: [withSkyLogCanvas],
} satisfies Meta<typeof VolumeSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => {
		const [activeId, setActiveId] = useState(mockVolumes[0].id);
		return (
			<VolumeSelector
				volumes={mockVolumes}
				activeVolumeId={activeId}
				onSelect={setActiveId}
			/>
		);
	},
};
