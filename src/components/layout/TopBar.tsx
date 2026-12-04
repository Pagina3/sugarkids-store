"use client";

import React from "react";
import { Heart, Sparkles, Star, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const ICONS = [Truck, Heart, Star, Sparkles];

export function TopBar() {
  const { settings } = useStore();
  const messages = settings.topBarMessages.filter(Boolean);

  if (messages.length === 0) return null;

  return (
    <div className="bg-sugar-pink-light border-b border-sugar-pink/40 text-sugar-ink">
      <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap items-center justify-center sm:justify-around gap-x-6 gap-y-1 text-xs sm:text-sm font-semibold">
        {messages.map((msg, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div
              key={`${msg}-${idx}`}
              className={`flex items-center gap-1.5 ${
                idx > 0 ? "hidden sm:flex" : "flex"
              }`}
            >
              <Icon className="w-3.5 h-3.5 text-sugar-fuchsia shrink-0" />
              <span>{msg}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
