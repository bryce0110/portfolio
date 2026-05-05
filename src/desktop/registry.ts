import type { AppDefinition } from "@/models/window";

export const REGISTRY: AppDefinition[] = [
	{
		id: "about",
		type: "app",
		title: "About",
		content: 
			"This is a desktop environment built with Next.js. You can drag and resize the windows!",
		defaultSize: {
			width: 400,
			height: 300
		},
		initialPosition: {
			x: 100,
			y: 100
		},
		launchOnStart: true,
		icon: {
			label: "About",
			src: "/icons/about.svg"
		}
	}
];