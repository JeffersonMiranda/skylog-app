import { StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import { layout } from "../constants/layout";
import { FocusCardStack } from "../components/FocusCardStack";
import { ScreenContainer } from "../components/primitives/ScreenContainer";
import { TextBody } from "../components/primitives/TextBody";
import { TextDisplay } from "../components/primitives/TextDisplay";

interface Props {
	jumps: Jump[];
}

export function LogbookScreen({ jumps }: Props) {
	return (
		<ScreenContainer scrollable contentContainerStyle={styles.content}>
			<View style={styles.header}>
				<TextBody variant="muted">Total Jumps</TextBody>
				<TextDisplay variant="huge">{jumps.length}</TextDisplay>
			</View>

			<FocusCardStack jumps={jumps} />
		</ScreenContainer>
	);
}

const styles = StyleSheet.create({
	content: {
		paddingHorizontal: 20,
		paddingTop: 15,
		paddingBottom: layout.contentBottomInset,
	},
	header: { marginBottom: 24, alignItems: "center" },
});
