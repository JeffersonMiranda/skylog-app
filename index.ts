import { registerRootComponent } from "expo";
import App from "./App";

const isStorybookEnabled =
	process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true";

if (isStorybookEnabled) {
	// Storybook playground entry — does not modify App.tsx
	const Storybook = require("./.rnstorybook").default;
	registerRootComponent(Storybook);
} else {
	registerRootComponent(App);
}
