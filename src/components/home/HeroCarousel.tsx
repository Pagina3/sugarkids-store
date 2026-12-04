"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Heart, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";

export function HeroCarousel() {
  const { banners } = useStore();
  const activeBanners = banners
    .filter((b) => b.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeBanners.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [activeBanners.length]);

  if (activeBanners.length === 0) return null;

  const safeIndex = currentIndex % activeBanners.length;
  const banner = activeBanners[safeIndex];

  return (
    <section className="relative overflow-hidden bg-sugar-banner border-b border-sugar-pink/30">
      {/* Destellos y corazones decorativos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Heart className="absolute top-6 left-8 w-5 h-5 text-sugar-pink fill-sugar-pink/40 animate-float" />
        <Sparkles className="absolute bottom-10 left-1/4 w-5 h-5 text-sugar-turquoise animate-sparkle" />
        <Heart className="absolute top-10 right-12 w-6 h-6 text-sugar-lilac fill-sugar-lilac/30 animate-float" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={banner.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="relative rounded-4xl overflow-hidden bg-white/85 backdrop-blur-sm shadow-sugar-lg border-2 border-white grid grid-cols-1 lg:grid-cols-12 items-center"
          >
            {/* Texto de campaña */}
            <div className="lg:col-span-5 p-6 sm:p-10 lg:pr-4 text-center lg:text-left space-y-4 z-10">
              {banner.badgeText && (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sugar-fuchsia text-white text-xs font-bold shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  {banner.badgeText}
                </span>
              )}

              <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-tight text-sugar-ink">
                {banner.title}
              </h1>

              {banner.subtitle && (
                <p className="text-sm sm:text-base text-sugar-muted leading-relaxed">
                  {banner.subtitle}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Link
                  href={banner.ctaHref || "/productos"}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-sugar-turquoise hover:bg-sugar-turquoise-dark text-white font-display font-bold text-base shadow-sugar transition-all hover:scale-[1.02]"
                >
                  {banner.ctaLabel || "Ver productos"}
                  <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/personalizados"
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-sugar-pink-light hover:bg-sugar-pink text-sugar-fuchsia hover:text-white font-bold text-sm transition-colors"
                >
                  Personaliza a tu gusto
                </Link>
              </div>
            </div>

            {/* Fotografía principal del banner */}
            <div className="lg:col-span-7 relative h-60 sm:h-80 lg:h-[390px] overflow-hidden bg-gradient-to-br from-sugar-pink-light/60 via-white to-sugar-turquoise-light/50 flex items-center justify-center p-2 sm:p-3">
              <img
                src={banner.imageUrl}
                alt={banner.title}
                className="w-full h-full object-contain rounded-3xl"
              />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controles del carrusel */}
        {activeBanners.length > 1 && (
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setCurrentIndex(
                  (prev) => (prev - 1 + activeBanners.length) % activeBanners.length
                )
              }
              aria-label="Banner anterior"
              className="p-2 rounded-full bg-white text-sugar-ink hover:bg-sugar-pink-light shadow-sm transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {activeBanners.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir al banner ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === safeIndex
                      ? "w-7 bg-sugar-fuchsia"
                      : "w-2.5 bg-sugar-pink"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setCurrentIndex((prev) => (prev + 1) % activeBanners.length)
              }
              aria-label="Siguiente banner"
              className="p-2 rounded-full bg-white text-sugar-ink hover:bg-sugar-pink-light shadow-sm transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
