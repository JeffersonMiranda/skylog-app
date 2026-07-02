export interface VolumeCardProps {
	volumeNumber: number;
	jumpRangeStart: number;
	jumpRangeEnd: number;
	dateStart: string;
	dateEnd: string;
	totalFlightHours: string;
	onPress?: () => void;
}
