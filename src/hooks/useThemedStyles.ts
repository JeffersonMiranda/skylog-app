import type { ColorPalette } from "../constants/colors";
import { useTheme } from "./useTheme";
import { useMemo } from "react";

export function useThemedStyles<T extends Record<string, object>>(
	createStyles: (colors: ColorPalette) => T,
): T {
	const { colors } = useTheme();
	return useMemo(() => createStyles(colors), [colors, createStyles]);
}
