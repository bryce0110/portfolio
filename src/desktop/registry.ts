import type { AppDefinition } from "@/models/window";
import AboutContent from "@/content/about.mdx";

export const REGISTRY: AppDefinition[] = [
	{
		id: "about",
		type: "app",
		title: "About",
		content: AboutContent,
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
