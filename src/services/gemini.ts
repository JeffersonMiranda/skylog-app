import { GoogleGenerativeAI } from "@google/generative-ai";
import type { Jump } from "../types/jump";

const GEMINI_API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? "";

const EXTRACTION_PROMPT = `
You are a computer vision system applied to international skydiving logbooks.
Extract logs into a JSON array matching exactly this structure (no markdown wrappers):
[{"jumpNumber": (int), "date": "DD/MM/YYYY", "local": (string), "aircraft": (string), "altitudeExitFeet": (int), "freefallTimeSeconds": (int), "instructorNotes": (string)}]
`;

async function uriToInlineData(
	uri: string,
): Promise<{ inlineData: { data: string; mimeType: string } }> {
	const response = await fetch(uri);
	const blob = await response.blob();
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => {
			const base64data = (reader.result as string).split(",")[1];
			resolve({ inlineData: { data: base64data, mimeType: "image/jpeg" } });
		};
		reader.onerror = reject;
		reader.readAsDataURL(blob);
	});
}

export function isApiKeyConfigured(): boolean {
	return (
		Boolean(GEMINI_API_KEY) &&
		!GEMINI_API_KEY.includes("YOUR_NEW_GEMINI_API_KEY")
	);
}

export async function extractJumpsFromImages(uris: string[]): Promise<Jump[]> {
	const ai = new GoogleGenerativeAI(GEMINI_API_KEY);
	const model = ai.getGenerativeModel({
		model: "gemini-2.5-flash",
		generationConfig: { responseMimeType: "application/json" },
	});

	const allJumps: Jump[] = [];
	for (const uri of uris) {
		const imagePart = await uriToInlineData(uri);
		const result = await model.generateContent([EXTRACTION_PROMPT, imagePart]);
		const parsed = JSON.parse(result.response.text());
		const pageJumps: Jump[] = Array.isArray(parsed) ? parsed : [parsed];
		allJumps.push(...pageJumps);
	}
	return allJumps;
}
