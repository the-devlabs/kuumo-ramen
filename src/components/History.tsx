"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function History() {
    return (
        <section className="relative w-full bg-cream-white py-32 px-6 md:px-12 flex flex-col items-center">
            {/* Header */}
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center gap-4">
                <span className="text-rich-black text-lg tracking-[0.2em] font-serif uppercase">
                    Kumo Ramen
                </span>
                <span className="text-ember-gold text-sm tracking-widest font-jp">
                    歴史
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-rich-black tracking-wider">
                    HISTORY
                </h2>
            </div>

            {/* Images */}
            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-24 cursor-pointer">
                {/* Left Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-soft-charcoal group">
                    <Image
                        src="/pic-1.webp"
                        alt="Charcoal Grill"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
                {/* Right Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-soft-charcoal group">
                    <Image
                        src="/pic-2.webp"
                        alt="Kyoto Street"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
            </div>

            {/* Narrative Text */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-2xl text-center space-y-8 text-rich-black/80 font-sans leading-relaxed tracking-wide text-sm md:text-base"
            >
                <p>
                    In 2018, we discovered the authentic taste of ramen in Kyoto and decided to bring it to India. In 2021, the first real Japanese ramen experience in Lucknow was born at DLF Mypad: Kumo Ramen.
                </p>
                <p>
                    In 2023, we expanded our menu to include a variety of Japanese comfort foods, becoming a beloved spot for both locals and discerning food lovers.
                </p>
                <p>
                    Today, Kumo Ramen continues to serve the most authentic and soulful bowls of ramen, staying true to our Kyoto inspiration.
                </p>
            </motion.div>

        </section>
    );
}
