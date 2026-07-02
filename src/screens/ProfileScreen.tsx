import { StyleSheet, Switch, View } from "react-native";
import type { Jump } from "../types/jump";
import type { ColorPalette } from "../constants/colors";
import { layout } from "../constants/layout";
import { useTheme } from "../hooks/useTheme";
import { useThemedStyles } from "../hooks/useThemedStyles";
import { Card } from "../components/primitives/Card";
import { ScreenContainer } from "../components/primitives/ScreenContainer";
import { StatusBadge } from "../components/primitives/StatusBadge";
import { TextBody } from "../components/primitives/TextBody";
import { TextDisplay } from "../components/primitives/TextDisplay";
import { TextHeading } from "../components/primitives/TextHeading";

interface Props {
	jumps: Jump[];
}

const createStyles = (colors: ColorPalette) =>
	StyleSheet.create({
		content: {
			paddingHorizontal: 20,
			paddingTop: 15,
			paddingBottom: layout.contentBottomInset,
		},
		title: { marginBottom: 15 },
		card: { padding: 20, gap: 15, marginBottom: 16 },
		statLabel: { letterSpacing: 0.5, marginBottom: 4 },
		statValue: { fontSize: 24, marginTop: 2 },
		divider: { height: 1, backgroundColor: colors.borderSubtle },
		settingsRow: {
			flexDirection: "row",
			alignItems: "center",
			justifyContent: "space-between",
		},
	});

export function ProfileScreen({ jumps }: Props) {
	const { isDark, colors, toggleTheme } = useTheme();
	const styles = useThemedStyles(createStyles);
	const totalJumps = jumps.length;
	const totalFreefallTime = jumps.reduce(
		(acc, j) => acc + j.freefallTimeSeconds,
		0,
	);

	return (
		<ScreenContainer scrollable contentContainerStyle={styles.content}>
			<TextHeading variant="h1" style={styles.title}>
				Skydiver Profile
			</TextHeading>

			<Card style={styles.card}>
				<StatRow
					label="TOTAL COMPLETED JUMPS"
					value={String(totalJumps)}
					huge
					styles={styles}
				/>
				<Divider styles={styles} />
				<StatRow
					label="TOTAL ACCUMULATED TIME"
					value={`${Math.floor(totalFreefallTime / 60)}m ${totalFreefallTime % 60}s`}
					styles={styles}
				/>
				<Divider styles={styles} />
				<View>
					<TextBody variant="muted" style={styles.statLabel}>
						LICENSE & RATING STATUS
					</TextBody>
					<StatusBadge
						label="Active — Validated via AI Sync"
						variant="verified"
					/>
				</View>
			</Card>

			<Card style={styles.card}>
				<View style={styles.settingsRow}>
					<View>
						<TextHeading variant="h2">Dark Mode</TextHeading>
						<TextBody variant="muted">
							{isDark ? "Space Deep theme active" : "Light theme active"}
						</TextBody>
					</View>
					<Switch
						value={isDark}
						onValueChange={toggleTheme}
						trackColor={{
							false: colors.borderSubtle,
							true: colors.actionPrimary,
						}}
						thumbColor={colors.textPrimary}
					/>
				</View>
			</Card>
		</ScreenContainer>
	);
}

function StatRow({
	label,
	value,
	huge,
	styles,
}: {
	label: string;
	value: string;
	huge?: boolean;
	styles: ReturnType<typeof createStyles>;
}) {
	return (
		<View>
			<TextBody variant="muted" style={styles.statLabel}>
				{label}
			</TextBody>
			{huge ? (
				<TextDisplay variant="huge">{value}</TextDisplay>
			) : (
				<TextDisplay variant="metric" style={styles.statValue}>
					{value}
				</TextDisplay>
			)}
		</View>
	);
}

function Divider({ styles }: { styles: ReturnType<typeof createStyles> }) {
	return <View style={styles.divider} />;
}
