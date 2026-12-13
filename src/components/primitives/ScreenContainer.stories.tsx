import type { Meta, StoryObj } from "@storybook/react-native";
import { withStorybookFullScreen } from "../../storybook/decorators/storybookDecorator";
import { ScreenContainer } from "./ScreenContainer";
import { TextBody } from "./TextBody";
import { TextHeading } from "./TextHeading";

const meta = {
	title: "SkyLog/Primitives/ScreenContainer",
	component: ScreenContainer,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof ScreenContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<ScreenContainer>
			<TextHeading variant="h1" style={{ padding: 20 }}>
				SkyLog AI
			</TextHeading>
			<TextBody variant="muted" style={{ paddingHorizontal: 20 }}>
				Fixed layout with safe area insets.
			</TextBody>
		</ScreenContainer>
	),
};

export const Scrollable: Story = {
	render: () => (
		<ScreenContainer
			scrollable
			contentContainerStyle={{ padding: 20, gap: 12 }}
		>
			<TextHeading variant="h1">Scrollable Screen</TextHeading>
			{[
				"Logbook row placeholder #1",
				"Logbook row placeholder #2",
				"Logbook row placeholder #3",
				"Logbook row placeholder #4",
				"Logbook row placeholder #5",
				"Logbook row placeholder #6",
				"Logbook row placeholder #7",
				"Logbook row placeholder #8",
				"Logbook row placeholder #9",
				"Logbook row placeholder #10",
				"Logbook row placeholder #11",
				"Logbook row placeholder #12",
			].map((label) => (
				<TextBody key={label} variant="regular">
					{label}
				</TextBody>
			))}
		</ScreenContainer>
	),
};
