"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MapPin,
  ShieldCheck,
  Sprout,
  Truck,
  Leaf,
  Star,
  Sparkles,
  Award,
  Tractor,
  Navigation,
} from "lucide-react";
import { products, farms } from "@/lib/data";
import ProduceCard from "@/components/ProduceCard";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.12 } },
};

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* =================== HERO =================== */}
      <section className="relative min-h-[90vh] sm:min-h-[85vh] flex items-center">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-green-200/30 rounded-full blur-3xl animate-float" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 bg-earth-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-green-100/40 rounded-full blur-2xl animate-float" style={{ animationDelay: "4s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="max-w-3xl"
          >
            {/* Pill badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 bg-green-100/80 text-green-800 text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-green-200/50">
                <Sparkles className="w-3.5 h-3.5 text-green-600" />
                Pre-book tomorrow&apos;s harvest today
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] tracking-tight"
            >
              <span className="text-green-900">From the </span>
              <span className="text-gradient">farm</span>
              <span className="text-green-900">,{" "}</span>
              <br className="hidden sm:block" />
              <span className="text-green-900">to your </span>
              <span className="text-gradient-warm">home</span>
              <span className="text-green-900">.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-base sm:text-lg lg:text-xl text-green-800/60 max-w-xl leading-relaxed"
            >
              We don&apos;t store. We don&apos;t warehouse. Every order is
              harvested fresh from real Indian farms — the morning after you
              book.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Link
                href="/harvest"
                className="group inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-semibold px-7 py-4 rounded-full text-sm sm:text-base transition-all duration-300 hover:shadow-xl hover:shadow-green-700/25"
              >
                <Sprout className="w-4.5 h-4.5" />
                Browse Fresh Harvest
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/seasonal"
                className="group inline-flex items-center justify-center gap-2 bg-white/80 hover:bg-white border border-green-200 text-green-800 font-semibold px-7 py-4 rounded-full text-sm sm:text-base transition-all duration-300 hover:shadow-lg backdrop-blur-sm"
              >
                <Award className="w-4.5 h-4.5 text-earth-600" />
                GI-Tagged Specials
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8"
            >
              {[
                { icon: Clock, text: "Harvested at dawn" },
                { icon: MapPin, text: "Know your farm" },
                { icon: ShieldCheck, text: "100% traceable" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 text-xs sm:text-sm text-green-800/50"
                >
                  <Icon className="w-4 h-4 text-green-600/70" />
                  {text}
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =================== HOW IT WORKS =================== */}
      <section className="py-20 sm:py-28 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
              How it works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-green-900 mt-3">
              Fresh in 3 simple steps
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 lg:gap-10">
            {[
              {
                step: "01",
                emoji: "🛒",
                title: "Pre-Book Tonight",
                desc: "Browse tomorrow's available harvest and reserve what you want. No middlemen. Direct from the farm.",
              },
              {
                step: "02",
                emoji: "🌾",
                title: "Harvested at Dawn",
                desc: "Your order is hand-picked fresh the next morning — never from cold storage or warehouse inventory.",
              },
              {
                step: "03",
                emoji: "🏡",
                title: "Delivered by Noon",
                desc: "Farm-fresh produce reaches your doorstep within hours of harvest. Taste the difference.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="relative card-premium p-8 text-center"
              >
                <span className="absolute top-4 left-4 text-[10px] font-bold text-green-300 uppercase tracking-widest">
                  Step {item.step}
                </span>
                <div className="text-5xl mb-5">{item.emoji}</div>
                <h3 className="font-display font-bold text-green-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-green-800/50 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =================== ACTION CARDS =================== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Fresh Harvest Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/harvest"
                className="group block relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-700 via-green-800 to-green-900 p-8 sm:p-10 lg:p-12 min-h-[280px] transition-all duration-500 hover:shadow-2xl hover:shadow-green-800/30"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-green-600/20 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-400/10 rounded-full translate-y-1/3 -translate-x-1/3 blur-xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Sprout className="w-5 h-5 text-green-300" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-green-300/80">
                      Daily Fresh
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                    Fresh Harvest
                    <br />
                    Near You
                  </h3>
                  <p className="text-sm text-green-100/60 max-w-sm mb-6">
                    Vegetables, greens, herbs — harvested tomorrow morning from
                    farms within 50km of you.
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-green-100 group-hover:gap-3 transition-all">
                    Explore harvest
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* GI-Tagged Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/seasonal"
                className="group block relative overflow-hidden rounded-2xl bg-gradient-to-br from-earth-700 via-earth-800 to-earth-900 p-8 sm:p-10 lg:p-12 min-h-[280px] transition-all duration-500 hover:shadow-2xl hover:shadow-earth-800/30"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-earth-500/20 rounded-full -translate-y-1/3 translate-x-1/3 blur-2xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-earth-300/10 rounded-full translate-y-1/3 -translate-x-1/3 blur-xl" />

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="w-5 h-5 text-earth-300" />
                    <span className="text-xs font-semibold uppercase tracking-widest text-earth-300/80">
                      Heritage Produce
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                    Seasonal
                    <br />
                    GI-Tagged Fruits
                  </h3>
                  <p className="text-sm text-earth-100/60 max-w-sm mb-6">
                    India&apos;s finest origin produce — Alphonso mangoes,
                    Kashmir saffron, Coorg coffee, and more.
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-earth-100 group-hover:gap-3 transition-all">
                    Discover origins
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =================== FEATURED PRODUCTS =================== */}
      <section className="py-20 sm:py-28 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
                Tomorrow&apos;s Picks
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-green-900 mt-3">
                Featured harvest
              </h2>
            </div>
            <Link
              href="/harvest"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((product) => (
              <ProduceCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/harvest"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-700"
            >
              View all harvest
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================== FARMS AROUND YOU =================== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-10"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-green-600">
                Know Your Source
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-green-900 mt-3">
                Farms around you
              </h2>
            </div>
            <Link
              href="/farms"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors"
            >
              View all farms
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {farms.slice(0, 3).map((farm, i) => (
              <motion.div
                key={farm.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
              >
                <Link
                  href={`/farms/${farm.id}`}
                  className="group block card-premium overflow-hidden h-full"
                >
                  <div className="relative bg-gradient-to-br from-green-50 via-cream-50 to-green-100 p-6 text-center">
                    <span className="text-5xl block mb-2">{farm.emoji}</span>
                    <div className="flex items-center justify-center gap-1.5">
                      <Star className="w-3 h-3 fill-earth-400 text-earth-400" />
                      <span className="text-xs font-semibold text-earth-700">
                        {farm.rating}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/80 backdrop-blur-sm text-green-800 text-[10px] font-semibold px-2 py-1 rounded-full border border-green-100/50">
                      <Navigation className="w-2.5 h-2.5" />
                      {farm.distance}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-bold text-green-900 group-hover:text-green-700 transition-colors">
                      {farm.name}
                    </h3>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-green-700/50">
                      <MapPin className="w-3 h-3" />
                      {farm.location}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {farm.specialties.slice(0, 2).map((s) => (
                        <span
                          key={s}
                          className="text-[10px] font-semibold text-green-700 bg-green-50 px-2 py-0.5 rounded-full border border-green-100"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5 mt-3 text-sm font-semibold text-green-700 group-hover:gap-2.5 transition-all">
                      <Tractor className="w-4 h-4" />
                      View portfolio
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/farms"
              className="inline-flex items-center gap-2 text-sm font-semibold text-green-700"
            >
              View all farms
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =================== TRUST BANNER =================== */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-green-800 to-green-900 p-8 sm:p-12 lg:p-16"
          >
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.15),transparent_50%)]" />
            </div>

            <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  We believe freshness
                  <br />
                  isn&apos;t a feature.
                  <br />
                  <span className="text-green-300">It&apos;s a promise.</span>
                </h2>
                <p className="mt-4 text-sm sm:text-base text-green-100/60 max-w-md leading-relaxed">
                  Every product on TrueField is harvested only after you order.
                  No cold storage. No inventory. Just honest food from honest
                  farms.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Truck,
                    label: "Farm-to-door",
                    value: "< 6 hours",
                  },
                  {
                    icon: Leaf,
                    label: "Partner farms",
                    value: "120+",
                  },
                  {
                    icon: Star,
                    label: "Avg. rating",
                    value: "4.8 / 5",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Quality promise",
                    value: "100%",
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="bg-white/10 backdrop-blur rounded-xl p-5 text-center border border-white/5"
                  >
                    <Icon className="w-5 h-5 text-green-300 mx-auto mb-2" />
                    <div className="text-xl sm:text-2xl font-bold text-white">
                      {value}
                    </div>
                    <div className="text-[11px] text-green-200/50 mt-1 uppercase tracking-wider">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
