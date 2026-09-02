import type { AppDefinition } from "@/models/window";
import AboutContent from "@/content/about.mdx";
import TestContent from "@/content/test.mdx";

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
	},
	{
		id: "test",
		type: "app",
		title: "Test",
		content: TestContent,
		defaultSize: {
			width: 400,
			height: 300
		},
		initialPosition: {
			x: 200,
			y: 200
		},
		launchOnStart: false,
		icon: {
			label: "Test",
			src: "/icons/test.svg"
		}
	}
];
