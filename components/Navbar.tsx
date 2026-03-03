"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Leaf,
    ShoppingCart,
    Menu,
    X,
    Sprout,
} from "lucide-react";
import { useCart } from "@/lib/cart";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/harvest", label: "Fresh Harvest" },
    { href: "/seasonal", label: "GI-Tagged" },
    { href: "/farms", label: "Farms" },
    { href: "/cart", label: "Cart" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { totalItems } = useCart();

    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-18">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative">
                            <Sprout className="w-8 h-8 text-green-700 group-hover:text-green-600 transition-colors" />
                            <Leaf className="w-3.5 h-3.5 text-green-500 absolute -top-0.5 -right-1 animate-pulse-soft" />
                        </div>
                        <div>
                            <span className="font-display text-xl font-bold text-gradient">
                                TrueField
                            </span>
                            <span className="hidden sm:inline text-xs text-green-700/60 ml-0.5 font-medium">
                                harvest
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="relative px-4 py-2 text-sm font-medium text-green-900/70 hover:text-green-800 transition-colors rounded-lg hover:bg-green-50/60"
                            >
                                {link.label}
                                {link.label === "Cart" && totalItems > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 bg-terra-500 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                                        {totalItems}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <Link
                            href="/cart"
                            className="relative p-2 rounded-full hover:bg-green-50 transition-colors"
                        >
                            <ShoppingCart className="w-5 h-5 text-green-800" />
                            {totalItems > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 bg-terra-500 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <Link
                            href="/harvest"
                            className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-green-700/20"
                        >
                            Book Tomorrow&apos;s Harvest
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center gap-2 md:hidden">
                        <Link href="/cart" className="relative p-2">
                            <ShoppingCart className="w-5 h-5 text-green-800" />
                            {totalItems > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 bg-terra-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="p-2 rounded-lg hover:bg-green-50 transition-colors"
                        >
                            {mobileOpen ? (
                                <X className="w-5 h-5 text-green-800" />
                            ) : (
                                <Menu className="w-5 h-5 text-green-800" />
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-green-100/50 overflow-hidden"
                    >
                        <div className="px-4 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block px-4 py-3 text-sm font-medium text-green-900/80 hover:text-green-800 hover:bg-green-50/60 rounded-lg transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link
                                href="/harvest"
                                onClick={() => setMobileOpen(false)}
                                className="block text-center mt-3 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-3 rounded-full transition-all"
                            >
                                Book Tomorrow&apos;s Harvest
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
