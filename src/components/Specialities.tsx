"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function Specialities() {
    const containerRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "center center"],
    });

    // Animation: Start wide (rectangle) and shrink to square
    // We'll control the width of the image container.
    // "nit the complete full screened one normal" -> maybe 90% or 100% of container, then to 50%
    const width = useTransform(scrollYProgress, [0.4, 0.8], ["100%", "45%"]);

    // Move center of image from center (50%) to left center (25%)
    // This effectively slides the image to the left column
    const left = useTransform(scrollYProgress, [0.4, 0.8], ["50%", "25%"]);

    // Text visual states: Opacity 0 -> 1, X offset 50 -> 0
    const textOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
    const textX = useTransform(scrollYProgress, [0.7, 0.9], [50, 0]);

    return (
        <section
            ref={containerRef}
            id="specialities"
            className="bg-rich-black py-24 md:py-32 flex flex-col items-center min-h-[120vh]"
        >
            <div className="container mx-auto px-6 md:px-12 mb-12 text-center">
                <h2 className="text-4xl md:text-6xl font-serif text-ember-gold tracking-widest uppercase mb-6">
                    Our Specialities
                </h2>
                <p className="text-off-white/70 font-sans max-w-2xl mx-auto tracking-wide leading-relaxed">
                    Experience the pinnacle of culinary artistry, where tradition meets innovation in every plate.
                </p>
            </div>

            <div className="w-full max-w-7xl px-6 md:px-12 h-[60vh] md:h-[70vh] relative">
                {/* Image Container - Absolute Positioning for movement */}
                <motion.div
                    style={{ width, left, x: "-50%" }}
                    className="h-full absolute top-0 overflow-hidden shadow-2xl z-10"
                >
                    <Image
                        src="/assets/special_dish.png"
                        alt="Our Specialities"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                </motion.div>

                {/* Hidden Text Container that reveals on the right */}
                <motion.div
                    style={{ opacity: textOpacity, x: textX }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] pl-8 md:pl-16 text-left hidden md:block z-0"
                >
                    <h3 className="text-3xl md:text-5xl font-serif text-off-white mb-6">
                        Signature Truffle
                    </h3>
                    <p className="text-off-white/80 font-sans leading-relaxed text-sm md:text-lg tracking-wide mb-6">
                        Sourced from the finest regions, our truffle selection embodies the essence of earth and aroma. A delicate balance of texture and taste that transforms the ordinary into the extraordinary.
                    </p>
                    <div className="flex gap-4">
                        <span className="text-ember-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-ember-gold pb-1">
                            Seasonal
                        </span>
                        <span className="text-ember-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-ember-gold pb-1">
                            Limited
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
