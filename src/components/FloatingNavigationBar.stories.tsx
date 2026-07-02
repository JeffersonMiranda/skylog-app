import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { View } from "react-native";
import { darkColors } from "../constants/colors";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import { FloatingNavigationBar, type Tab } from "./FloatingNavigationBar";
import { TextBody } from "./primitives/TextBody";
import { TextHeading } from "./primitives/TextHeading";

const meta = {
	title: "SkyLog/Navigation/FloatingNavigationBar",
	component: FloatingNavigationBar,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof FloatingNavigationBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
	render: () => {
		const [activeTab, setActiveTab] = useState<Tab>("logbook");
		return (
			<View style={{ flex: 1 }}>
				<View style={{ flex: 1, justifyContent: "center", padding: 24 }}>
					<TextHeading variant="h1">
						{activeTab === "logbook" ? "Logbook" : "Profile"}
					</TextHeading>
					<TextBody variant="muted" style={{ marginTop: 8 }}>
						Tap tabs or the scan FAB below.
					</TextBody>
				</View>
				<FloatingNavigationBar
					activeTab={activeTab}
					onChangeTab={setActiveTab}
					onScanPress={() => {}}
				/>
			</View>
		);
	},
};

export const LogbookActive: Story = {
	render: () => (
		<View style={{ flex: 1 }}>
			<View style={{ flex: 1 }} />
			<FloatingNavigationBar
				activeTab="logbook"
				onChangeTab={() => {}}
				onScanPress={() => {}}
			/>
		</View>
	),
};

export const ProfileActive: Story = {
	render: () => (
		<View style={{ flex: 1, backgroundColor: darkColors.backgroundPrimary }}>
			<View style={{ flex: 1 }} />
			<FloatingNavigationBar
				activeTab="profile"
				onChangeTab={() => {}}
				onScanPress={() => {}}
			/>
		</View>
	),
};
