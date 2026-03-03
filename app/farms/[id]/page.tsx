"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    MapPin,
    Star,
    ArrowLeft,
    ArrowRight,
    Calendar,
    Award,
    Clock,
    Leaf,
    CheckCircle,
    XCircle,
    Tractor,
    Minus,
    Plus,
    ShoppingCart,
    Timer,
} from "lucide-react";
import { farms } from "@/lib/data";
import { useCart } from "@/lib/cart";

const deliverySlots = [
    { id: "slot-1", label: "Early Morning", time: "6:00 – 8:00 AM", icon: "🌅" },
    { id: "slot-2", label: "Morning", time: "8:00 – 10:00 AM", icon: "☀️" },
    { id: "slot-3", label: "Late Morning", time: "10:00 – 12:00 PM", icon: "🌤️" },
    { id: "slot-4", label: "Afternoon", time: "12:00 – 2:00 PM", icon: "🕐" },
];

export default function FarmDetailPage() {
    const params = useParams();
    const router = useRouter();
    const farm = farms.find((f) => f.id === params.id);
    const { addItem, items: cartItems, totalItems } = useCart();

    // Quantity state per product (keyed by product name)
    const [quantities, setQuantities] = useState<Record<string, number>>({});
    // Selected delivery slot
    const [selectedSlot, setSelectedSlot] = useState("slot-1");
    // Show added-to-cart confirmation
    const [addedProducts, setAddedProducts] = useState<Record<string, boolean>>({});

    if (!farm) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <span className="text-6xl block mb-4">🌾</span>
                    <h1 className="font-display text-2xl font-bold text-green-900 mb-2">
                        Farm not found
                    </h1>
                    <p className="text-sm text-green-700/50 mb-6">
                        We couldn&apos;t find the farm you&apos;re looking for.
                    </p>
                    <Link
                        href="/farms"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to all farms
                    </Link>
                </div>
            </div>
        );
    }

    const getQty = (name: string) => quantities[name] || 1;

    const setQty = (name: string, val: number) => {
        if (val < 1) val = 1;
        if (val > 20) val = 20;
        setQuantities((prev) => ({ ...prev, [name]: val }));
    };

    const handleAddToCart = (product: typeof farm.products[0]) => {
        const qty = getQty(product.name);
        const productId = `${farm.id}-${product.name.replace(/\s+/g, "-").toLowerCase()}`;

        // Add item for each quantity
        for (let i = 0; i < qty; i++) {
            addItem({
                id: productId,
                name: product.name,
                price: product.price,
                unit: product.unit,
                image: product.emoji,
                farmName: farm.name,
            });
        }

        // Show confirmation
        setAddedProducts((prev) => ({ ...prev, [product.name]: true }));
        setTimeout(() => {
            setAddedProducts((prev) => ({ ...prev, [product.name]: false }));
        }, 2000);
    };

    const handleProceedToCheckout = () => {
        router.push("/checkout");
    };

    const availableProducts = farm.products.filter((p) => p.available);
    const unavailableProducts = farm.products.filter((p) => !p.available);
    const selectedSlotInfo = deliverySlots.find((s) => s.id === selectedSlot);

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="relative bg-gradient-to-br from-green-800 via-green-900 to-emerald-950 py-16 sm:py-24 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-20 right-10 w-80 h-80 bg-green-500/15 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 -left-20 w-60 h-60 bg-green-300/10 rounded-full blur-2xl" />
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/farms"
                        className="inline-flex items-center gap-1.5 text-xs text-green-300/70 hover:text-green-200 transition-colors mb-6"
                    >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        All Farms
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-end gap-6">
                        <div className="shrink-0">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center border border-white/10">
                                <span className="text-5xl sm:text-6xl">
                                    {farm.emoji}
                                </span>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex items-center gap-1 bg-white/10 backdrop-blur-sm px-2.5 py-1 rounded-full">
                                    <Star className="w-3 h-3 fill-earth-300 text-earth-300" />
                                    <span className="text-xs font-semibold text-white">
                                        {farm.rating}
                                    </span>
                                </div>
                                <span className="text-[10px] text-green-300/60 uppercase tracking-wider font-semibold">
                                    Est. {farm.established}
                                </span>
                            </div>
                            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                                {farm.name}
                            </h1>
                            <div className="flex items-center gap-1.5 mt-3 text-sm text-green-200/60">
                                <MapPin className="w-4 h-4" />
                                {farm.location}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick info strip */}
            <section className="bg-white/80 border-b border-green-100/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[
                            { icon: Tractor, label: "Since", value: farm.established },
                            { icon: Leaf, label: "Products", value: `${farm.products.length} items` },
                            { icon: CheckCircle, label: "Available Now", value: `${availableProducts.length} items` },
                            { icon: Award, label: "Certifications", value: `${farm.certifications.length}` },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                                    <Icon className="w-4 h-4 text-green-600" />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-green-900">{value}</div>
                                    <div className="text-[10px] text-green-700/40 uppercase tracking-wider">{label}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Story & Info */}
            <section className="py-12 sm:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-2"
                        >
                            <div className="card-premium p-6 sm:p-8">
                                <h2 className="font-display text-xl font-bold text-green-900 mb-4">Our Story</h2>
                                <p className="text-sm sm:text-base text-green-800/60 leading-relaxed">{farm.story}</p>
                                <p className="mt-4 text-sm text-green-800/50 leading-relaxed">{farm.description}</p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="space-y-5"
                        >
                            <div className="card-premium p-5">
                                <h3 className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-3">Specialties</h3>
                                <div className="flex flex-wrap gap-2">
                                    {farm.specialties.map((s) => (
                                        <span key={s} className="text-xs font-semibold text-green-700 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">{s}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="card-premium p-5">
                                <h3 className="text-xs font-semibold text-earth-700 uppercase tracking-wider mb-3">Certifications</h3>
                                <div className="space-y-2.5">
                                    {farm.certifications.map((c) => (
                                        <div key={c} className="flex items-center gap-2.5 text-sm text-green-800/70">
                                            <Award className="w-4 h-4 text-earth-500 shrink-0" />
                                            {c}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Delivery Time Selection */}
            <section className="py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Timer className="w-5 h-5 text-green-600" />
                            <h2 className="font-display text-lg font-bold text-green-900">
                                Choose Delivery Time
                            </h2>
                        </div>
                        <p className="text-sm text-green-700/50 mb-5">
                            Select when you&apos;d like your harvest delivered tomorrow
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {deliverySlots.map((slot) => (
                                <button
                                    key={slot.id}
                                    onClick={() => setSelectedSlot(slot.id)}
                                    className={`relative p-4 rounded-xl border-2 transition-all duration-300 text-left ${selectedSlot === slot.id
                                            ? "border-green-600 bg-green-50 shadow-md shadow-green-100"
                                            : "border-green-100 bg-white hover:border-green-200 hover:bg-green-50/50"
                                        }`}
                                >
                                    {selectedSlot === slot.id && (
                                        <div className="absolute top-2 right-2">
                                            <CheckCircle className="w-4 h-4 text-green-600" />
                                        </div>
                                    )}
                                    <span className="text-2xl block mb-2">{slot.icon}</span>
                                    <div className="text-sm font-semibold text-green-900">{slot.label}</div>
                                    <div className="text-xs text-green-700/50 mt-0.5">{slot.time}</div>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Product Portfolio — Orderable */}
            <section className="py-12 sm:py-16 bg-white/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8"
                    >
                        <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
                            Order From This Farm
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-green-900 mt-2">
                            Farm Portfolio
                        </h2>
                        <p className="mt-2 text-sm text-green-700/50">
                            Select items, choose quantity, and add to your cart. Delivery: {selectedSlotInfo?.time} tomorrow.
                        </p>
                    </motion.div>

                    {/* Available products */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                        {availableProducts.map((product, i) => {
                            const qty = getQty(product.name);
                            const isAdded = addedProducts[product.name];

                            return (
                                <motion.div
                                    key={product.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.06, duration: 0.4 }}
                                    className="card-premium p-5 relative"
                                >
                                    {/* Added confirmation overlay */}
                                    <AnimatePresence>
                                        {isAdded && (
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.9 }}
                                                className="absolute inset-0 z-10 bg-green-600/95 rounded-[1rem] flex flex-col items-center justify-center"
                                            >
                                                <CheckCircle className="w-8 h-8 text-white mb-2" />
                                                <span className="text-white font-semibold text-sm">Added to Cart!</span>
                                                <span className="text-green-100/70 text-xs mt-1">{qty} × {product.name}</span>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>

                                    <div className="flex items-start gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-50 to-cream-100 flex items-center justify-center shrink-0">
                                            <span className="text-3xl">{product.emoji}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-display font-bold text-green-900 text-sm sm:text-base">
                                                {product.name}
                                            </h3>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className="text-base font-bold text-green-800">
                                                    ₹{product.price}
                                                </span>
                                                <span className="text-xs text-green-700/40">
                                                    / {product.unit}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1.5 mt-1 text-xs text-green-700/50">
                                                <Calendar className="w-3 h-3" />
                                                {product.season}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Quantity selector + Add to cart */}
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-green-100/50">
                                        {/* Quantity */}
                                        <div className="flex items-center gap-1.5">
                                            <button
                                                onClick={() => setQty(product.name, qty - 1)}
                                                className="w-8 h-8 rounded-full bg-green-50 hover:bg-green-100 flex items-center justify-center transition-colors"
                                            >
                                                <Minus className="w-3.5 h-3.5 text-green-700" />
                                            </button>
                                            <span className="w-8 text-center text-sm font-bold text-green-900">
                                                {qty}
                                            </span>
                                            <button
                                                onClick={() => setQty(product.name, qty + 1)}
                                                className="w-8 h-8 rounded-full bg-green-50 hover:bg-green-100 flex items-center justify-center transition-colors"
                                            >
                                                <Plus className="w-3.5 h-3.5 text-green-700" />
                                            </button>
                                        </div>
                                        {/* Subtotal + Add */}
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs text-green-700/40">
                                                ₹{product.price * qty}
                                            </span>
                                            <button
                                                onClick={() => handleAddToCart(product)}
                                                className="flex items-center gap-1.5 bg-green-700 hover:bg-green-800 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-green-700/20 active:scale-95"
                                            >
                                                <ShoppingCart className="w-3.5 h-3.5" />
                                                Add
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Unavailable products */}
                    {unavailableProducts.length > 0 && (
                        <>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="h-px flex-1 bg-green-100" />
                                <span className="text-xs font-semibold text-green-700/40 uppercase tracking-wider">
                                    Coming Soon
                                </span>
                                <div className="h-px flex-1 bg-green-100" />
                            </div>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {unavailableProducts.map((product, i) => (
                                    <motion.div
                                        key={product.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08, duration: 0.4 }}
                                        className="card-premium p-5 opacity-50"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-50 to-cream-100 flex items-center justify-center shrink-0">
                                                <span className="text-3xl">{product.emoji}</span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-display font-bold text-green-900 text-sm sm:text-base">
                                                    {product.name}
                                                </h3>
                                                <div className="flex items-center gap-3 mt-1">
                                                    <span className="text-base font-bold text-green-800">
                                                        ₹{product.price}
                                                    </span>
                                                    <span className="text-xs text-green-700/40">/ {product.unit}</span>
                                                </div>
                                                <div className="flex items-center gap-1.5 mt-1 text-xs text-green-700/50">
                                                    <Calendar className="w-3 h-3" />
                                                    {product.season}
                                                </div>
                                                <div className="mt-2">
                                                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-green-800/40 bg-green-50/50 px-2 py-1 rounded-full">
                                                        <Clock className="w-3 h-3" />
                                                        Not in season
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* Sticky Cart Bar */}
            <AnimatePresence>
                {totalItems > 0 && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-0 left-0 right-0 z-40 glass border-t border-green-200/50"
                    >
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                            <div className="flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                        <ShoppingCart className="w-5 h-5 text-green-700" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-green-900">
                                            {totalItems} item{totalItems !== 1 ? "s" : ""} in cart
                                        </div>
                                        <div className="text-xs text-green-700/50">
                                            Delivery: {selectedSlotInfo?.time} tomorrow
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Link
                                        href="/cart"
                                        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors"
                                    >
                                        View Cart
                                    </Link>
                                    <button
                                        onClick={handleProceedToCheckout}
                                        className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 hover:shadow-xl hover:shadow-green-700/25 active:scale-95"
                                    >
                                        Proceed to Checkout
                                        <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
