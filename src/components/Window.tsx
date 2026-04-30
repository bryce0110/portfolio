"use client";

import { motion } from 'motion/react';
import { RefObject } from 'react';

type WindowProps = {
	constraintsRef: RefObject<HTMLDivElement | null>;
	onClose: (index: number) => void;
	id: number;
}

export default function Window({constraintsRef, onClose, id}: WindowProps) {
	return (
		<motion.div
			drag
			dragMomentum={false}
			dragConstraints={constraintsRef}
			dragElastic={0}
			className="absolute w-96 h-96 bg-white border-2 border-white"
			style={{ zIndex: id + 1 }}
		>
			<div className="flex items-center justify-between bg-gray-700 p-1">
				<span />
				<span className="font-bold text-white">Funny Window</span>
				<button className="w-5 h-5 font-bold bg-red-600 hover:bg-red-700 flex items-center justify-center" onClick={() => onClose(id)}>
					x
				</button>
			</div>
		</motion.div>
	)
}