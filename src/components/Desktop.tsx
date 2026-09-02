"use client";

import { useMemo, useRef, useState } from "react";
import Window from "@/components/Window";
import { REGISTRY } from "@/desktop/registry";
import { AppDefinition, WindowInstance } from "@/models/window";
import Icon from "./Icon";

// TODO: Using AppDefinition for now. Eventually a folder type will be added.
function buildWindow(window: AppDefinition, zIndex: number): WindowInstance {
	return {
		id: `window:${window.type}-${window.id}`,
		appId: window.id,
		size: window.defaultSize,
		position: window.initialPosition,
		zIndex
	};
}

export default function Desktop() {
	const desktopRef = useRef<HTMLDivElement | null>(null);

	const startWindows = useMemo(() => {
		return REGISTRY.filter((app) => app.launchOnStart).map((app, index) => buildWindow(app, index + 1));
	}, []);

	const appsById = useMemo(() => {
		return new Map(REGISTRY.map((app) => [app.id, app]));
	}, []);

	const [windows, setWindows] = useState<WindowInstance[]>(startWindows);

	const openWindow = (id: string) => {
		const app = appsById.get(id);

		if (!app) {
			console.warn(`App with id ${id} not found`);
			return;
		}

		if (windows.some((window) => window.appId === id)) {
			focusWindow(id);
			return;
		}

		setWindows([...windows, buildWindow(app, windows.length + 1)]);
	}

	const closeWindow = (id: string) => {
		setWindows((curr) => {
			return curr.filter((window) => window.id !== id);
		});
	};

	const focusWindow = (id: string) => {
		setWindows((curr) => {
			const max = curr.reduce((m, w) => Math.max(m, w.zIndex), 0);
			return curr.map((w) => (w.id === id ? { ...w, zIndex: max + 1 } : w));
		});
	};

	return (
		<div ref={desktopRef} className="relative h-screen w-screen overflow-hidden">
			{appsById.size > 0 && (
				<div className="absolute top-4 left-4 flex flex-col gap-2">
					{Array.from(appsById.values()).map((app) => (
						<Icon key={app.id} icon={app.icon} onClick={() => openWindow(app.id)} />
					))}
				</div>
			)}

			{windows.map((window) => {
				const app = appsById.get(window.appId);

				if (!app) {
					return null;
				}

				return (
					<Window key={window.id} app={app} window={window} constraintsRef={desktopRef} onClose={closeWindow} onFocus={focusWindow} />
				);
			})}
		</div>
	)
}
