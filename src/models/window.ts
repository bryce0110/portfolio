import type { ComponentType } from "react";

export type WindowSize = {
	width: number;
	height: number;
};

export type WindowPosition = {
	x: number;
	y: number;
};

export type IconDefinition = {
	label: string;
	src: string;
}

// TODO: Add a folder type

export type AppDefinition = {
	id: string;
	type: "app";
	title: string;
	content: ComponentType;
	defaultSize: WindowSize;
	initialPosition: WindowPosition;
	launchOnStart?: boolean;
	icon: IconDefinition;
};

export type WindowInstance = {
	id: string;
	appId: AppDefinition["id"];
	size: WindowSize;
	position: WindowPosition;
	zIndex: number;
}
