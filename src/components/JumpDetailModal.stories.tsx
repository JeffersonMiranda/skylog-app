import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { withStorybookFullScreen } from "../storybook/decorators/storybookDecorator";
import { mockJump } from "../storybook/fixtures/mockData";
import { theme } from "../storybook/theme";
import { JumpDetailModal } from "./JumpDetailModal";

const meta = {
	title: "SkyLog/Logbook/JumpDetailModal",
	component: JumpDetailModal,
	decorators: [withStorybookFullScreen],
} satisfies Meta<typeof JumpDetailModal>;

export default meta;

type Story = StoryObj<typeof meta>;

function ModalDemo({ startOpen = true }: { startOpen?: boolean }) {
	const [visible, setVisible] = useState(startOpen);

	return (
		<View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
			{!visible ? (
				<Pressable onPress={() => setVisible(true)}>
					<Text style={{ color: theme.colors.text.main, fontSize: 16 }}>
						Open jump detail
					</Text>
				</Pressable>
			) : null}
			<JumpDetailModal
				jump={mockJump}
				visible={visible}
				onClose={() => setVisible(false)}
			/>
		</View>
	);
}

export const Open: Story = {
	render: () => <ModalDemo />,
};

export const Closed: Story = {
	render: () => <ModalDemo startOpen={false} />,
};
