import type { Jump } from "../types/jump";

export interface JumpFieldConfig {
	label: string;
	field: keyof Jump;
	numeric?: boolean;
	multiline?: boolean;
}

export const JUMP_FIELDS: JumpFieldConfig[] = [
	{ label: "Jump Number", field: "jumpNumber", numeric: true },
	{ label: "Date", field: "date" },
	{ label: "Location", field: "local" },
	{ label: "Aircraft", field: "aircraft" },
	{ label: "Altitude (ft)", field: "altitudeExitFeet", numeric: true },
	{ label: "Freefall (s)", field: "freefallTimeSeconds", numeric: true },
	{ label: "Notes", field: "instructorNotes", multiline: true },
];
