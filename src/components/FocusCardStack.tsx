import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import { layout } from "../constants/layout";
import { FocusCard } from "./FocusCard";
import { TextBody } from "./primitives/TextBody";

interface Props {
	jumps: Jump[];
}

const VISIBLE_BEHIND = 2;

export function FocusCardStack({ jumps }: Props) {
	const [topIndex, setTopIndex] = useState(0);

	if (jumps.length === 0) {
		return (
			<View style={styles.empty}>
				<TextBody variant="muted" style={styles.emptyText}>
					No jumps yet. Tap Scan to add your first.
				</TextBody>
			</View>
		);
	}

	const cycleNext = () => setTopIndex((i) => (i + 1) % jumps.length);

	const stackIndices = Array.from(
		{ length: Math.min(jumps.length, VISIBLE_BEHIND + 1) },
		(_, depth) => (topIndex + depth) % jumps.length,
	).reverse();

	return (
		<View style={styles.container}>
			{stackIndices.map((jumpIndex, stackPos) => {
				const depth = stackIndices.length - 1 - stackPos;
				const isTop = depth === 0;
				const scale = layout.cardStackScale ** depth;
				const translateY = layout.cardStackOffset * depth;

				return (
					<Pressable
						key={`${jumps[jumpIndex].jumpNumber}-${jumpIndex}-${stackPos}`}
						style={[
							styles.cardLayer,
							{
								zIndex: stackIndices.length - depth,
								opacity: isTop ? 1 : 0.55 - depth * 0.1,
								transform: [{ translateY }, { scale }],
							},
						]}
						onPress={isTop ? cycleNext : undefined}
						disabled={!isTop}
					>
						<FocusCard jump={jumps[jumpIndex]} />
					</Pressable>
				);
			})}
			{jumps.length > 1 && (
				<TextBody variant="muted" style={styles.hint}>
					Tap card to see next jump
				</TextBody>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		minHeight: 220,
		alignItems: "center",
		justifyContent: "flex-start",
		paddingTop: 8,
	},
	cardLayer: {
		position: "absolute",
		width: "100%",
		top: 0,
	},
	empty: {
		minHeight: 180,
		justifyContent: "center",
		alignItems: "center",
		paddingHorizontal: 24,
	},
	emptyText: { textAlign: "center" },
	hint: { marginTop: 240, textAlign: "center" },
});
