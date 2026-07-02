import { LoadingOverlay } from "./primitives/LoadingOverlay";

interface Props {
	message?: string;
}

export function LoadingScreen({ message }: Props) {
	return <LoadingOverlay message={message} />;
}
