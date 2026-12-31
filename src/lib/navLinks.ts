import { linkOptions } from "@tanstack/react-router";

// update link setelah route terbentuk
export const navLinks = linkOptions([
	{
		to: "/",
		label: {
			number: "00",
			text: "Home",
		},
	},
	{
		to: "/",
		label: {
			number: "01",
			text: "Destination",
		},
	},
	{
		to: "/",
		label: {
			number: "02",
			text: "Crew",
		},
	},
	{
		to: "/",
		label: {
			number: "03",
			text: "Technology",
		},
	},
]);
