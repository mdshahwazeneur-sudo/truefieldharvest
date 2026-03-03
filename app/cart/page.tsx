"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CartPage() {
    const { items, updateQuantity, removeItem, totalItems, totalPrice } = useCart();

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-4">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
                    <span className="text-6xl mb-6 block">🧺</span>
                    <h2 className="font-display text-2xl font-bold text-green-900 mb-3">Your basket is empty</h2>
                    <p className="text-sm text-green-800/50 mb-8 max-w-sm mx-auto">Explore tomorrow&apos;s harvest and add some farm-fresh produce.</p>
                    <Link href="/harvest" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-7 py-3.5 rounded-full transition-all hover:shadow-lg">
                        <ShoppingBag className="w-4 h-4" /> Browse Harvest
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-green-900">Your Cart</h1>
                    <p className="text-sm text-green-800/50 mt-1">{totalItems} item{totalItems !== 1 ? "s" : ""} reserved</p>
                </div>
                <Link href="/harvest" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
                    <ArrowLeft className="w-4 h-4" /> Continue shopping
                </Link>
            </div>

            <div className="space-y-4 mb-8">
                {items.map((item, i) => (
                    <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card-premium p-4 sm:p-5">
                        <div className="flex items-center gap-4">
                            <div className="shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-green-50 to-cream-100 flex items-center justify-center">
                                <span className="text-3xl">{item.image}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="font-display font-semibold text-green-900 text-sm sm:text-base">{item.name}</h3>
                                <p className="text-xs text-green-800/40 mt-0.5">{item.farmName} · {item.unit}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 rounded-full bg-green-50 hover:bg-green-100 flex items-center justify-center transition-colors">
                                    <Minus className="w-3.5 h-3.5 text-green-700" />
                                </button>
                                <span className="w-8 text-center text-sm font-semibold text-green-900">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 rounded-full bg-green-50 hover:bg-green-100 flex items-center justify-center transition-colors">
                                    <Plus className="w-3.5 h-3.5 text-green-700" />
                                </button>
                            </div>
                            <div className="text-right shrink-0 ml-2">
                                <p className="font-bold text-green-900">₹{item.price * item.quantity}</p>
                                {item.quantity > 1 && <p className="text-[10px] text-green-800/40">₹{item.price} each</p>}
                            </div>
                            <button onClick={() => removeItem(item.id)} className="shrink-0 p-2 hover:bg-red-50 rounded-lg transition-colors group ml-1">
                                <Trash2 className="w-4 h-4 text-green-400 group-hover:text-red-500 transition-colors" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="card-premium p-6 sm:p-8">
                <h3 className="font-display font-semibold text-green-900 mb-4">Order Summary</h3>
                <div className="space-y-3 text-sm">
                    <div className="flex justify-between text-green-800/60"><span>Subtotal ({totalItems} items)</span><span>₹{totalPrice}</span></div>
                    <div className="flex justify-between text-green-800/60"><span>Delivery</span><span className="text-green-600 font-medium">Free</span></div>
                    <div className="flex justify-between text-green-800/60"><span>Harvest fee</span><span>₹29</span></div>
                    <div className="border-t border-green-100 pt-3 flex justify-between">
                        <span className="font-display font-bold text-green-900 text-lg">Total</span>
                        <span className="font-display font-bold text-green-900 text-lg">₹{totalPrice + 29}</span>
                    </div>
                </div>
                <Link href="/checkout" className="mt-6 w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold py-4 rounded-full transition-all hover:shadow-xl">
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <p className="text-[10px] text-green-800/30 text-center mt-3">Your produce will be harvested tomorrow at dawn.</p>
            </div>
        </div>
    );
}
