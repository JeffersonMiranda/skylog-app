export interface InspectionSegment {
	label: string;
	value: string;
	detail?: string;
}

export interface TacticalBottomSheetProps {
	visible: boolean;
	onClose: () => void;
	onIgnore: () => void;
	onShare: () => void;
	aircraft: InspectionSegment;
	equipment: InspectionSegment;
	weather: InspectionSegment;
}
