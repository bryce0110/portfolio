"use client";

import { motion } from 'motion/react';
import { useRef } from 'react';

export default function Window() {
	const constraintsRef = useRef(null);

	return (
		<div ref={constraintsRef} className="w-screen h-screen">
			<motion.div drag dragMomentum={false} dragConstraints={constraintsRef} dragElastic={0} className="w-96 h-96 bg-white border-2 border-white">
				<div className="flex items-center justify-between bg-gray-700 p-1">
					<span />
					<span className="font-bold text-white">Funny Window</span>
					<button className="w-5 h-5 font-bold bg-red-600 hover:bg-red-700 flex items-center justify-center">x</button>
				</div>
			</motion.div>
		</div>
	)
}