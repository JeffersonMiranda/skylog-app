import type { Jump } from "../types/jump";

export const VOLUME_SIZE = 100;

export interface Volume {
	id: string;
	label: string;
	start: number;
	end: number;
	jumps: Jump[];
}

export function buildVolumes(jumps: Jump[]): Volume[] {
	if (jumps.length === 0) {
		return [
			{
				id: "current",
				label: "Current",
				start: 1,
				end: VOLUME_SIZE,
				jumps: [],
			},
		];
	}

	const sorted = [...jumps].sort((a, b) => a.jumpNumber - b.jumpNumber);
	const maxJump = sorted[sorted.length - 1].jumpNumber;
	const volumeCount = Math.max(1, Math.ceil(maxJump / VOLUME_SIZE));

	return Array.from({ length: volumeCount }, (_, i) => {
		const start = i * VOLUME_SIZE + 1;
		const end = (i + 1) * VOLUME_SIZE;
		const volumeJumps = sorted.filter(
			(j) => j.jumpNumber >= start && j.jumpNumber <= end,
		);
		const isCurrent = i === volumeCount - 1;

		return {
			id: `vol-${start}`,
			label: isCurrent ? "Current" : `Jumps ${start}-${end}`,
			start,
			end,
			jumps: volumeJumps,
		};
	});
}
