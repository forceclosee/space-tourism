import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "space-tourism",
		compatibilityDate: "2026-12-30",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "@tanstack/react-start/server-entry",
	},
});
