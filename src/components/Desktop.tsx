"use client";

import { useRef, useState } from "react";
import Window from "@/components/Window";

export default function Desktop() {
	const desktopRef = useRef<HTMLDivElement | null>(null);

	const testWindows = [0, 1];

	const [windows, setWindows] = useState<number[]>(testWindows);
	const [activeWindowId, setActiveWindowId] = useState<number | null>(null);

	const closeWindow = (id: number) => {
		setWindows((curr) => {
			return curr.filter((windowId) => windowId !== id);
		});
	};

	const focusWindow = (id: number) => {
		setActiveWindowId(id);
	};

	return (
		<div ref={desktopRef} className="relative h-screen w-screen overflow-hidden">
			{windows.map((id) => (
				<Window key={id} id={id} constraintsRef={desktopRef} onClose={closeWindow} onFocus={focusWindow} isActive={activeWindowId === id} />
			))}
		</div>
	)
}