"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="relative w-full bg-rich-black text-white/40 py-12 px-6 md:px-12 z-40 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-xs tracking-widest uppercase">

                {/* Left: Copyright */}
                <div className="text-center md:text-left">
                    &copy; {new Date().getFullYear()} Aurum Group. All rights reserved.
                </div>

                {/* Center: Legal Links */}
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-ember-gold transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-ember-gold transition-colors">Terms of Service</Link>
                    <Link href="#" className="hover:text-ember-gold transition-colors">Cookies</Link>
                </div>

                {/* Right: Socials (Text for now) */}
                <div className="flex gap-6">
                    <Link href="#" className="hover:text-ember-gold transition-colors">Instagram</Link>
                    <Link href="#" className="hover:text-ember-gold transition-colors">Facebook</Link>
                </div>
            </div>
        </footer>
    );
}
