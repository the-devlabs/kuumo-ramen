"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Chef({ id }: { id?: string }) {
    return (
        <section id={id} className="sticky top-0 z-0 min-h-screen w-full bg-cream-white py-20 md:py-24 px-6 md:px-12 flex items-center justify-center">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 items-center w-full">
                {/* Left Column: Image */}
                <div className="relative w-full aspect-[3/4] overflow-hidden max-h-[65vh]">
                    <Image
                        src="/chef-kumo.png"
                        alt="Chef Chiho Murata"
                        fill
                        className="object-cover object-top"
                    />
                </div>

                {/* Right Column: Biography */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-8 md:space-y-12">
                    {/* Header */}
                    <div className="flex flex-col items-center md:items-start gap-3 md:gap-4">
                        <span className="text-rich-black text-base md:text-lg tracking-[0.2em] font-serif uppercase">
                            Kumo Ramen
                        </span>
                        <span className="text-ember-gold text-sm tracking-widest font-jp">
                            村田知穂
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif text-rich-black tracking-wider uppercase">
                            Chiho Murata
                        </h2>
                    </div>

                    {/* Bio Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-4 md:space-y-6 text-rich-black/80 font-sans leading-relaxed tracking-wide text-sm md:text-base max-w-lg"
                    >
                        <p>
                            Chiho was born in 1995 in the small city of Fukuroi, 220 km south of Tokyo, in Shizuoka Prefecture. Driven by a passion for sharing authentic Japanese cuisine, she moved to India to bring her culinary vision to life.
                        </p>
                        <p>
                            She joined Kumo Ramen as our executive chef, helping to refine our authentic ramen recipes and bring true Japanese flavors to DLF Mypad Lucknow. Under her guidance, Kumo Ramen has become a destination for soulful and traditional Japanese comfort food.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
