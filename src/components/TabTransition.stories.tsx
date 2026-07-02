import type { Meta, StoryObj } from "@storybook/react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { darkColors } from "../constants/colors";
import { withSkyLogFullScreen } from "../storybook/decorators/skyLogDecorator";
import type { Tab } from "./FloatingNavigationBar";
import { TextHeading } from "./primitives/TextHeading";
import { TabTransition } from "./TabTransition";

const meta = {
	title: "SkyLog/Navigation/TabTransition",
	component: TabTransition,
	decorators: [withSkyLogFullScreen],
} satisfies Meta<typeof TabTransition>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Interactive: Story = {
	render: () => {
		const [activeTab, setActiveTab] = useState<Tab>("logbook");

		return (
			<View style={styles.root}>
				<View style={styles.toggleRow}>
					{(["logbook", "profile"] as Tab[]).map((tab) => (
						<Pressable
							key={tab}
							style={[styles.toggle, activeTab === tab && styles.toggleActive]}
							onPress={() => setActiveTab(tab)}
						>
							<Text
								style={[
									styles.toggleLabel,
									activeTab === tab && styles.toggleLabelActive,
								]}
							>
								{tab}
							</Text>
						</Pressable>
					))}
				</View>

				<TabTransition tabKey="logbook" activeTab={activeTab}>
					<View style={styles.panel}>
						<TextHeading variant="h1">Logbook</TextHeading>
					</View>
				</TabTransition>

				<TabTransition tabKey="profile" activeTab={activeTab}>
					<View style={styles.panel}>
						<TextHeading variant="h1">Profile</TextHeading>
					</View>
				</TabTransition>
			</View>
		);
	},
};

const styles = StyleSheet.create({
	root: { flex: 1, padding: 20 },
	toggleRow: { flexDirection: "row", gap: 8, marginBottom: 24 },
	toggle: {
		paddingHorizontal: 16,
		paddingVertical: 8,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: darkColors.borderSubtle,
	},
	toggleActive: {
		borderColor: darkColors.actionPrimary,
		backgroundColor: `${darkColors.actionPrimary}22`,
	},
	toggleLabel: {
		color: darkColors.textSecondary,
		textTransform: "capitalize",
	},
	toggleLabelActive: { color: darkColors.actionPrimary },
	panel: { flex: 1, justifyContent: "center" },
});
