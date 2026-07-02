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

function parseMonthKey(date: string): string {
	const parts = date.split("/");
	if (parts.length < 3) return "unknown";
	const month = Number.parseInt(parts[1], 10);
	const year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
	return `${year}-${String(month).padStart(2, "0")}`;
}

function formatMonthTitle(date: string): string {
	const parts = date.split("/");
	if (parts.length < 3) return "Unknown";
	const month = Number.parseInt(parts[1], 10);
	const year = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
	const monthName = MONTH_NAMES[month - 1] ?? "Unknown";
	return `${monthName} ${year}`;
}

export function groupJumpsByMonth(jumps: Jump[]): JumpGroup[] {
	const map = new Map<string, { title: string; jumps: Jump[] }>();

	for (const jump of jumps) {
		const key = parseMonthKey(jump.date);
		const title = formatMonthTitle(jump.date);
		if (!map.has(key)) map.set(key, { title, jumps: [] });
		map.get(key)!.jumps.push(jump);
	}

	return [...map.entries()]
		.sort(([a], [b]) => b.localeCompare(a))
		.map(([key, { title, jumps: groupJumps }]) => ({
			key,
			title: `${title} — ${groupJumps.length} Jump${groupJumps.length === 1 ? "" : "s"}`,
			jumps: [...groupJumps].sort((a, b) => b.jumpNumber - a.jumpNumber),
		}));
}
