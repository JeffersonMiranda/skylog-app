import { useState, useEffect } from "react";
import type { Jump } from "../types/jump";
import { loadJumps, saveJumps } from "../services/storage";

export function useJumps() {
	const [jumps, setJumps] = useState<Jump[]>([]);
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		loadJumps().then((stored) => {
			setJumps(stored);
			setIsReady(true);
		});
	}, []);

	useEffect(() => {
		if (isReady) saveJumps(jumps);
	}, [jumps, isReady]);

	const appendJumps = (incoming: Jump[]) =>
		setJumps((prev) => [...prev, ...incoming]);

	return { jumps, isReady, appendJumps };
}
