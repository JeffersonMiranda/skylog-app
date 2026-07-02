import type { Jump } from "../types/jump";

export interface JumpGroup {
	key: string;
	title: string;
	jumps: Jump[];
}

const MONTH_NAMES = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];

function parseGroupKey(date: string, local: string): string {
	const parts = date.split("/");
	if (parts.length < 3) return `unknown-${local}`;
	const month = Number.parseInt(parts[1], 10);
	const year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
	return `${year}-${String(month).padStart(2, "0")}-${local}`;
}

function formatGroupTitle(date: string, local: string, count: number): string {
	const parts = date.split("/");
	if (parts.length < 3)
		return `${local} — ${count} Jump${count === 1 ? "" : "s"}`;
	const month = Number.parseInt(parts[1], 10);
	const year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
	const monthName = MONTH_NAMES[month - 1] ?? "Unknown";
	return `${monthName} ${year} · ${local} — ${count} Jump${count === 1 ? "" : "s"}`;
}

export function groupJumpsByMonth(jumps: Jump[]): JumpGroup[] {
	const map = new Map<string, { title: string; jumps: Jump[] }>();

	for (const jump of jumps) {
		const key = parseGroupKey(jump.date, jump.local);
		const title = formatGroupTitle(jump.date, jump.local, 0);
		if (!map.has(key)) map.set(key, { title, jumps: [] });
		const entry = map.get(key);
		if (entry) entry.jumps.push(jump);
	}

	return [...map.entries()]
		.sort(([a], [b]) => b.localeCompare(a))
		.map(([key, { jumps: groupJumps }]) => ({
			key,
			title: formatGroupTitle(
				groupJumps[0].date,
				groupJumps[0].local,
				groupJumps.length,
			),
			jumps: [...groupJumps].sort((a, b) => b.jumpNumber - a.jumpNumber),
		}));
}
