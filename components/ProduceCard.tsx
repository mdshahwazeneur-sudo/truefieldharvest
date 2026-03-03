"use client";

import { motion } from "framer-motion";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/data";
import {
    Clock,
    MapPin,
    Star,
    Plus,
    ShieldCheck,
} from "lucide-react";

interface ProduceCardProps {
    product: Product;
}

export default function ProduceCard({ product }: ProduceCardProps) {
    const { addItem } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="card-premium group overflow-hidden"
        >
            {/* Image / Emoji Area */}
            <div className="relative bg-gradient-to-br from-green-50 to-cream-100 p-6 sm:p-8 flex items-center justify-center">
                <span className="text-6xl sm:text-7xl group-hover:scale-110 transition-transform duration-500">
                    {product.image}
                </span>
                {product.organic && (
                    <span className="absolute top-3 left-3 flex items-center gap-1 bg-green-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                        <ShieldCheck className="w-3 h-3" />
                        Organic
                    </span>
                )}
                <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 backdrop-blur text-green-800 text-xs font-medium px-2 py-1 rounded-full shadow-sm">
                    <Star className="w-3 h-3 fill-earth-400 text-earth-400" />
                    {product.rating}
                </div>
            </div>

            {/* Info */}
            <div className="p-4 sm:p-5 space-y-3">
                <div>
                    <h3 className="font-display font-semibold text-green-900 text-base sm:text-lg leading-tight">
                        {product.name}
                    </h3>
                    <p className="text-xs text-green-700/60 mt-1 line-clamp-1">
                        {product.description}
                    </p>
                </div>

                <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs text-green-800/60">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span>
                            {product.farmName} · {product.location}
                        </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-green-800/60">
                        <Clock className="w-3 h-3 shrink-0" />
                        <span>{product.harvestTime}</span>
                    </div>
                </div>

                <p className="text-[11px] text-terra-500 font-medium bg-terra-400/10 px-2 py-1 rounded-md inline-block">
                    {product.freshness}
                </p>

                {/* Price + Add */}
                <div className="flex items-center justify-between pt-2 border-t border-green-100">
                    <div>
                        <span className="text-lg font-bold text-green-900">
                            ₹{product.price}
                        </span>
                        <span className="text-xs text-green-700/50 ml-1">
                            / {product.unit}
                        </span>
                    </div>
                    <button
                        onClick={() =>
                            addItem({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                unit: product.unit,
                                image: product.image,
                                farmName: product.farmName,
                            })
                        }
                        className="flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-green-700/20 active:scale-95"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        Add
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
