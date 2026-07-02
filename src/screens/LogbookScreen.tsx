import { useEffect, useMemo, useState } from "react";
import { StyleSheet, View } from "react-native";
import type { Jump } from "../types/jump";
import { layout } from "../constants/layout";
import { CollapsibleJumpGroup } from "../components/CollapsibleJumpGroup";
import { JumpDetailModal } from "../components/JumpDetailModal";
import { VolumeSelector } from "../components/VolumeSelector";
import { ScreenContainer } from "../components/primitives/ScreenContainer";
import { TextBody } from "../components/primitives/TextBody";
import { groupJumpsByMonth } from "../utils/groupJumps";
import { buildVolumes } from "../utils/volumes";

interface Props {
	jumps: Jump[];
}

export function LogbookScreen({ jumps }: Props) {
	const volumes = useMemo(() => buildVolumes(jumps), [jumps]);
	const [activeVolumeId, setActiveVolumeId] = useState(
		() => volumes[volumes.length - 1]?.id ?? "current",
	);
	const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
		{},
	);
	const [selectedJump, setSelectedJump] = useState<Jump | null>(null);

	const activeVolume =
		volumes.find((v) => v.id === activeVolumeId) ?? volumes[0];
	const groups = useMemo(
		() => groupJumpsByMonth(activeVolume?.jumps ?? []),
		[activeVolume],
	);

	useEffect(() => {
		const latest = volumes[volumes.length - 1];
		if (!latest) return;
		const stillValid = volumes.some((v) => v.id === activeVolumeId);
		if (!stillValid) setActiveVolumeId(latest.id);
	}, [volumes, activeVolumeId]);

	const handleVolumeSelect = (volumeId: string) => {
		setActiveVolumeId(volumeId);
		setExpandedGroups({});
	};

	const toggleGroup = (key: string) => {
		setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
	};

	const isGroupExpanded = (key: string) => expandedGroups[key] ?? true;

	return (
		<ScreenContainer scrollable contentContainerStyle={styles.content}>
			<VolumeSelector
				volumes={volumes}
				activeVolumeId={activeVolumeId}
				onSelect={handleVolumeSelect}
			/>

			{groups.length === 0 ? (
				<View style={styles.empty}>
					<TextBody variant="muted" style={styles.emptyText}>
						No jumps in this volume. Tap Scan to add your first.
					</TextBody>
				</View>
			) : (
				groups.map((group) => (
					<CollapsibleJumpGroup
						key={group.key}
						group={group}
						expanded={isGroupExpanded(group.key)}
						onToggle={() => toggleGroup(group.key)}
						onJumpPress={setSelectedJump}
					/>
				))
			)}

			<JumpDetailModal
				jump={selectedJump}
				visible={selectedJump !== null}
				onClose={() => setSelectedJump(null)}
			/>
		</ScreenContainer>
	);
}

const styles = StyleSheet.create({
	content: {
		paddingTop: 8,
		paddingBottom: layout.contentBottomInset,
		paddingHorizontal: 20,
	},
	empty: {
		paddingVertical: 40,
		alignItems: "center",
	},
	emptyText: { textAlign: "center" },
});
