"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, WhatsappLogo, Check } from "@phosphor-icons/react";
import Image from "next/image";

const features = [
  "Cartulina 260g de alta calidad",
  "Bases MDF 3mm resistentes",
  "Toppers PLA+ personalizables",
  "Diseños a tu medida",
];

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/seed/hero-printx/1920/1080"
          alt="Empaques PrintX"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-6"
            >
              <p className="text-[#d4a843] font-medium tracking-wide uppercase text-sm">
                Temporada 2025 - Riobamba, Ecuador
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                <span className="block">Empaques</span>
                <span className="block text-gold-gradient">premium</span>
                <span className="block">para tu repostería</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-[50ch] leading-relaxed">
                Cajas de cartulina, bases MDF, toppers 3D y cajas para guaguas. 
                Material de alta calidad y diseños personalizados.
              </p>
            </motion.div>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-[#d4a843] flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="https://wa.me/593985482535?text=Hola, me interesa cotizar productos de PrintX"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#d4a843] text-background font-semibold rounded-full hover:bg-[#e4c470] transition-all duration-200 hover:scale-105"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                Cotizar por WhatsApp
              </a>
              <Link
                href="/catalogo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-card border border-border text-foreground font-semibold rounded-full hover:bg-muted transition-all duration-200"
              >
                Ver Catálogo 2025
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              className="flex gap-8 pt-4"
            >
              <div>
                <p className="text-3xl font-bold text-[#d4a843] font-mono">60+</p>
                <p className="text-sm text-muted-foreground">Productos</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#d4a843] font-mono">4</p>
                <p className="text-sm text-muted-foreground">Categorías</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-[#d4a843] font-mono">100%</p>
                <p className="text-sm text-muted-foreground">Personalizable</p>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Featured Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://picsum.photos/seed/printx-featured/800/1000"
                alt="Productos PrintX - Cajas y Bases"
                fill
                className="object-cover"
                priority
              />
              {/* Gold accent border */}
              <div className="absolute inset-0 border-2 border-[#d4a843]/30 rounded-2xl" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border p-4 rounded-xl shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#d4a843]/10 rounded-full flex items-center justify-center">
                  <WhatsappLogo weight="fill" className="w-6 h-6 text-[#d4a843]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Atención personalizada</p>
                  <p className="text-xs text-muted-foreground">WhatsApp directo</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 bg-[#d4a843] rounded-full" />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
