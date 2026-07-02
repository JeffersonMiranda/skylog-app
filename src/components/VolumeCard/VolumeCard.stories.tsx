import type { Meta, StoryObj } from "@storybook/react-native";
import { withAltocumulusCanvas } from "../../storybook/decorators/altocumulusDecorator";
import type { VolumeCardProps } from "./types";
import { VolumeCard } from "./VolumeCard";
import { VolumeList } from "./VolumeList";

const mockVolumes: VolumeCardProps[] = [
	{
		volumeNumber: 6,
		jumpRangeStart: 2501,
		jumpRangeEnd: 3000,
		dateStart: "Jan 2021",
		dateEnd: "Mar 2024",
		totalFlightHours: "42h 15m",
	},
	{
		volumeNumber: 5,
		jumpRangeStart: 2001,
		jumpRangeEnd: 2500,
		dateStart: "Aug 2018",
		dateEnd: "Dec 2020",
		totalFlightHours: "38h 50m",
	},
	{
		volumeNumber: 4,
		jumpRangeStart: 1501,
		jumpRangeEnd: 2000,
		dateStart: "Mar 2016",
		dateEnd: "Jul 2018",
		totalFlightHours: "31h 05m",
	},
	{
		volumeNumber: 3,
		jumpRangeStart: 1001,
		jumpRangeEnd: 1500,
		dateStart: "Nov 2013",
		dateEnd: "Feb 2016",
		totalFlightHours: "24h 40m",
	},
	{
		volumeNumber: 2,
		jumpRangeStart: 501,
		jumpRangeEnd: 1000,
		dateStart: "Jun 2011",
		dateEnd: "Oct 2013",
		totalFlightHours: "18h 22m",
	},
];

const meta = {
	title: "Altocumulus/VolumeCard",
	component: VolumeCard,
	decorators: [withAltocumulusCanvas],
} satisfies Meta<typeof VolumeCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: mockVolumes[0],
};

export const ArchiveStack: Story = {
	render: () => <VolumeList volumes={mockVolumes} />,
};
