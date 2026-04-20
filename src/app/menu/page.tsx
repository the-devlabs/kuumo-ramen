"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CloudRain, Leaf, Flame, ShieldCheck } from "lucide-react";

const menuCategories = [
    {
        title: "Signature Ramen",
        items: [
            {
                name: "Classic Tonkotsu",
                description: "Rich, 18-hour pork bone broth, tender chashu, ajitama, wood ear mushrooms, and fresh scallions.",
                price: "₹850",
                image: "/menu-1.png",
                dietary: [],
            },
            {
                name: "Spicy Miso Ramen",
                description: "Vibrant red miso broth infused with chili oil, topped with spicy ground pork, sweet corn, and a soft-boiled egg.",
                price: "₹950",
                image: "/menu-2.png",
                dietary: ["Spicy"],
            },
            {
                name: "Vegan Mushroom Shoyu",
                description: "Deep umami broth made from roasted shiitake mushrooms and kombu, topped with grilled tofu and bamboo shoots.",
                price: "₹800",
                image: "/menu-3.png",
                dietary: ["Vegetarian", "Vegan"],
            }
        ],
    },
    {
        title: "Appetizers & Sides",
        items: [
            {
                name: "Pork Gyoza",
                description: "Pan-fried crispy dumplings filled with juicy pork and cabbage, served with our signature soy-vinegar dip.",
                price: "₹450",
                image: "/menu-gyoza.png",
                dietary: [],
            },
            {
                name: "Spicy Edamame",
                description: "Steamed young soybeans tossed in our house-made chili garlic sauce.",
                price: "₹300",
                image: "/menu-4.png",
                dietary: ["Vegetarian", "Vegan", "Spicy", "Gluten-Free Option"],
            },
            {
                name: "Matcha Mochi",
                description: "Soft, chewy sweet rice cakes with a rich matcha green tea filling.",
                price: "₹350",
                image: "/menu-5.png",
                dietary: ["Vegetarian", "Gluten-Free Option"],
            },
        ],
    },
];

const filters = [
    { id: "all", label: "All Items", icon: null },
    { id: "Vegetarian", label: "Vegetarian", icon: <Leaf className="w-4 h-4" /> },
    { id: "Vegan", label: "Vegan", icon: <Leaf className="w-4 h-4" /> },
    { id: "Spicy", label: "Spicy", icon: <Flame className="w-4 h-4" /> },
    { id: "Gluten-Free Option", label: "Gluten-Free", icon: <ShieldCheck className="w-4 h-4" /> }
];

export default function MenuPage() {
    const [activeFilter, setActiveFilter] = useState("all");

    // Weather mock state (could be fetched from a real API)
    const isRaining = true; 

    return (
        <main className="min-h-screen bg-rich-black text-off-white pt-32 pb-24 px-6 md:px-12">
            <div className="max-w-7xl mx-auto space-y-24">
                
                {/* Header */}
                <div className="text-center space-y-6">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-serif tracking-wider text-ember-gold"
                    >
                        OUR MENU
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-sm md:text-base text-white/60 tracking-widest uppercase"
                    >
                        Comfort in every bowl
                    </motion.p>
                </div>

                {/* Weather Banner */}
                {isRaining && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 }}
                        className="bg-soft-charcoal border border-ember-gold/30 rounded-none p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 justify-center text-center md:text-left"
                    >
                        <div className="p-4 bg-rich-black rounded-full border border-white/10">
                            <CloudRain className="w-8 h-8 text-off-white opacity-80" />
                        </div>
                        <div>
                            <h3 className="text-xl font-serif text-ember-gold mb-2">Looks like it's raining in Lucknow today.</h3>
                            <p className="text-white/70 font-sans tracking-wide">
                                The perfect weather to warm up. We recommend the <strong className="text-white">Spicy Miso Ramen</strong> to keep you cozy.
                            </p>
                        </div>
                    </motion.div>
                )}

                {/* Dietary Filter */}
                <div className="flex flex-col items-center space-y-4">
                    <span className="text-xs tracking-[0.2em] uppercase text-white/40">Filter Menu</span>
                    <div className="flex flex-wrap justify-center gap-4">
                        {filters.map(filter => (
                            <button
                                key={filter.id}
                                onClick={() => setActiveFilter(filter.id)}
                                className={`flex items-center gap-2 px-6 py-3 border text-xs tracking-widest uppercase transition-all duration-300 ${
                                    activeFilter === filter.id 
                                        ? "border-ember-gold bg-ember-gold/10 text-ember-gold" 
                                        : "border-white/10 text-white/60 hover:border-white/40 hover:text-white"
                                }`}
                            >
                                {filter.icon}
                                {filter.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Categories */}
                <div className="space-y-32">
                    {menuCategories.map((category) => {
                        // Filter items in category based on active filter
                        const filteredItems = category.items.filter(item => 
                            activeFilter === "all" ? true : item.dietary.includes(activeFilter)
                        );

                        // Only show category if it has items after filtering
                        if (filteredItems.length === 0) return null;

                        return (
                            <section key={category.title} className="space-y-12">
                                <h2 className="text-3xl md:text-4xl font-serif border-b border-ember-gold/30 pb-4">
                                    {category.title}
                                </h2>

                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
                                    <AnimatePresence mode="popLayout">
                                        {filteredItems.map((item, itemIndex) => (
                                            <motion.div 
                                                layout
                                                key={item.name}
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                transition={{ duration: 0.4 }}
                                                className="group cursor-pointer"
                                            >
                                                <div className="relative w-full aspect-[4/3] overflow-hidden mb-6">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fill
                                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                    {/* Hover Overlay */}
                                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                                        <span className="text-sm tracking-[0.2em] uppercase text-ember-gold border border-ember-gold px-6 py-2">
                                                            View Details
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="space-y-3">
                                                    <div className="flex justify-between items-baseline border-b border-white/10 pb-3">
                                                        <h3 className="text-2xl font-serif text-ember-gold group-hover:text-white transition-colors duration-300">
                                                            {item.name}
                                                        </h3>
                                                        <span className="font-sans text-lg text-white/80">{item.price}</span>
                                                    </div>
                                                    <p className="text-white/60 font-sans leading-relaxed text-sm md:text-base">
                                                        {item.description}
                                                    </p>
                                                    <div className="flex flex-wrap gap-2 pt-2">
                                                        {item.dietary.map(tag => (
                                                            <span key={tag} className="text-xs tracking-widest uppercase text-muted-grey border border-white/10 px-2 py-1">
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </section>
                        );
                    })}
                </div>
            </div>
        </main>
    );
}
