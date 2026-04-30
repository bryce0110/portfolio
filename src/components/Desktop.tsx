"use client";

import { useRef, useState } from "react";
import Window from "@/components/Window";

export default function Desktop() {
	const desktopRef = useRef<HTMLDivElement | null>(null);

	const testWindows = [0, 1];

	const [windows, setWindows] = useState<number[]>(testWindows);

	const closeWindow = (id: number) => {
		setWindows((curr) => {
			return curr.filter((windowId) => windowId !== id);
		});
	}

	return (
		<div ref={desktopRef} className="relative h-screen w-screen">
			{windows.map((id) => (
				<Window key={id} id={id} constraintsRef={desktopRef} onClose={closeWindow} />
			))}
		</div>
	)
}