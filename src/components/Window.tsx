"use client";

import { motion, PanInfo, useDragControls, useMotionValue } from 'motion/react';
import { RefObject, useState } from 'react';
import Image from 'next/image';
import { AppDefinition, WindowInstance } from '@/models/window';

type WindowProps = {
	constraintsRef: RefObject<HTMLDivElement | null>;
	app: AppDefinition;
	window: WindowInstance;
	onClose: (id: string) => void;
	onFocus: (id: string) => void;
	onMove: (id: string) => void;
}

type ResizeHandleProps = {
	dir: "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";
	onResizeStart: () => void;
	onResize: (info: PanInfo, dir: string) => void;
	onResizeEnd: () => void;
	className: string;
}

function ResizeHandle({dir, onResizeStart, onResize, onResizeEnd, className}: ResizeHandleProps) {
	return (
		<motion.div
			onPointerDown={(e) => {
				// It took me 2 hours to figure this out oh my god
				// If you don't stop propagation, and run onResizeStart in this hook (NOT onPanStart), 
				// the parent drag will run for a couple frames, causing some jank
				e.stopPropagation();
				onResizeStart();
			}}
			onPan={(_, info) => onResize(info, dir)}
			onPanEnd={onResizeEnd}
			onPointerUp={onResizeEnd}
			onPointerCancel={onResizeEnd}
			onLostPointerCapture={onResizeEnd}
			className={`${className} select-none touch-none`}
			style={{ touchAction: "none" }}
		/>
	)
}

export default function Window({constraintsRef, app, window, onClose, onFocus, onMove}: WindowProps) {
	const Content = app.content;
	const x = useMotionValue(window.position.x);
	const y = useMotionValue(window.position.y);
	const width = useMotionValue(window.size.width);
	const height = useMotionValue(window.size.height);

	const dragControls = useDragControls();
	const [isResizing, setIsResizing] = useState(false);

	const onResizeStart = () => {
		setIsResizing(true);
		onFocus(window.id);
	};

	const onResize = (info: PanInfo, dir: string) => {
		const viewportWidth= constraintsRef.current?.clientWidth ?? 0;
		const viewportHeight = constraintsRef.current?.clientHeight ?? 0;

		const MIN = 200;
		const dX = info.delta.x;
		const dY = info.delta.y;

		const bottom = y.get() + height.get();
		const right = x.get() + width.get();

		if (dir.includes("n")) {
			const nextTop = Math.max(0, Math.min(bottom - MIN, y.get() + dY));
			height.set(bottom - nextTop);
			y.set(nextTop);
		}
		if (dir.includes("s")) {
			const nextBottom = Math.min(viewportHeight, Math.max(y.get() + MIN, bottom + dY));
			height.set(nextBottom - y.get());
		}
		if (dir.includes("e")) {
			const nextRight = Math.min(viewportWidth, Math.max(x.get() + MIN, right + dX));
			width.set(nextRight - x.get());
		}
		if (dir.includes("w")) {
			const nextLeft = Math.max(0, Math.min(right - MIN, x.get() + dX));
			width.set(right - nextLeft);
			x.set(nextLeft);
		}
	}

	const onResizeEnd = () => {
		setIsResizing(false);
	};


	return (
		<motion.div
			drag={!isResizing}
			dragMomentum={false}
			dragConstraints={constraintsRef}
			dragControls={dragControls}
			dragListener={false}
			dragElastic={0}
			onPointerDown={() => onFocus(window.id)}
			onDragEnd={(_, info) => {
				if (info.offset.x !== 0 || info.offset.y !== 0) {
					onMove(window.id);
				}
			}}
			className="flex flex-col absolute bg-white border-1 border-black select-none"
			style={{ width, height, x, y, zIndex: window.zIndex }}
		>
			<div
				onPointerDown={(e) => {
					e.preventDefault();
					dragControls.start(e);
				}}
				className="flex items-center justify-between bg-gray-700 p-1"
			>
				<Image src={app.icon.src} alt={app.icon.label} width={16} height={16} />
				<span className="text-sm font-bold uppercase tracking-widest text-white">{app.title}</span>
				<button className="w-5 h-5 font-bold bg-red-600 hover:bg-red-700 flex items-center justify-center" onClick={() => onClose(window.id)}>
					x
				</button>
			</div>

			<div className="flex-1 min-h-0 relative w-full select-text overflow-hidden p-4 text-black">
				<Content />
			</div>

			{/* Edges */}
			<ResizeHandle dir="n" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute top-0 left-0 right-0 h-2 cursor-ns-resize" />
			<ResizeHandle dir="s" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute bottom-0 left-0 right-0 h-2 cursor-ns-resize" />
			<ResizeHandle dir="e" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute top-0 bottom-0 right-0 w-2 cursor-ew-resize" />
			<ResizeHandle dir="w" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute top-0 bottom-0 left-0 w-2 cursor-ew-resize" />

			{/* Corners */}
			<ResizeHandle dir="ne" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute top-0 right-0 w-2 h-2 cursor-nesw-resize z-10" />
			<ResizeHandle dir="nw" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute top-0 left-0 w-2 h-2 cursor-nwse-resize z-10" />
			<ResizeHandle dir="se" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute bottom-0 right-0 w-2 h-2 cursor-nwse-resize z-10" />
			<ResizeHandle dir="sw" onResizeStart={onResizeStart} onResize={onResize} onResizeEnd={onResizeEnd} className="absolute bottom-0 left-0 w-2 h-2 cursor-nesw-resize z-10" />
		</motion.div>
	)
}
