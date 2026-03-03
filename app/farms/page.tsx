"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    MapPin,
    Star,
    ArrowRight,
    Leaf,
    Navigation,
    Award,
    Tractor,
} from "lucide-react";
import { farms } from "@/lib/data";

export default function FarmsPage() {
    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="relative bg-gradient-to-br from-green-800 via-green-900 to-emerald-950 py-16 sm:py-24 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-20 right-10 w-80 h-80 bg-green-500/15 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 -left-20 w-60 h-60 bg-green-300/10 rounded-full blur-2xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 mb-4">
                        <Tractor className="w-5 h-5 text-green-300" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-green-300/80">
                            Our Farm Partners
                        </span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight max-w-2xl">
                        Farms around
                        <br />
                        <span className="text-green-300">you.</span>
                    </h1>
                    <p className="mt-5 text-sm sm:text-base text-green-100/50 max-w-lg leading-relaxed">
                        Meet the real farmers behind your food. Every farm is verified,
                        every story is real. Know where your food comes from.
                    </p>
                </div>
            </section>

            {/* Stats bar */}
            <section className="bg-white/80 border-b border-green-100/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                        {[
                            { value: `${farms.length}+`, label: "Partner Farms" },
                            { value: "50 km", label: "Max Distance" },
                            { value: "4.8", label: "Avg Rating" },
                        ].map(({ value, label }) => (
                            <div key={label}>
                                <div className="text-xl sm:text-2xl font-bold text-green-900">
                                    {value}
                                </div>
                                <div className="text-[11px] text-green-700/50 uppercase tracking-wider mt-0.5">
                                    {label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Farm Cards */}
            <section className="py-12 sm:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {farms.map((farm, i) => (
                            <motion.div
                                key={farm.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                            >
                                <Link
                                    href={`/farms/${farm.id}`}
                                    className="group block card-premium overflow-hidden h-full"
                                >
                                    {/* Top: Farm visual */}
                                    <div className="relative bg-gradient-to-br from-green-50 via-cream-50 to-green-100 p-8 text-center">
                                        <span className="text-6xl block mb-3">
                                            {farm.emoji}
                                        </span>
                                        <div className="flex items-center justify-center gap-1.5">
                                            <Star className="w-3.5 h-3.5 fill-earth-400 text-earth-400" />
                                            <span className="text-sm font-semibold text-earth-700">
                                                {farm.rating}
                                            </span>
                                        </div>
                                        {/* Distance badge */}
                                        <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/80 backdrop-blur-sm text-green-800 text-[10px] font-semibold px-2.5 py-1.5 rounded-full border border-green-100/50">
                                            <Navigation className="w-2.5 h-2.5" />
                                            {farm.distance}
                                        </div>
                                    </div>

                                    {/* Bottom: Info */}
                                    <div className="p-5 sm:p-6">
                                        <h3 className="font-display text-lg font-bold text-green-900 group-hover:text-green-700 transition-colors">
                                            {farm.name}
                                        </h3>
                                        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-green-700/50">
                                            <MapPin className="w-3 h-3" />
                                            {farm.location}
                                        </div>
                                        <p className="mt-3 text-sm text-green-800/50 leading-relaxed line-clamp-2">
                                            {farm.description}
                                        </p>

                                        {/* Specialties */}
                                        <div className="flex flex-wrap gap-1.5 mt-4">
                                            {farm.specialties.map((s) => (
                                                <span
                                                    key={s}
                                                    className="text-[10px] font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-100"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                        </div>

                                        {/* Certifications */}
                                        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-green-100/50">
                                            {farm.certifications.slice(0, 2).map((c) => (
                                                <span
                                                    key={c}
                                                    className="flex items-center gap-1 text-[10px] text-earth-600"
                                                >
                                                    <Award className="w-3 h-3" />
                                                    {c}
                                                </span>
                                            ))}
                                        </div>

                                        {/* CTA */}
                                        <div className="flex items-center gap-1.5 mt-4 text-sm font-semibold text-green-700 group-hover:text-green-600 group-hover:gap-2.5 transition-all">
                                            <Leaf className="w-4 h-4" />
                                            View portfolio
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
