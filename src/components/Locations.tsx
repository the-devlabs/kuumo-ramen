"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Locations() {
    return (
        <section className="relative w-full min-h-screen z-20 flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <Image
                    src="/pic-5.webp"
                    alt="Menu/Locations Background"
                    fill
                    className="object-cover brightness-[0.3]" // Darken it significantly for text readability
                />
            </div>

            {/* Content */}
            <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-off-white">

                {/* Left */}
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <span className="text-xl md:text-2xl font-serif text-muted-grey font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        本物
                    </span>
                    <h3 className="text-xl tracking-widest uppercase font-serif">
                        Authentic
                    </h3>
                    <span className="text-xs tracking-[0.2em] text-ember-gold uppercase">
                        Ramen
                    </span>
                </div>

                {/* Center */}
                <div className="flex flex-col items-center gap-2 group cursor-pointer scale-110">
                    <span className="text-xl md:text-2xl font-serif text-muted-grey font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        雲ラーメン
                    </span>
                    <h3 className="text-2xl md:text-3xl tracking-widest uppercase font-serif text-ember-gold">
                        Kumo Ramen
                    </h3>
                    <span className="text-xs tracking-[0.2em] text-off-white uppercase">
                        DLF Mypad, Lucknow
                    </span>
                </div>

                {/* Right */}
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <span className="text-xl md:text-2xl font-serif text-muted-grey font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        旨味
                    </span>
                    <h3 className="text-xl tracking-widest uppercase font-serif">
                        Comfort
                    </h3>
                    <span className="text-xs tracking-[0.2em] text-ember-gold uppercase">
                        Food
                    </span>
                </div>

            </div>
        </section>
    );
}
