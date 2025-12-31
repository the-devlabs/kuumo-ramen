"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Locations() {
    return (
        <section className="relative w-full min-h-screen z-20 flex items-center justify-center">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <Image
                    src="/assets/locations_menu.png"
                    alt="Menu/Locations Background"
                    fill
                    className="object-cover brightness-[0.3]" // Darken it significantly for text readability
                />
            </div>

            {/* Content */}
            <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-off-white">

                {/* Paris */}
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <span className="text-xl md:text-2xl font-serif text-muted-grey font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        炭火焼
                    </span>
                    <h3 className="text-xl tracking-widest uppercase font-serif">
                        Marie Aurum
                    </h3>
                    <span className="text-xs tracking-[0.2em] text-ember-gold uppercase">
                        Paris
                    </span>
                </div>

                {/* Barcelona */}
                <div className="flex flex-col items-center gap-2 group cursor-pointer scale-110">
                    <span className="text-xl md:text-2xl font-serif text-muted-grey font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        炭火焼
                    </span>
                    <h3 className="text-2xl md:text-3xl tracking-widest uppercase font-serif text-ember-gold">
                        Carlota Aurum
                    </h3>
                    <span className="text-xs tracking-[0.2em] text-off-white uppercase">
                        Barcelona
                    </span>
                    {/* Center visual accent if needed, for now just text hierarchy */}
                </div>

                {/* Madrid */}
                <div className="flex flex-col items-center gap-2 group cursor-pointer">
                    <span className="text-xl md:text-2xl font-serif text-muted-grey font-bold opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                        炭火焼
                    </span>
                    <h3 className="text-xl tracking-widest uppercase font-serif">
                        Pilar Aurum
                    </h3>
                    <span className="text-xs tracking-[0.2em] text-ember-gold uppercase">
                        Madrid
                    </span>
                </div>

            </div>
        </section>
    );
}
