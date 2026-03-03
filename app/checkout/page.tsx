"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Truck, Clock, MapPin, ShieldCheck } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: "", phone: "", address: "", pincode: "", notes: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        clearCart();
    };

    if (submitted) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-4">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center max-w-md">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-green-900 mb-3">Harvest Booked!</h2>
                    <p className="text-sm text-green-800/50 mb-6 leading-relaxed">
                        Your order has been confirmed. Our partner farms will harvest your produce fresh tomorrow at dawn. Expect delivery by noon.
                    </p>
                    <div className="grid grid-cols-3 gap-3 mb-8">
                        {[
                            { icon: Clock, label: "Harvest", value: "5:30 AM" },
                            { icon: Truck, label: "Delivery", value: "By Noon" },
                            { icon: ShieldCheck, label: "Quality", value: "Guaranteed" },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="bg-green-50 rounded-xl p-3 text-center">
                                <Icon className="w-4 h-4 text-green-600 mx-auto mb-1" />
                                <p className="text-xs font-bold text-green-900">{value}</p>
                                <p className="text-[10px] text-green-800/40">{label}</p>
                            </div>
                        ))}
                    </div>
                    <Link href="/" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-7 py-3.5 rounded-full transition-all">
                        Back to Home
                    </Link>
                </motion.div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center px-4 text-center">
                <div>
                    <span className="text-5xl block mb-4">🧺</span>
                    <h2 className="font-display text-xl font-bold text-green-900 mb-2">Nothing to checkout</h2>
                    <p className="text-sm text-green-800/50 mb-6">Add some produce to your cart first.</p>
                    <Link href="/harvest" className="text-sm font-semibold text-green-700 hover:text-green-800">Browse Harvest →</Link>
                </div>
            </div>
        );
    }

    const total = totalPrice + 29;

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <Link href="/cart" className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700 mb-6">
                <ArrowLeft className="w-4 h-4" /> Back to cart
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-green-900 mb-8">Checkout</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="card-premium p-6 space-y-5">
                    <h3 className="font-display font-semibold text-green-900">Delivery Details</h3>
                    {[
                        { name: "name", label: "Full Name", type: "text", placeholder: "Your name" },
                        { name: "phone", label: "Phone Number", type: "tel", placeholder: "+91 98765 43210" },
                        { name: "address", label: "Delivery Address", type: "text", placeholder: "House/Flat, Street, Locality" },
                        { name: "pincode", label: "Pincode", type: "text", placeholder: "411001" },
                    ].map((field) => (
                        <div key={field.name}>
                            <label className="block text-xs font-semibold text-green-800/60 uppercase tracking-wider mb-1.5">{field.label}</label>
                            <input
                                name={field.name}
                                type={field.type}
                                placeholder={field.placeholder}
                                value={form[field.name as keyof typeof form]}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-green-100 text-sm text-green-900 placeholder:text-green-400/40 focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-300 transition-all"
                            />
                        </div>
                    ))}
                    <div>
                        <label className="block text-xs font-semibold text-green-800/60 uppercase tracking-wider mb-1.5">Delivery Notes (Optional)</label>
                        <textarea
                            name="notes"
                            rows={3}
                            placeholder="Any special instructions..."
                            value={form.notes}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-cream-50 border border-green-100 text-sm text-green-900 placeholder:text-green-400/40 focus:outline-none focus:ring-2 focus:ring-green-400/30 focus:border-green-300 transition-all resize-none"
                        />
                    </div>
                </div>

                <div className="card-premium p-6">
                    <h3 className="font-display font-semibold text-green-900 mb-4">Order Summary</h3>
                    <div className="space-y-2 text-sm mb-4">
                        {items.map((item) => (
                            <div key={item.id} className="flex justify-between text-green-800/60">
                                <span>{item.image} {item.name} × {item.quantity}</span>
                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-2 text-sm border-t border-green-100 pt-3">
                        <div className="flex justify-between text-green-800/60"><span>Delivery</span><span className="text-green-600 font-medium">Free</span></div>
                        <div className="flex justify-between text-green-800/60"><span>Harvest fee</span><span>₹29</span></div>
                        <div className="border-t border-green-100 pt-3 flex justify-between">
                            <span className="font-display font-bold text-green-900 text-lg">Total</span>
                            <span className="font-display font-bold text-green-900 text-lg">₹{total}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-green-800/40 bg-green-50 rounded-xl p-4">
                    <MapPin className="w-4 h-4 text-green-600 shrink-0" />
                    <span>Your harvest will be delivered tomorrow by noon. Payment is collected on delivery (COD).</span>
                </div>

                <button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-4 rounded-full transition-all hover:shadow-xl text-sm sm:text-base">
                    Confirm & Book Harvest — ₹{total}
                </button>
            </form>
        </div>
    );
}
