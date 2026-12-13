import type { Meta, StoryObj } from "@storybook/react-native";
import { StyleSheet } from "react-native";
import { withStorybookCanvas } from "../../storybook/decorators/storybookDecorator";
import { Card } from "./Card";
import { TextBody } from "./TextBody";

const meta = {
	title: "SkyLog/Primitives/Card",
	component: Card,
	decorators: [withStorybookCanvas],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
	render: () => (
		<Card style={styles.card}>
			<TextBody variant="regular">Volume 6 · Jumps 2501–3000</TextBody>
			<TextBody variant="muted">42h 15m total flight time</TextBody>
		</Card>
	),
};

export const Pressable: Story = {
	render: () => (
		<Card pressable onPress={() => {}} style={styles.card}>
			<TextBody variant="regular">Tap to open volume</TextBody>
		</Card>
	),
};

const styles = StyleSheet.create({
	card: { padding: 16, gap: 6 },
});
