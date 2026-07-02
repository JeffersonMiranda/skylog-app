import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";

export async function pickFromCamera(): Promise<string[] | null> {
	const permission = await ImagePicker.requestCameraPermissionsAsync();
	if (!permission.granted) {
		Alert.alert(
			"Permission Required",
			"Camera access is needed to scan pages.",
		);
		return null;
	}

	const result = await ImagePicker.launchCameraAsync({
		mediaTypes: ["images"],
		allowsEditing: false,
		quality: 0.7,
	});

	if (result.canceled || !result.assets?.length) return null;
	return [result.assets[0].uri];
}

export async function pickFromGallery(): Promise<string[] | null> {
	const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
	if (!permission.granted) {
		Alert.alert(
			"Permission Required",
			"Gallery access is needed to pick pages.",
		);
		return null;
	}

	const result = await ImagePicker.launchImageLibraryAsync({
		mediaTypes: ["images"],
		allowsEditing: false,
		allowsMultipleSelection: true,
		selectionLimit: 5,
		quality: 0.7,
	});

	if (result.canceled || !result.assets?.length) return null;
	return result.assets.map((a) => a.uri);
}
