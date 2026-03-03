"use client";

import { motion } from "framer-motion";
import {
    Award,
    MapPin,
    Star,
    Calendar,
    ArrowRight,
    ShieldCheck,
} from "lucide-react";
import { giFruits } from "@/lib/data";
import { useCart } from "@/lib/cart";

export default function SeasonalPage() {
    const { addItem } = useCart();

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="relative bg-gradient-to-br from-earth-800 via-earth-900 to-amber-950 py-16 sm:py-24 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-20 right-10 w-80 h-80 bg-earth-500/15 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 -left-20 w-60 h-60 bg-earth-300/10 rounded-full blur-2xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 mb-4">
                        <Award className="w-5 h-5 text-earth-300" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-earth-300/80">
                            Heritage Collection
                        </span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-2xl">
                        India&apos;s finest
                        <br />
                        <span className="text-earth-300">GI-Tagged produce.</span>
                    </h1>
                    <p className="mt-5 text-sm sm:text-base text-earth-100/50 max-w-lg leading-relaxed">
                        Geographical Indication tagged — every product here carries the
                        authentic heritage of its origin. Taste terroir. Taste tradition.
                    </p>
                </div>
            </section>

            {/* GI Tag Explainer */}
            <section className="py-12 sm:py-16 bg-white/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-earth-50 to-cream-100 rounded-2xl p-6 sm:p-8 border border-earth-200/50"
                    >
                        <div className="flex items-start gap-4">
                            <div className="shrink-0 w-12 h-12 rounded-xl bg-earth-600 flex items-center justify-center">
                                <ShieldCheck className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-display font-bold text-earth-900 text-lg">
                                    What is a GI Tag?
                                </h3>
                                <p className="mt-2 text-sm text-earth-800/60 leading-relaxed max-w-2xl">
                                    A <strong>Geographical Indication (GI)</strong> tag is a legal
                                    certification that a product originates from a specific region,
                                    possessing qualities uniquely linked to that geography. Think
                                    of it as an appellation — like Champagne can only come from
                                    Champagne. These are India&apos;s culinary treasures.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Product Cards */}
            <section className="py-12 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="space-y-8 sm:space-y-12">
                        {giFruits.map((fruit, i) => (
                            <motion.div
                                key={fruit.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="card-premium overflow-hidden"
                            >
                                <div className="grid lg:grid-cols-5 gap-0">
                                    {/* Left: Visual */}
                                    <div className="lg:col-span-2 relative bg-gradient-to-br from-earth-50 via-cream-100 to-earth-100 p-8 sm:p-10 flex flex-col items-center justify-center min-h-[220px]">
                                        <span className="text-7xl sm:text-8xl mb-4">
                                            {fruit.image}
                                        </span>
                                        <div className="flex items-center gap-1.5 bg-earth-600 text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                                            <ShieldCheck className="w-3 h-3" />
                                            GI Certified
                                        </div>
                                        {!fruit.available && (
                                            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                                                <span className="bg-green-900 text-white text-sm font-bold px-6 py-2 rounded-full">
                                                    Coming Soon
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Right: Details */}
                                    <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-center gap-3 mb-3">
                                                <h3 className="font-display text-xl sm:text-2xl font-bold text-green-900">
                                                    {fruit.name}
                                                </h3>
                                                <div className="flex items-center gap-1 bg-earth-50 px-2 py-1 rounded-full">
                                                    <Star className="w-3 h-3 fill-earth-400 text-earth-400" />
                                                    <span className="text-xs font-semibold text-earth-700">
                                                        {fruit.rating}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-green-800/50">
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" />
                                                    {fruit.origin}, {fruit.state}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {fruit.season}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Award className="w-3 h-3" />
                                                    {fruit.giTag}
                                                </span>
                                            </div>

                                            {/* Story */}
                                            <div className="bg-cream-50 rounded-xl p-4 sm:p-5 mb-5 border border-cream-200">
                                                <p className="text-xs font-semibold text-earth-700 uppercase tracking-wider mb-2">
                                                    The Story
                                                </p>
                                                <p className="text-sm text-green-800/60 leading-relaxed">
                                                    {fruit.story}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Price + Action */}
                                        <div className="flex items-center justify-between pt-4 border-t border-green-100">
                                            <div>
                                                <span className="text-2xl font-bold text-green-900">
                                                    ₹{fruit.price}
                                                </span>
                                                <span className="text-sm text-green-700/40 ml-1.5">
                                                    / {fruit.unit}
                                                </span>
                                            </div>
                                            {fruit.available ? (
                                                <button
                                                    onClick={() =>
                                                        addItem({
                                                            id: fruit.id,
                                                            name: fruit.name,
                                                            price: fruit.price,
                                                            unit: fruit.unit,
                                                            image: fruit.image,
                                                            farmName: fruit.giTag,
                                                        })
                                                    }
                                                    className="flex items-center gap-2 bg-earth-600 hover:bg-earth-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-earth-600/20 active:scale-95"
                                                >
                                                    Pre-Book Now
                                                    <ArrowRight className="w-4 h-4" />
                                                </button>
                                            ) : (
                                                <span className="text-sm text-green-800/40 font-medium">
                                                    Not in season
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
