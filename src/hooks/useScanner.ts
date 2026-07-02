import { useState } from "react";
import { Alert } from "react-native";
import type { Jump } from "../types/jump";
import { extractJumpsFromImages, isApiKeyConfigured } from "../services/gemini";
import { hapticError, hapticLight, hapticSuccess } from "../services/haptics";
import { pickFromCamera, pickFromGallery } from "../services/imagePicker";

export type ScannerState = "idle" | "loading" | "review";

export function useScanner(onConfirm: (jumps: Jump[]) => void) {
	const [scannerState, setScannerState] = useState<ScannerState>("idle");
	const [scannedJumps, setScannedJumps] = useState<Jump[]>([]);

	const processUris = async (uris: string[]) => {
		setScannerState("loading");
		try {
			const jumps = await extractJumpsFromImages(uris);
			setScannedJumps(jumps);
			hapticSuccess();
			setScannerState("review");
		} catch (error) {
			console.error(error);
			setScannerState("idle");
			hapticError();
			Alert.alert("Extraction Failed", "Could not process logbook page image.");
		}
	};

	const startScan = () => {
		if (!isApiKeyConfigured()) {
			hapticError();
			Alert.alert(
				"Config Error",
				"EXPO_PUBLIC_GEMINI_API_KEY is missing or invalid.",
			);
			return;
		}
		Alert.alert("Add Logbook Page", "Choose image source", [
			{
				text: "Take Photo",
				onPress: () => {
					hapticLight();
					pickFromCamera().then((uris) => uris && processUris(uris));
				},
			},
			{
				text: "Choose from Gallery",
				onPress: () =>
					pickFromGallery().then((uris) => uris && processUris(uris)),
			},
			{ text: "Cancel", style: "cancel" },
		]);
	};

	const updateField = (index: number, field: keyof Jump, value: string) => {
		const numericFields: Array<keyof Jump> = [
			"jumpNumber",
			"altitudeExitFeet",
			"freefallTimeSeconds",
		];
		setScannedJumps((prev) => {
			const updated = [...prev];
			updated[index] = {
				...updated[index],
				[field]: numericFields.includes(field) ? parseInt(value) || 0 : value,
			};
			return updated;
		});
	};

	const confirmScan = () => {
		onConfirm(scannedJumps);
		hapticSuccess();
		setScannerState("idle");
	};

	const cancelScan = () => setScannerState("idle");

	return {
		scannerState,
		scannedJumps,
		startScan,
		updateField,
		confirmScan,
		cancelScan,
	};
}
