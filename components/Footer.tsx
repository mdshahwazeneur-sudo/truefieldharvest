import Link from "next/link";
import { Sprout, Leaf, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-green-900 text-white/80 mt-auto">
            {/* Top wave decoration */}
            <div className="w-full overflow-hidden leading-none">
                <svg
                    viewBox="0 0 1440 80"
                    className="w-full h-12 sm:h-16"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,32L80,37.3C160,43,320,53,480,53.3C640,53,800,43,960,37.3C1120,32,1280,32,1360,32L1440,32L1440,80L1360,80C1280,80,1120,80,960,80C800,80,640,80,480,80C320,80,160,80,80,80L0,80Z"
                        fill="currentColor"
                        className="text-green-900"
                    />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <Sprout className="w-7 h-7 text-green-400" />
                            <Leaf className="w-3 h-3 text-green-300 -ml-3 -mt-3" />
                            <span className="font-display text-xl font-bold text-white">
                                TrueField
                            </span>
                        </Link>
                        <p className="text-sm text-white/60 leading-relaxed max-w-xs">
                            Pre-book tomorrow&apos;s harvest. We connect you to real farms,
                            real freshness, and India&apos;s finest GI-tagged produce.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Explore
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { href: "/harvest", label: "Fresh Harvest" },
                                { href: "/seasonal", label: "GI-Tagged Fruits" },
                                { href: "/cart", label: "My Cart" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-white/60 hover:text-green-300 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* About */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Company
                        </h4>
                        <ul className="space-y-2.5">
                            {["Our Story", "Farm Partners", "Sustainability", "Careers"].map(
                                (item) => (
                                    <li key={item}>
                                        <span className="text-sm text-white/60 hover:text-green-300 transition-colors cursor-pointer">
                                            {item}
                                        </span>
                                    </li>
                                )
                            )}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-display font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                            Get in Touch
                        </h4>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2 text-sm text-white/60">
                                <Mail className="w-4 h-4 text-green-400 shrink-0" />
                                hello@truefield.in
                            </li>
                            <li className="flex items-center gap-2 text-sm text-white/60">
                                <Phone className="w-4 h-4 text-green-400 shrink-0" />
                                +91 98765 43210
                            </li>
                            <li className="flex items-start gap-2 text-sm text-white/60">
                                <MapPin className="w-4 h-4 text-green-400 shrink-0 mt-0.5" />
                                Pune, Maharashtra, India
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/40">
                        © 2026 TrueField Harvest. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {["Privacy Policy", "Terms of Service", "Refund Policy"].map(
                            (item) => (
                                <span
                                    key={item}
                                    className="text-xs text-white/40 hover:text-white/60 transition-colors cursor-pointer"
                                >
                                    {item}
                                </span>
                            )
                        )}
                    </div>
                </div>
            </div>
        </footer>
    );
}
