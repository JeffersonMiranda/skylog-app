import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookCanvas } from "../../storybook/decorators/storybookDecorator";
import { InputField } from "./InputField";

const meta = {
	title: "SkyLog/Primitives/InputField",
	component: InputField,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof InputField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	args: {
		placeholder: "Aircraft type",
		defaultValue: "Cessna Caravan",
	},
};

export const Multiline: Story = {
	args: {
		placeholder: "Instructor notes",
		multiline: true,
		defaultValue: "Stable exit, good canopy control.",
	},
};
