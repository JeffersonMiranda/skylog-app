import { type ReactNode, useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";
import type { Tab } from "./FloatingNavigationBar";

interface Props {
	tabKey: Tab;
	activeTab: Tab;
	children: ReactNode;
}

const TRANSITION_DURATION = 220;
const SLIDE_OFFSET = 12;

export function TabTransition({ tabKey, activeTab, children }: Props) {
	const isActive = tabKey === activeTab;
	const opacity = useRef(new Animated.Value(isActive ? 1 : 0)).current;
	const translateY = useRef(
		new Animated.Value(isActive ? 0 : SLIDE_OFFSET),
	).current;

	useEffect(() => {
		if (!isActive) return;

		opacity.setValue(0);
		translateY.setValue(SLIDE_OFFSET);

		Animated.parallel([
			Animated.timing(opacity, {
				toValue: 1,
				duration: TRANSITION_DURATION,
				useNativeDriver: true,
			}),
			Animated.timing(translateY, {
				toValue: 0,
				duration: TRANSITION_DURATION,
				useNativeDriver: true,
			}),
		]).start();
	}, [isActive, opacity, translateY]);

	if (!isActive) return null;

	return (
		<Animated.View
			style={[styles.container, { opacity, transform: [{ translateY }] }]}
		>
			{children}
		</Animated.View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1 },
});
