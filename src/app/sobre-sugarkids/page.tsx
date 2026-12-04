"use client";

import React from "react";
import Link from "next/link";
import { Heart, Instagram, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetPath } from "@/lib/assets";

export default function SobreSugarKidsPage() {
  const { settings } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="bg-sugar-banner rounded-4xl p-8 sm:p-12 border border-sugar-pink/35 text-center space-y-4 shadow-sugar">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-sugar-fuchsia text-xs font-bold shadow-sm">
          <Heart className="w-3.5 h-3.5 fill-current" />
          Emprendimiento Chileno
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-sugar-ink">
          {settings.aboutTitle}
        </h1>
        <p className="text-base sm:text-lg text-sugar-muted max-w-2xl mx-auto leading-relaxed">
          {settings.aboutDescription}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white rounded-4xl p-6 sm:p-10 border border-sugar-pink/30 shadow-sugar-card">
        <div className="md:col-span-5">
          <img
            src={assetPath("/images/banners/navidad-2026.jpg")}
            alt="Productos artesanales SugarKids"
            className="w-full rounded-3xl object-cover shadow-sm border border-sugar-pink/30"
          />
        </div>
        <div className="md:col-span-7 space-y-4">
          <h2 className="font-display font-bold text-2xl text-sugar-ink flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sugar-turquoise" />
            Nuestra historia y propósito
          </h2>
          <p className="text-sm sm:text-base text-sugar-muted leading-relaxed">
            {settings.aboutStory}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/productos"
              className="px-6 py-3 rounded-full bg-sugar-fuchsia text-white font-bold text-sm hover:bg-sugar-fuchsia-dark transition-colors"
            >
              Ver catálogo
            </Link>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sugar-pink-light text-sugar-fuchsia font-bold text-sm hover:bg-sugar-pink hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
              {settings.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
