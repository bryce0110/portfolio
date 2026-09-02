"use client";

import { IconDefinition } from "@/models/window";
import Image from "next/image";

type IconProps = { 
    icon: IconDefinition;
    onClick?: () => void;
}

export default function Icon({ icon, onClick }: IconProps) {
    return (
        <button onClick={onClick} className="w-16 h-16 flex items-center justify-center hover:bg-gray-100/50 rounded-sm cursor-pointer">
            <Image src={icon.src} alt={icon.label} width={128} height={128} />
        </button>
    )
}