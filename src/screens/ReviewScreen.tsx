import { useState } from "react";
import { StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import { layout } from "../constants/layout";
import { FocusReviewCard } from "../components/FocusReviewCard";
import { Button } from "../components/primitives/Button";
import { ScreenContainer } from "../components/primitives/ScreenContainer";
import { TextBody } from "../components/primitives/TextBody";
import { TextHeading } from "../components/primitives/TextHeading";
import { hapticSuccess } from "../services/haptics";

interface Props {
	jumps: Jump[];
	onChangeField: (index: number, field: keyof Jump, value: string) => void;
	onConfirm: () => void;
	onCancel: () => void;
}

export function ReviewScreen({
	jumps,
	onChangeField,
	onConfirm,
	onCancel,
}: Props) {
	const [currentIndex, setCurrentIndex] = useState(0);
	const isLast = currentIndex === jumps.length - 1;

	const handlePrimary = () => {
		if (isLast) {
			onConfirm();
		} else {
			hapticSuccess();
			setCurrentIndex((i) => i + 1);
		}
	};

	if (jumps.length === 0) {
		return (
			<ScreenContainer>
				<View style={styles.inner}>
					<TextHeading variant="h1">Review Extracted Data</TextHeading>
					<TextBody variant="muted">No jumps to review.</TextBody>
					<Button title="Cancel" variant="destructive" onPress={onCancel} />
				</View>
			</ScreenContainer>
		);
	}

	return (
		<ScreenContainer scrollable contentContainerStyle={styles.scrollContent}>
			<View style={styles.inner}>
				<TextHeading variant="h1" style={styles.title}>
					Review Extracted Data
				</TextHeading>
				<TextBody variant="muted" style={styles.progress}>
					Jump {currentIndex + 1} of {jumps.length}
				</TextBody>

				<FocusReviewCard
					jump={jumps[currentIndex]}
					index={currentIndex}
					onChangeField={onChangeField}
				/>

				<View style={styles.actions}>
					<Button
						title={isLast ? "SAVE TO LOGBOOK" : "CHECK"}
						variant="primary"
						onPress={handlePrimary}
					/>
					<Button title="Cancel" variant="destructive" onPress={onCancel} />
				</View>
			</View>
		</ScreenContainer>
	);
}

const styles = StyleSheet.create({
	scrollContent: { paddingBottom: layout.contentBottomInset },
	inner: { flex: 1, paddingHorizontal: 20, paddingTop: 10 },
	title: { marginBottom: 4 },
	progress: { marginBottom: 16 },
	actions: { gap: 10, marginTop: 20, marginBottom: 30 },
});
