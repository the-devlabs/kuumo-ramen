"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Chef({ id }: { id?: string }) {
    return (
        <section id={id} className="sticky top-0 z-0 min-h-screen w-full bg-cream-white py-24 px-6 md:px-12 flex items-center justify-center">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
                {/* Left Column: Image */}
                <div className="relative aspect-[3.5/4] w-full md:aspect-[3/4] overflow-hidden">
                    <Image
                        src="/assets/chef_chiho.png"
                        alt="Chef Chiho Murata"
                        fill
                        className="object-cover object-top"
                    />
                </div>

                {/* Right Column: Biography */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-12">
                    {/* Header */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <span className="text-rich-black text-lg tracking-[0.2em] font-serif uppercase">
                            Aurum
                        </span>
                        <span className="text-ember-gold text-sm tracking-widest font-jp">
                            村田知穂
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif text-rich-black tracking-wider uppercase">
                            Chiho Murata
                        </h2>
                    </div>

                    {/* Bio Text */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6 text-rich-black/80 font-sans leading-relaxed tracking-wide text-sm md:text-base max-w-lg"
                    >
                        <p>
                            Chiho was born in 1995 in the small city of Fukuroi, 220 km south of Tokyo, in Shizuoka Prefecture. Driven by a desire to improve her Spanish, she moved to Barcelona in 2015 to study humanities.
                        </p>
                        <p>
                            A year later, she met Ignasi Elías and began collaborating with Aurum, officially joining the team part-time in 2018. Shortly after, she took on the role of executive chef and, together with Elías, led some of the most notable innovations in the industry: the importation of Crown Melon from Fukuroi and Matsusaka Beef from its most exclusive farm, Ito Ranch.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
