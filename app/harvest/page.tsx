"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, X, Sprout } from "lucide-react";
import { products, categories } from "@/lib/data";
import ProduceCard from "@/components/ProduceCard";

export default function HarvestPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [showFilters, setShowFilters] = useState(false);

    const filtered = products.filter((p) => {
        const matchesCategory =
            activeCategory === "All" || p.category === activeCategory;
        const matchesSearch =
            !searchQuery ||
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.farmName.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="min-h-screen">
            {/* Hero Banner */}
            <section className="relative bg-gradient-to-br from-green-800 via-green-900 to-green-950 py-16 sm:py-20">
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute -top-16 right-0 w-72 h-72 bg-green-600/15 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 -left-16 w-56 h-56 bg-green-400/10 rounded-full blur-2xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2 mb-4">
                        <Sprout className="w-5 h-5 text-green-300" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-green-300/80">
                            Fresh Harvest
                        </span>
                    </div>
                    <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                        Tomorrow&apos;s harvest,
                        <br />
                        <span className="text-green-300">ready for you.</span>
                    </h1>
                    <p className="mt-4 text-sm sm:text-base text-green-100/50 max-w-lg">
                        Everything below will be freshly harvested tomorrow morning from
                        farms near you. Pre-book now.
                    </p>

                    {/* Search Bar */}
                    <div className="mt-8 flex gap-3 max-w-xl">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-green-400/60" />
                            <input
                                type="text"
                                placeholder="Search produce or farm..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-11 pr-4 py-3.5 bg-white/10 backdrop-blur border border-white/10 rounded-full text-sm text-white placeholder:text-green-200/40 focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:bg-white/15 transition-all"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X className="w-3.5 h-3.5 text-green-300/60" />
                                </button>
                            )}
                        </div>
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center gap-2 px-5 py-3.5 bg-white/10 border border-white/10 rounded-full text-sm text-green-100/80 hover:bg-white/15 transition-all md:hidden"
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </section>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
                {/* Category Tabs */}
                <div className="mb-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={showFilters ? "open" : "closed"}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="flex flex-wrap gap-2"
                        >
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat
                                            ? "bg-green-700 text-white shadow-lg shadow-green-700/20"
                                            : "bg-white text-green-800/60 hover:bg-green-50 border border-green-100"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Results count */}
                <p className="text-xs text-green-800/40 mb-6">
                    {filtered.length} item{filtered.length !== 1 ? "s" : ""} available for tomorrow
                </p>

                {/* Grid */}
                {filtered.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {filtered.map((product) => (
                            <ProduceCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <span className="text-5xl mb-4 block">🌱</span>
                        <h3 className="font-display text-lg font-semibold text-green-900 mb-2">
                            No produce found
                        </h3>
                        <p className="text-sm text-green-800/50">
                            Try a different category or search term.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
