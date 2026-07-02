export type JumpType = "Freefall" | "Wingsuit" | "Tandem" | "AFF";

export interface CompactJumpRowProps {
	jumpNumber: number;
	date: string;
	jumpType: JumpType;
	dropzone: string;
	onPress?: () => void;
}
