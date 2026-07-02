import { useEffect, useRef } from "react";
import { Animated, Easing } from "react-native";
import { useTheme } from "./useTheme";

export function useColorPulse() {
	const { colors } = useTheme();
	const pulse = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		const animation = Animated.loop(
			Animated.sequence([
				Animated.timing(pulse, {
					toValue: 1,
					duration: 900,
					easing: Easing.inOut(Easing.ease),
					useNativeDriver: false,
				}),
				Animated.timing(pulse, {
					toValue: 0,
					duration: 900,
					easing: Easing.inOut(Easing.ease),
					useNativeDriver: false,
				}),
			]),
		);
		animation.start();
		return () => animation.stop();
	}, [pulse]);

	const animatedStyle = {
		backgroundColor: pulse.interpolate({
			inputRange: [0, 1],
			outputRange: [colors.backgroundCard, colors.borderSubtle],
		}),
	};

	return { animatedStyle };
}
