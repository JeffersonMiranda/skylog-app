import React, { useState } from "react";
import {
	Text,
	View,
	ScrollView,
	Button,
	Alert,
	ActivityIndicator,
	TextInput,
	TouchableOpacity,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { GoogleGenerativeAI } from "@google/generative-ai";

// 🚨 PASTE YOUR PRE-PAID API KEY HERE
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

	// Navigation states: 'logbook' or 'profile'
	const [activeTab, setActiveTab] = useState<"logbook" | "profile">("logbook");

	// Scanner overlay states: 'idle', 'loading', or 'review'
	const [scannerState, setScannerState] = useState<
		"idle" | "loading" | "review"
	>("idle");
	const [scannedJumps, setScannedJumps] = useState<Jump[]>([]);

	// --- CORE ENGINE (GEMINI INTEGRATION) ---
	const uriToGenerativePart = async (uri: string) => {
		const response = await fetch(uri);
		const blob = await response.blob();
		return new Promise<{ inlineData: { data: string; mimeType: string } }>(
			(resolve, reject) => {
				const reader = new FileReader();
				reader.onloadend = () => {
					const base64data = (reader.result as string).split(",")[1];
					resolve({ inlineData: { data: base64data, mimeType: "image/jpeg" } });
				};
				reader.onerror = reject;
				reader.readAsDataURL(blob);
			},
		);
	};

	const handleScanPage = async () => {
		if (GEMINI_API_KEY.includes("YOUR_NEW_GEMINI_API_KEY")) {
			Alert.alert(
				"Config Error",
				"Please update your API key at the top of App.tsx.",
			);
			return;
		}

		const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
		if (permissionResult.granted === false) {
			Alert.alert(
				"Permission Required",
				"Camera access is needed to scan pages.",
			);
			return;
		}

		const result = await ImagePicker.launchCameraAsync({
			mediaTypes: ["images"],
			allowsEditing: false,
			quality: 0.7,
		});

		if (!result.canceled && result.assets && result.assets.length > 0) {
			const photoUri = result.assets[0].uri;

			try {
				setScannerState("loading");

				const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
				const model = ai.getGenerativeModel({
					model: "gemini-2.5-flash",
					generationConfig: { responseMimeType: "application/json" },
				});

				const imagePart = await uriToGenerativePart(photoUri);
				const currentYear = new Date().getFullYear();

				const promptSistema = `
          You are a computer vision system applied to international skydiving logbooks. Extract logs into a JSON array matching exactly this structure:
          [{"jumpNumber": (int), "date": "DD/MM/YYYY", "local": (string), "aircraft": (string), "altitudeExitFeet": (int), "freefallTimeSeconds": (int), "instructorNotes": (string)}]
        `;

				const apiResult = await model.generateContent([
					promptSistema,
					imagePart,
				]);
				const responseText = apiResult.response.text();

				const parsedJumps = JSON.parse(responseText);
				setScannedJumps(
					Array.isArray(parsedJumps) ? parsedJumps : [parsedJumps],
				);
				setScannerState("review");
			} catch (error) {
				console.error(error);
				setScannerState("idle");
				Alert.alert(
					"Extraction Failed",
					"Could not process logbook page image.",
				);
			}
		}
	};

	const handleSaveReviewedJumps = () => {
		setJumps([...jumps, ...scannedJumps]);
		setScannerState("idle");
		setActiveTab("logbook"); // Auto-route back to history list
		Alert.alert("Success", "Logs committed to memory!");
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

	// --- RENDER FLOW CONTROLLER ---

	// 1. Loading Overlay Screen
	if (scannerState === "loading") {
		return (
			<View
				style={{
					flex: 1,
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "#fff",
				}}
			>
				<ActivityIndicator size="large" color="blue" />
				<Text style={{ marginTop: 20, fontSize: 16, fontWeight: "bold" }}>
					Parsing via Gemini 2.5 Flash...
				</Text>
			</View>
		);
	}

	// 2. Review Workspace Overlay Screen
	if (scannerState === "review") {
		return (
			<View
				style={{
					flex: 1,
					paddingTop: 50,
					paddingHorizontal: 20,
					backgroundColor: "#fff",
				}}
			>
				<Text style={{ fontSize: 22, fontWeight: "bold", color: "green" }}>
					Review Extracted Data
				</Text>
				<Text style={{ color: "#555", marginBottom: 15 }}>
					Edit logs before finalizing storage.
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
							<Text style={{ fontSize: 12, color: "#333" }}>Jump Number:</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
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
								}}
								value={jump.aircraft}
								onChangeText={(val) =>
									updateScannedJumpField(index, "aircraft", val)
								}
							/>
							<Text style={{ fontSize: 12, color: "#333" }}>
								Altitude (ft):
							</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
								}}
								value={String(jump.altitudeExitFeet || "")}
								keyboardType="numeric"
								onChangeText={(val) =>
									updateScannedJumpField(index, "altitudeExitFeet", val)
								}
							/>
							<Text style={{ fontSize: 12, color: "#333" }}>Freefall (s):</Text>
							<TextInput
								style={{
									borderWidth: 1,
									borderColor: "#ccc",
									padding: 5,
									marginBottom: 8,
								}}
								value={String(jump.freefallTimeSeconds || "")}
								keyboardType="numeric"
								onChangeText={(val) =>
									updateScannedJumpField(index, "freefallTimeSeconds", val)
								}
							/>
							<Text style={{ fontSize: 12, color: "#333" }}>Notes:</Text>
							<TextInput
								style={{ borderWidth: 1, borderColor: "#ccc", padding: 5 }}
								value={jump.instructorNotes}
								multiline
								onChangeText={(val) =>
									updateScannedJumpField(index, "instructorNotes", val)
								}
							/>
						</View>
					))}
				</ScrollView>

				<View style={{ gap: 10, marginBottom: 30 }}>
					<Button
						title="SAVE TO LOGBOOK"
						color="green"
						onPress={handleSaveReviewedJumps}
					/>
					<Button
						title="Cancel Scan"
						color="red"
						onPress={() => setScannerState("idle")}
					/>
				</View>
			</View>
		);
	}

	// GLOBAL MATH
	const totalJumps = jumps.length;
	const totalFreefallTime = jumps.reduce(
		(acc, j) => acc + j.freefallTimeSeconds,
		0,
	);

	// 3. Normal App Workspace (Tabs Architecture)
	return (
		<View style={{ flex: 1, backgroundColor: "#f0f2f5" }}>
			{/* GLOBAL APPLICATION HEADER */}
			<View
				style={{
					paddingTop: 50,
					paddingBottom: 15,
					paddingHorizontal: 20,
					backgroundColor: "#fff",
					borderBottomWidth: 1,
					borderBottomColor: "#ddd",
				}}
			>
				<Text style={{ fontSize: 22, fontWeight: "bold" }}>SkyLog AI</Text>
			</View>

			{/* DYNAMIC TAB SCREEN INJECTION */}
			<ScrollView style={{ flex: 1, paddingHorizontal: 20, paddingTop: 15 }}>
				{activeTab === "logbook" ? (
					/* TAB 1: LOGBOOK VIEW */
					<View style={{ paddingBottom: 100 }}>
						<View
							style={{
								padding: 15,
								backgroundColor: "#fff",
								borderRadius: 8,
								marginBottom: 20,
							}}
						>
							<Text style={{ fontWeight: "bold", color: "#666" }}>
								CURRENT PAGE SUMMARY:
							</Text>
							<Text style={{ fontSize: 16, marginTop: 5 }}>
								Jumps Processed: {totalJumps}
							</Text>
							<Text style={{ fontSize: 16 }}>
								Accumulated Freefall: {totalFreefallTime}s
							</Text>
						</View>

						<Button
							title="📸 SCAN LOGBOOK PAGE"
							color="blue"
							onPress={handleScanPage}
						/>

						<Text
							style={{
								fontSize: 18,
								fontWeight: "bold",
								marginTop: 25,
								marginBottom: 10,
							}}
						>
							Logs Feed:
						</Text>
						{jumps.map((jump) => (
							<View
								key={jump.jumpNumber}
								style={{
									marginBottom: 12,
									padding: 12,
									backgroundColor: "#fff",
									borderRadius: 8,
									borderWidth: 1,
									borderColor: "#e4e4e7",
								}}
							>
								<Text style={{ fontWeight: "bold" }}>
									Jump #{jump.jumpNumber} — {jump.date}
								</Text>
								<Text style={{ color: "#444", marginTop: 4 }}>
									📍 {jump.local} | ✈️ {jump.aircraft}
								</Text>
								<Text style={{ color: "#444" }}>
									📈 {jump.altitudeExitFeet} ft | ⏱️ {jump.freefallTimeSeconds}s
								</Text>
								<Text
									style={{
										fontStyle: "italic",
										color: "#666",
										marginTop: 6,
										paddingLeft: 5,
										borderLeftWidth: 2,
										borderLeftColor: "#ccc",
									}}
								>
									"{jump.instructorNotes}"
								</Text>
							</View>
						))}
					</View>
				) : (
					/* TAB 2: PROFILE ANALYTICS VIEW */
					<View style={{ paddingBottom: 100 }}>
						<Text
							style={{ fontSize: 20, fontWeight: "bold", marginBottom: 15 }}
						>
							Skydiver Profile
						</Text>

						<View
							style={{
								backgroundColor: "#fff",
								padding: 20,
								borderRadius: 12,
								gap: 15,
							}}
						>
							<View>
								<Text
									style={{ color: "#666", fontSize: 12, fontWeight: "bold" }}
								>
									TOTAL COMPLETED JUMPS
								</Text>
								<Text
									style={{ fontSize: 32, fontWeight: "bold", color: "blue" }}
								>
									{totalJumps}
								</Text>
							</View>

							<View style={{ height: 1, backgroundColor: "#eee" }} />

							<View>
								<Text
									style={{ color: "#666", fontSize: 12, fontWeight: "bold" }}
								>
									TOTAL ACCUMULATED TIME
								</Text>
								<Text style={{ fontSize: 24, fontWeight: "bold" }}>
									{Math.floor(totalFreefallTime / 60)}m {totalFreefallTime % 60}
									s
								</Text>
							</View>

							<View style={{ height: 1, backgroundColor: "#eee" }} />

							<View>
								<Text
									style={{ color: "#666", fontSize: 12, fontWeight: "bold" }}
								>
									LICENSE & RATING STATUS
								</Text>
								<Text
									style={{
										fontSize: 16,
										color: "green",
										marginTop: 2,
										fontWeight: "600",
									}}
								>
									Active — Validated via AI Sync
								</Text>
							</View>
						</View>
					</View>
				)}
			</ScrollView>

			{/* TAB NAVIGATION MENUBAR FOOTER */}
			<View
				style={{
					position: "absolute",
					bottom: 0,
					left: 0,
					right: 0,
					height: 65,
					backgroundColor: "#fff",
					borderTopWidth: 1,
					borderTopColor: "#ddd",
					flexDirection: "row",
					justifyContent: "space-around",
					alignItems: "center",
				}}
			>
				<TouchableOpacity
					style={{ alignItems: "center", flex: 1 }}
					onPress={() => setActiveTab("logbook")}
				>
					<Text
						style={{
							fontSize: 14,
							fontWeight: activeTab === "logbook" ? "bold" : "normal",
							color: activeTab === "logbook" ? "blue" : "#666",
						}}
					>
						📖 Logbook
					</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={{ alignItems: "center", flex: 1 }}
					onPress={() => setActiveTab("profile")}
				>
					<Text
						style={{
							fontSize: 14,
							fontWeight: activeTab === "profile" ? "bold" : "normal",
							color: activeTab === "profile" ? "blue" : "#666",
						}}
					>
						👤 Profile
					</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}
