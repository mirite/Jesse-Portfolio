import { composeConfig, getPresetNext } from "@rootreeweb/linting";

export default composeConfig(
	getPresetNext({ twConfig: "src/app/globals.css" }),
);
