"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const locations = [
    {
        id: "japan",
        name: "Aurum Kyoto",
        city: "Kyoto, Japan",
        image: "/assets/reservations/japan_interior.png",
        description: "The origin. Where tradition meets fire.",
    },
    {
        id: "paris",
        name: "Marie Aurum",
        city: "Paris, France",
        image: "/assets/reservations/paris_interior.png",
        description: "Elegance and sumibiyaki in the City of Light.",
    },
    {
        id: "india",
        name: "Aurum Mumbai",
        city: "Mumbai, India",
        image: "/assets/reservations/india_interior.png",
        description: "Vibrant heritage fused with Japanese mastery.",
    },
];

export default function ReservationsPage() {
    return (
        <main className="min-h-screen bg-rich-black text-off-white pt-32 pb-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto space-y-16">

                {/* Header */}
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-6xl font-serif tracking-wider">RESERVATIONS</h1>
                    <p className="text-sm md:text-base text-white/60 tracking-widest uppercase">Select a location</p>
                </div>

                {/* Locations Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {locations.map((loc, index) => (
                        <Link href={`/reservations/${loc.id}`} key={loc.id} className="group relative block w-full aspect-[3/4] overflow-hidden">
                            {/* Background Image */}
                            <Image
                                src={loc.image}
                                alt={loc.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                            />

                            {/* Overlay Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-black/40 group-hover:bg-transparent transition-colors duration-500">
                                <span className="text-xs tracking-[0.2em] text-ember-gold uppercase mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                    Book Table
                                </span>
                                <h2 className="text-2xl md:text-3xl font-serif tracking-widest mb-2 border-b border-white/20 pb-4 group-hover:border-white transition-colors duration-500">
                                    {loc.name}
                                </h2>
                                <span className="text-xs uppercase tracking-widest text-white/80">
                                    {loc.city}
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </main>
    );
}
