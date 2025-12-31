"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, CheckCircle } from "lucide-react";

// --- Data ---
const branchData: Record<string, {
    name: string;
    city: string;
    description: string;
    heroImage: string;
    foodImage: string;
    heritage: string;
    speciality: string;
}> = {
    japan: {
        name: "Aurum Kyoto",
        city: "Kyoto",
        description: "The birthplace of our tradition. Experience the authentic sumibiyaki in its purest form.",
        heroImage: "/assets/reservations/japan_interior.png",
        foodImage: "/assets/reservations/japan_food.png",
        heritage: "Founded in 1930s Kyoto, Aurum Junshinken began as a humble tavern. It preserved the ancient style of charcoal grilling when modern gas stoves took over Japan.",
        speciality: "Matsusaka A5 Wagyu Beef - The holy grail of beef, sourced directly from Ito Ranch.",
    },
    paris: {
        name: "Marie Aurum",
        city: "Paris",
        description: "A fusion of Japanese mastery and French elegance.",
        heroImage: "/assets/reservations/paris_interior.png",
        foodImage: "/assets/reservations/paris_food.png",
        heritage: "Bringing the silence and respect of the Japanese table to the vibrant culinary heart of Paris.",
        speciality: "Shizuoka Crown Melon - The most expensive fruit in the world, served with French artistic flair.",
    },
    india: {
        name: "Aurum Mumbai",
        city: "Mumbai",
        description: "Where fire encounters spice. A bold reinterpretation of heritage.",
        heroImage: "/assets/reservations/india_interior.png",
        foodImage: "/assets/reservations/india_food.png",
        heritage: "A bold step into the vibrant culture of India, blending strict Japanese grilling techniques with locally sourced spices.",
        speciality: "Charcoal Grilled Fusion - Traditional yakitori elevated with subtle Indian spice blends.",
    },
};

export default function BranchPage() {
    const params = useParams();
    const branchId = params.branch as string;
    const data = branchData[branchId];

    const [date, setDate] = useState("");
    const [guests, setGuests] = useState("2");
    const [time, setTime] = useState("");
    const [isBooked, setIsBooked] = useState(false);

    if (!data) return <div className="min-h-screen flex items-center justify-center text-white">Location not found.</div>;

    const handleBooking = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setIsBooked(true);
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-rich-black text-off-white">
            {/* Hero Section */}
            <section className="relative h-[70vh] w-full">
                <Image src={data.heroImage} alt={data.name} fill className="object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-rich-black via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                        <span className="text-ember-gold tracking-[0.3em] uppercase text-sm mb-2 block">{data.city}</span>
                        <h1 className="text-5xl md:text-7xl font-serif mb-4">{data.name}</h1>
                        <p className="max-w-xl text-lg opacity-80 font-sans">{data.description}</p>
                    </motion.div>
                </div>
            </section>

            {/* Content Grid */}
            <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: branchId === 'paris' ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={`space-y-12 ${branchId === 'paris' ? 'md:order-2' : ''}`}
                >
                    <div className="space-y-4">
                        <h2 className="text-3xl font-serif text-ember-gold">Heritage</h2>
                        <p className="leading-relaxed opacity-80">{data.heritage}</p>
                    </div>
                    <div className="space-y-4">
                        <h2 className="text-3xl font-serif text-ember-gold">Speciality</h2>
                        <p className="leading-relaxed opacity-80">{data.speciality}</p>
                    </div>
                </motion.div>

                {/* Food Image */}
                <motion.div
                    initial={{ opacity: 0, x: branchId === 'paris' ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={`relative aspect-square w-full overflow-hidden ${branchId === 'paris' ? 'md:order-1' : ''}`}
                >
                    <Image src={data.foodImage} alt="Signature Dish" fill className="object-cover" />
                </motion.div>
            </section>

            {/* Booking Section */}
            <section className="bg-soft-charcoal py-24 px-6 md:px-12" id="book">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-serif mb-12">Make a Reservation</h2>

                    <AnimatePresence mode="wait">
                        {!isBooked ? (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                onSubmit={handleBooking}
                                className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-rich-black p-8 border border-white/5"
                            >
                                {/* Date Picker */}
                                <div className="space-y-2 text-left">
                                    <label className="text-xs uppercase tracking-widest text-ember-gold flex items-center gap-2">
                                        <Calendar className="w-4 h-4" /> Date
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        className="w-full bg-soft-charcoal border border-white/10 p-3 text-white focus:outline-none focus:border-ember-gold transition-colors"
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>

                                {/* Guests */}
                                <div className="space-y-2 text-left">
                                    <label className="text-xs uppercase tracking-widest text-ember-gold flex items-center gap-2">
                                        <Users className="w-4 h-4" /> Guests
                                    </label>
                                    <select
                                        className="w-full bg-soft-charcoal border border-white/10 p-3 text-white focus:outline-none focus:border-ember-gold transition-colors"
                                        onChange={(e) => setGuests(e.target.value)}
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n} Guests</option>)}
                                    </select>
                                </div>

                                {/* Time */}
                                <div className="space-y-2 text-left">
                                    <label className="text-xs uppercase tracking-widest text-ember-gold flex items-center gap-2">
                                        <Clock className="w-4 h-4" /> Time
                                    </label>
                                    <select
                                        required
                                        className="w-full bg-soft-charcoal border border-white/10 p-3 text-white focus:outline-none focus:border-ember-gold transition-colors"
                                        onChange={(e) => setTime(e.target.value)}
                                    >
                                        <option value="">Select Time</option>
                                        <option value="18:00">18:00</option>
                                        <option value="19:00">19:00</option>
                                        <option value="20:00">20:00</option>
                                        <option value="21:00">21:00</option>
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    className="md:col-span-3 bg-ember-gold text-rich-black py-4 font-bold tracking-widest uppercase hover:bg-white transition-colors mt-4"
                                >
                                    Confirm Reservation
                                </button>
                            </motion.form>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-rich-black p-12 border border-ember-gold/30 flex flex-col items-center gap-6"
                            >
                                <CheckCircle className="w-16 h-16 text-ember-gold" />
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-serif">Reservation Confirmed</h3>
                                    <p className="opacity-70">Thank you for choosing {data.name}.</p>
                                    <div className="text-sm opacity-50 space-y-1 mt-4">
                                        <p>{date} at {time}</p>
                                        <p>{guests} Guests</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsBooked(false)}
                                    className="text-ember-gold text-sm uppercase tracking-widest hover:text-white mt-4"
                                >
                                    Make another booking
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </main>
    );
}
