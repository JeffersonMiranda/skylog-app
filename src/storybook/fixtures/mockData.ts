import type { Jump } from "../../types/jump";
import type { JumpGroup } from "../../utils/groupJumps";
import type { Volume } from "../../utils/volumes";

export const mockJump: Jump = {
	jumpNumber: 2847,
	date: "12/03/26",
	local: "Boituva",
	aircraft: "Cessna Caravan",
	altitudeExitFeet: 13500,
	freefallTimeSeconds: 62,
	instructorNotes: "Good arch, stable exit. Clean tracking.",
};

export const mockJumps: Jump[] = [
	mockJump,
	{
		jumpNumber: 2846,
		date: "12/03/26",
		local: "Boituva",
		aircraft: "PAC 750XL",
		altitudeExitFeet: 14000,
		freefallTimeSeconds: 58,
		instructorNotes: "",
	},
	{
		jumpNumber: 2845,
		date: "08/03/26",
		local: "Fly Up",
		aircraft: "Twin Otter",
		altitudeExitFeet: 12500,
		freefallTimeSeconds: 55,
		instructorNotes: "Wingsuit hop — check separation.",
	},
];

export const mockJumpGroup: JumpGroup = {
	key: "2026-03-Boituva",
	title: "March 2026 · Boituva — 2 Jumps",
	jumps: mockJumps.slice(0, 2),
};

export const mockVolumes: Volume[] = [
	{
		id: "vol-2801",
		label: "Current",
		start: 2801,
		end: 2900,
		jumps: mockJumps,
	},
	{
		id: "vol-2701",
		label: "Jumps 2701-2800",
		start: 2701,
		end: 2800,
		jumps: [],
	},
	{
		id: "vol-2601",
		label: "Jumps 2601-2700",
		start: 2601,
		end: 2700,
		jumps: [],
	},
];
