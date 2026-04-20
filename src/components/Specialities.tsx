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

    const width = useTransform(scrollYProgress, [0.4, 0.8], ["100%", "45%"]);
    const left = useTransform(scrollYProgress, [0.4, 0.8], ["50%", "25%"]);
    const textOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
    const textX = useTransform(scrollYProgress, [0.7, 0.9], [50, 0]);

    return (
        <section
            ref={containerRef}
            id="specialities"
            className="bg-rich-black py-20 md:py-32 flex flex-col items-center min-h-[auto] md:min-h-[120vh]"
        >
            <div className="container mx-auto px-6 md:px-12 mb-10 md:mb-12 text-center">
                <h2 className="text-3xl md:text-6xl font-serif text-ember-gold tracking-widest uppercase mb-4 md:mb-6">
                    Our Specialities
                </h2>
                <p className="text-off-white/70 font-sans max-w-2xl mx-auto tracking-wide leading-relaxed text-sm md:text-base">
                    Experience the pinnacle of culinary artistry, where tradition meets innovation in every bowl.
                </p>
            </div>

            {/* Mobile Layout */}
            <div className="md:hidden w-full px-6 flex flex-col gap-8">
                <div className="relative w-full aspect-[4/3] overflow-hidden shadow-2xl">
                    <Image
                        src="/menu-ramen.png"
                        alt="Signature Kumo Ramen Bowl"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
                <div className="space-y-4">
                    <h3 className="text-2xl font-serif text-off-white">Signature Kumo Ramen</h3>
                    <p className="text-off-white/80 font-sans leading-relaxed text-sm tracking-wide">
                        Crafted with our rich, slow-simmered broth and authentic noodles, our signature ramen is an unforgettable bowl of comfort and deep umami flavors.
                    </p>
                    <div className="flex gap-4">
                        <span className="text-ember-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-ember-gold pb-1">Seasonal</span>
                        <span className="text-ember-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-ember-gold pb-1">Limited</span>
                    </div>
                </div>
            </div>

            {/* Desktop Layout: scroll animated */}
            <div className="hidden md:block w-full max-w-7xl px-12 h-[70vh] relative">
                <motion.div
                    style={{ width, left, x: "-50%" }}
                    className="h-full absolute top-0 overflow-hidden shadow-2xl z-10"
                >
                    <Image
                        src="/menu-ramen.png"
                        alt="Signature Kumo Ramen Bowl"
                        fill
                        className="object-cover"
                        sizes="50vw"
                        priority
                    />
                </motion.div>

                <motion.div
                    style={{ opacity: textOpacity, x: textX }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] pl-16 text-left z-0"
                >
                    <h3 className="text-5xl font-serif text-off-white mb-6">Signature Kumo Ramen</h3>
                    <p className="text-off-white/80 font-sans leading-relaxed text-lg tracking-wide mb-6">
                        Crafted with our rich, slow-simmered broth and authentic noodles, our signature ramen is an unforgettable bowl of comfort and deep umami flavors.
                    </p>
                    <div className="flex gap-4">
                        <span className="text-ember-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-ember-gold pb-1">Seasonal</span>
                        <span className="text-ember-gold uppercase tracking-[0.2em] text-xs font-bold border-b border-ember-gold pb-1">Limited</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
