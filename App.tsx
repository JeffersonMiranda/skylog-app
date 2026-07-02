import React, { useState } from "react";
import {
	Text,
	View,
	ScrollView,
	Button,
	Alert,
	ActivityIndicator,
	TextInput,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { GoogleGenerativeAI } from "@google/generative-ai";

// 🚨 PASTE YOUR RECENTLY CREATED PRE-PAID API KEY HERE
const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

interface Jump {
	jumpNumber: number;
	date: string;
	local: string;
	aircraft: string;
	altitudeExitFeet: number;
	freefallTimeSeconds: number;
	instructorNotes: string;
}

const INITIAL_JUMPS: Jump[] = [
	{
		jumpNumber: 1,
		date: "29/05/2026",
		local: "Fly Up",
		aircraft: "Caravan",
		altitudeExitFeet: 13000,
		freefallTimeSeconds: 55,
		instructorNotes: "Tense exit. Good deployment!",
	},
];

export default function App() {
	const [jumps, setJumps] = useState<Jump[]>(INITIAL_JUMPS);
	const [currentScreen, setCurrentScreen] = useState<
		"list" | "loading" | "review"
	>("list");
	const [scannedJumps, setScannedJumps] = useState<Jump[]>([]);

	// Helper function to convert a file URI to a format Gemini accepts
	const uriToGenerativePart = async (uri: string) => {
		const response = await fetch(uri);
		const blob = await response.blob();
		return new Promise<{ inlineData: { data: string; mimeType: string } }>(
			(resolve, reject) => {
				const reader = new FileReader();
				reader.onloadend = () => {
					const base64data = (reader.result as string).split(",")[1];
					resolve({
						inlineData: {
							data: base64data,
							mimeType: "image/jpeg",
						},
					});
				};
				reader.onerror = reject;
				reader.readAsDataURL(blob);
			},
		);
	};

	const handleScanPage = async () => {
		// 1. Guard check for API key
		if (!GEMINI_API_KEY || GEMINI_API_KEY.includes("YOUR_NEW_GEMINI_API_KEY")) {
			Alert.alert(
				"Configuration Error",
				"Please update the GEMINI_API_KEY constant at the top of App.tsx with your new pre-paid key.",
			);
			return;
		}

		// 2. Request camera permissions
		const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
		if (permissionResult.granted === false) {
			Alert.alert(
				"Permission Required",
				"You need to allow camera access to scan your logbook.",
			);
			return;
		}

		// 3. Launch camera with native compression enabled
		const result = await ImagePicker.launchCameraAsync({
			mediaTypes: ["images"],
			allowsEditing: false,
			quality: 0.7,
		});

		if (!result.canceled && result.assets && result.assets.length > 0) {
			const photoUri = result.assets[0].uri;

			try {
				setCurrentScreen("loading");

				// 4. Initialize real Gemini client
				const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
				const model = ai.getGenerativeModel({
					model: "gemini-2.5-flash",
					generationConfig: { responseMimeType: "application/json" },
				});

				// 5. Transform image into base64 payload
				const imagePart = await uriToGenerativePart(photoUri);

				const currentYear = new Date().getFullYear();
				const promptSistema = `
          You are a computer vision system applied to international skydiving logbooks.
          Analyze this logbook page image and extract data while detecting local measurement conventions.

          🔮 CONTEXT MATRIX:
          1. If English (US): Date is MM/DD/YY. Altitude is FEET (e.g., "4." or "3." = 4000 or 3000 ft).
          2. If Portuguese (Brazil): Date is DD/MM/YYYY. Altitude is FEET.
          3. If French/German (Europe): Date is DD/MM/YYYY. If altitude numbers look like meters (e.g., 4000, 1500), multiply by 3.28 to convert and save into FEET.

          🚨 SCHEMA STANDARDIZATION:
          - 'date': Format strictly as DD/MM/YYYY. Convert 2-digit years to 4-digit. If year is missing, use ${currentYear}.
          - 'altitudeExitFeet': Strict pure integer in FEET.
          - 'freefallTimeSeconds': Strict pure integer in seconds (e.g., ".10" = 10).
          - 'jumpType': Short clean category (e.g., "Solo Fun", "AFF"). Long sentences go to notes.
          - 'instructorNotes': Transcribe handwritten logs faithfully in their original language.

          Return a JSON array matching exactly this structure (no markdown wrappers):
          [
            {
              "jumpNumber": (int),
              "date": (string DD/MM/YYYY),
              "local": (string),
              "aircraft": (string),
              "altitudeExitFeet": (int),
              "freefallTimeSeconds": (int),
              "instructorNotes": (string)
            }
          ]
        `;

				// 6. Execute Live Request
				const apiResult = await model.generateContent([
					promptSistema,
					imagePart,
				]);
				const responseText = apiResult.response.text();

				// 7. Parse data and route to review layout
				const parsedJumps = JSON.parse(responseText);
				setScannedJumps(
					Array.isArray(parsedJumps) ? parsedJumps : [parsedJumps],
				);
				setCurrentScreen("review");
			} catch (error) {
				console.error(error);
				setCurrentScreen("list");
				Alert.alert(
					"Extraction Failed",
					"Gemini could not process the image. Make sure your pre-paid credit balance has populated on your project status.",
				);
			}
		}
	};

	const handleSaveReviewedJumps = () => {
		setJumps([...jumps, ...scannedJumps]);
		setCurrentScreen("list");
		Alert.alert("Success", "Live data integrated into your history view!");
	};

	const updateScannedJumpField = (
		index: number,
		field: keyof Jump,
		value: string,
	) => {
		const updated = [...scannedJumps];
		if (
			field === "jumpNumber" ||
			field === "altitudeExitFeet" ||
			field === "freefallTimeSeconds"
		) {
			updated[index] = { ...updated[index], [field]: parseInt(value) || 0 };
		} else {
			updated[index] = { ...updated[index], [field]: value };
		}
		setScannedJumps(updated);
	};

	// --- SCREEN RENDERS ---

	if (currentScreen === "loading") {
		return (
			<View
				style={{
					flex: 1,
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "#fff",
				}}
			>
				<ActivityIndicator size="large" color="#00B37E" />
				<Text style={{ marginTop: 20, fontSize: 16, fontWeight: "bold" }}>
					Calling Gemini 2.5 Flash Cloud...
				</Text>
				<Text style={{ color: "#666", marginTop: 5 }}>
					Processing handwriting with live credit pool
				</Text>
			</View>
		);
	}

	if (currentScreen === "review") {
		return (
			<View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20 }}>
				<Text style={{ fontSize: 22, fontWeight: "bold", color: "green" }}>
					Review Live AI Output
				</Text>
				<Text style={{ color: "#555", marginBottom: 15 }}>
					Validate extracted logs before committing to local memory.
				</Text>

				<ScrollView style={{ flex: 1, marginBottom: 20 }}>
					{scannedJumps.map((jump, index) => (
						<View
							key={jump.jumpNumber}
							style={{
								padding: 15,
								backgroundColor: "#f9f9f9",
								borderRadius: 8,
								marginBottom: 15,
								borderWidth: 1,
								borderColor: "#ddd",
							}}
						>
							<Text style={{ fontWeight: "bold", marginBottom: 5 }}>
								Data Box #{index + 1}
							</Text>

							<Text style={{ fontSize: 12, color: "#333" }}>Jump Number:</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
									backgroundColor: "#fff",
								}}
								value={String(jump.jumpNumber || "")}
								keyboardType="numeric"
								onChangeText={(val) =>
									updateScannedJumpField(index, "jumpNumber", val)
								}
							/>

							<Text style={{ fontSize: 12, color: "#333" }}>Date:</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
									backgroundColor: "#fff",
								}}
								value={jump.date}
								onChangeText={(val) =>
									updateScannedJumpField(index, "date", val)
								}
							/>

							<Text style={{ fontSize: 12, color: "#333" }}>Location:</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
									backgroundColor: "#fff",
								}}
								value={jump.local}
								onChangeText={(val) =>
									updateScannedJumpField(index, "local", val)
								}
							/>

							<Text style={{ fontSize: 12, color: "#333" }}>Aircraft:</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
									backgroundColor: "#fff",
								}}
								value={jump.aircraft}
								onChangeText={(val) =>
									updateScannedJumpField(index, "aircraft", val)
								}
							/>

							<View
								style={{
									flexDirection: "row",
									justifyContent: "space-between",
								}}
							>
								<View style={{ flex: 0.48 }}>
									<Text style={{ fontSize: 12, color: "#333" }}>
										Altitude (ft):
									</Text>
									<TextInput
										style={{
											borderWidth: 1,
											borderColor: "#ccc",
											padding: 5,
											marginBottom: 8,
											backgroundColor: "#fff",
										}}
										value={String(jump.altitudeExitFeet || "")}
										keyboardType="numeric"
										onChangeText={(val) =>
											updateScannedJumpField(index, "altitudeExitFeet", val)
										}
									/>
								</View>
								<View style={{ flex: 0.48 }}>
									<Text style={{ fontSize: 12, color: "#333" }}>
										Freefall (s):
									</Text>
									<TextInput
										style={{
											borderWidth: 1,
											borderColor: "#ccc",
											padding: 5,
											marginBottom: 8,
											backgroundColor: "#fff",
										}}
										value={String(jump.freefallTimeSeconds || "")}
										keyboardType="numeric"
										onChangeText={(val) =>
											updateScannedJumpField(index, "freefallTimeSeconds", val)
										}
									/>
								</View>
							</View>

							<Text style={{ fontSize: 12, color: "#333" }}>
								Instructor Notes:
							</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									backgroundColor: "#fff",
								}}
								value={jump.instructorNotes}
								multiline
								onChangeText={(val) =>
									updateScannedJumpField(index, "instructorNotes", val)
								}
							/>
						</View>
					))}
				</ScrollView>

				<View style={{ gap: 10, marginBottom: 20 }}>
					<Button
						title="CONFIRM AND SAVE TO LOGBOOK"
						color="green"
						onPress={handleSaveReviewedJumps}
					/>
					<Button
						title="Cancel Scan"
						color="red"
						onPress={() => setCurrentScreen("list")}
					/>
				</View>
			</View>
		);
	}

	// DEFAULT MAIN LIST SCREEN
	const totalJumps = jumps.length;
	const totalFreefallTime = jumps.reduce(
		(acc, j) => acc + j.freefallTimeSeconds,
		0,
	);

	return (
		<View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20 }}>
			<Text style={{ fontSize: 24, fontWeight: "bold" }}>SkyLog AI - MVP</Text>

			<View
				style={{ marginVertical: 20, padding: 10, backgroundColor: "#eee" }}
			>
				<Text style={{ fontWeight: "bold" }}>SUMMARY:</Text>
				<Text>Total Jumps: {totalJumps}</Text>
				<Text>Total Freefall Time: {totalFreefallTime}s</Text>
			</View>

			<Button title="SCAN NEW PAGE" onPress={handleScanPage} />

			<Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 20 }}>
				History:
			</Text>

			<ScrollView style={{ marginTop: 10 }}>
				{jumps.map((jump) => (
					<View
						key={jump.jumpNumber}
						style={{
							marginBottom: 15,
							padding: 10,
							borderBottomWidth: 1,
							borderBottomColor: "#ccc",
						}}
					>
						<Text style={{ fontWeight: "bold" }}>
							Jump #{jump.jumpNumber} - {jump.date}
						</Text>
						<Text>
							Location: {jump.local} | Aircraft: {jump.aircraft}
						</Text>
						<Text>
							Altitude: {jump.altitudeExitFeet} ft | Freefall:{" "}
							{jump.freefallTimeSeconds}s
						</Text>
						<Text style={{ fontStyle: "italic", color: "#555" }}>
							Notes: "{jump.instructorNotes}"
						</Text>
					</View>
				))}
			</ScrollView>
		</View>
	);
}
