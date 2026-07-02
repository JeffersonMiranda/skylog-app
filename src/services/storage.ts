import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Jump } from "../types/jump";
import { INITIAL_JUMPS } from "../constants/seed";
import { JUMPS_STORAGE_KEY } from "../constants/storage";

export async function loadJumps(): Promise<Jump[]> {
	const raw = await AsyncStorage.getItem(JUMPS_STORAGE_KEY);
	if (!raw) return INITIAL_JUMPS;
	try {
		return JSON.parse(raw) as Jump[];
	} catch {
		return INITIAL_JUMPS;
	}
}

export async function saveJumps(jumps: Jump[]): Promise<void> {
	await AsyncStorage.setItem(JUMPS_STORAGE_KEY, JSON.stringify(jumps));
}
