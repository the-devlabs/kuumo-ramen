"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > window.innerHeight * 0.8) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    });

    const textColorClass = isScrolled ? "text-rich-black" : "text-off-white";
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <>
            <header className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-5 md:px-12 transition-colors duration-500 ${isMenuOpen ? "text-off-white" : textColorClass}`}>
                {/* Logo */}
                <div className="text-lg md:text-2xl font-serif tracking-widest font-bold z-50 relative">
                    KUMO RAMEN
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4 md:gap-8 z-50 relative">
                    {/* Menu Button (Desktop) */}
                    <a href="/menu" className={`hidden md:block text-xs tracking-widest uppercase hover:text-ember-gold transition-colors ${isMenuOpen ? "opacity-0 pointer-events-none" : ""}`}>
                        Menu
                    </a>

                    {/* Reservations Button (Desktop) */}
                    <a href="/reservations" className={`hidden md:block text-xs tracking-widest uppercase hover:text-ember-gold transition-colors ${isMenuOpen ? "opacity-0 pointer-events-none" : ""}`}>
                        Reservations
                    </a>

                    {/* Hamburger Menu Trigger */}
                    <button
                        className="p-2 hover:opacity-70 transition-opacity"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <span className="text-xl font-bold">✕</span>
                        ) : (
                            <Menu className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                        )}
                    </button>
                </div>
            </header>

            {/* Hamburger Menu Overlay */}
            <motion.div
                initial={{ opacity: 0, pointerEvents: "none" }}
                animate={{ opacity: isMenuOpen ? 1 : 0, pointerEvents: isMenuOpen ? "auto" : "none" }}
                transition={{ duration: 0.4 }}
                className="fixed inset-0 bg-rich-black z-40 flex items-center justify-center"
            >
                <nav className="flex flex-col items-center gap-8 text-off-white font-serif text-2xl md:text-4xl tracking-widest uppercase">
                    <a href="/" onClick={() => setIsMenuOpen(false)} className="hover:text-ember-gold transition-colors">Home</a>
                    <a href="/menu" onClick={() => setIsMenuOpen(false)} className="hover:text-ember-gold transition-colors">Menu</a>
                    <a href="/#story" onClick={() => setIsMenuOpen(false)} className="hover:text-ember-gold transition-colors">Our Story</a>
                    <a href="/#chef" onClick={() => setIsMenuOpen(false)} className="hover:text-ember-gold transition-colors">The Chef</a>
                    <a href="/reservations" onClick={() => setIsMenuOpen(false)} className="hover:text-ember-gold transition-colors text-ember-gold">Reservations</a>
                </nav>
            </motion.div>
        </>
    );
}
