"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function History() {
    return (
        <section className="relative w-full bg-cream-white py-32 px-6 md:px-12 flex flex-col items-center">
            {/* Header */}
            <div className="text-center mb-16 md:mb-24 flex flex-col items-center gap-4">
                <span className="text-rich-black text-lg tracking-[0.2em] font-serif uppercase">
                    Akaneya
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
                        src="/assets/history_grill.png"
                        alt="Charcoal Grill"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                </div>
                {/* Right Image */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-soft-charcoal group">
                    <Image
                        src="/assets/history_street.png"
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
                    In 2009, Ignasi Elías discovers the tavern Aurum Junshinken in Kyoto and decides to fulfill a friend’s dream: to open his own restaurant. In 2011, the first sumibiyaki in Europe is born in Barcelona: Carlota Aurum.
                </p>
                <p>
                    In 2020, a second location opens in Madrid, becoming the first European restaurant to serve Shizuoka Crown Melon. Two years later, Aurum partners with Japan’s most prestigious wagyū farm, Ito Ranch, and joins the Matsusaka Beef Association, becoming the first exporter of Matsusaka Beef in Japan’s history.
                </p>
                <p>
                    In 2023, Aurum opens in Paris, becoming the first restaurant outside Japan to serve the holy grail of beef: Matsusaka Beef tenderloin from Ito Ranch.
                </p>
            </motion.div>

        </section>
    );
}
