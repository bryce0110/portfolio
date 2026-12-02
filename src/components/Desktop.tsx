"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Window from "@/components/Window";
import { REGISTRY } from "@/desktop/registry";
import { AppDefinition, WindowInstance, WindowPosition, WindowSize } from "@/models/window";
import Icon from "./Icon";

const WINDOW_OFFSET = 20;

function clamp(value: number, max: number) {
	return Math.max(0, Math.min(value, max));
}

function overlaps(position: WindowPosition, size: WindowSize, other: WindowInstance) {
	return position.x < other.position.x + other.size.width &&
		position.x + size.width > other.position.x &&
		position.y < other.position.y + other.size.height &&
		position.y + size.height > other.position.y;
}

function getWindowPosition(app: AppDefinition, desktopSize: WindowSize, windows: WindowInstance[]): WindowPosition {
	const centered = {
		x: clamp((desktopSize.width - app.defaultSize.width) / 2, desktopSize.width - app.defaultSize.width),
		y: clamp((desktopSize.height - app.defaultSize.height) / 2, desktopSize.height - app.defaultSize.height)
	};
	const automaticWindows = windows.filter((window) => window.autoPosition);
	const shouldOffset = automaticWindows.some((window) => overlaps(centered, app.defaultSize, window));

	return shouldOffset ? {
		x: clamp(centered.x + WINDOW_OFFSET, desktopSize.width - app.defaultSize.width),
		y: clamp(centered.y + WINDOW_OFFSET, desktopSize.height - app.defaultSize.height)
	} : centered;
}

// TODO: Using AppDefinition for now. Eventually a folder type will be added.
function buildWindow(window: AppDefinition, position: WindowPosition, zIndex: number): WindowInstance {
	return {
		id: `window:${window.type}-${window.id}`,
		appId: window.id,
		size: window.defaultSize,
		position,
		autoPosition: true,
		zIndex
	};
}

export default function Desktop() {
	const desktopRef = useRef<HTMLDivElement | null>(null);
	const initializedWindows = useRef(false);
	const [desktopSize, setDesktopSize] = useState<WindowSize>({ width: 0, height: 0 });
	const [windows, setWindows] = useState<WindowInstance[]>([]);

	useEffect(() => {
		const desktop = desktopRef.current;

		if (!desktop) {
			return;
		}

		const updateDesktopSize = () => {
			setDesktopSize({ width: desktop.clientWidth, height: desktop.clientHeight });
		};

		updateDesktopSize();
		const observer = new ResizeObserver(updateDesktopSize);
		observer.observe(desktop);

		return () => observer.disconnect();
	}, []);

	const startWindows = useMemo(() => {
		if (desktopSize.width === 0 || desktopSize.height === 0) {
			return [];
		}

		return REGISTRY.filter((app) => app.launchOnStart).reduce<WindowInstance[]>((openWindows, app) => {
			const position = getWindowPosition(app, desktopSize, openWindows);
			return [...openWindows, buildWindow(app, position, openWindows.length + 1)];
		}, []);
	}, [desktopSize]);

	const appsById = useMemo(() => {
		return new Map(REGISTRY.map((app) => [app.id, app]));
	}, []);

	useEffect(() => {
		if (!initializedWindows.current && startWindows.length > 0) {
			initializedWindows.current = true;
			setWindows(startWindows);
		}
	}, [startWindows]);

	const openWindow = (id: string) => {
		const app = appsById.get(id);

		if (!app) {
			console.warn(`App with id ${id} not found`);
			return;
		}

		if (windows.find((window) => window.appId === id)) {
			focusWindow(id);
			return;
		}

		setWindows((currentWindows) => {
			const position = getWindowPosition(app, desktopSize, currentWindows);
			return [...currentWindows, buildWindow(app, position, 0)];
		});
		focusWindow(`window:${app.type}-${app.id}`);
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

	const markWindowMoved = (id: string) => {
		setWindows((currentWindows) => currentWindows.map((window) => (
			window.id === id ? { ...window, autoPosition: false } : window
		)));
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
					<Window key={window.id} app={app} window={window} constraintsRef={desktopRef} onClose={closeWindow} onFocus={focusWindow} onMove={markWindowMoved} />
				);
			})}
		</div>
	)
}
