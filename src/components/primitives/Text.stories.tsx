import type { Meta, StoryObj } from "@storybook/react-native";
import { View } from "react-native";
import { withStorybookCanvas } from "../../storybook/decorators/storybookDecorator";
import { TextBody } from "./TextBody";
import { TextDisplay } from "./TextDisplay";
import { TextHeading } from "./TextHeading";

const meta = {
	title: "SkyLog/Primitives/Text",
	component: TextHeading,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof TextHeading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AllVariants: Story = {
	render: () => (
		<View style={{ gap: 12 }}>
			<TextHeading variant="h1">SkyLog AI</TextHeading>
			<TextHeading variant="h2">March 2026 · Boituva</TextHeading>
			<TextDisplay variant="huge">#2847</TextDisplay>
			<TextDisplay variant="metric">13,500 ft</TextDisplay>
			<TextBody variant="regular">Cessna Caravan · 62s freefall</TextBody>
			<TextBody variant="muted">Verified instructor signature</TextBody>
			<TextBody variant="italic">Good arch, stable exit.</TextBody>
		</View>
	),
};

export const HeadingH1: Story = {
	args: { children: "SkyLog AI", variant: "h1" },
};

export const HeadingH2: Story = {
	args: { children: "Jump Review", variant: "h2" },
};
