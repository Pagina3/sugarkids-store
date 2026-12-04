"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Home, LayoutGrid, MessageCircle, ShoppingCart } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, favorites, setIsCartOpen } = useStore();

  // No mostrar sobre el panel de administración
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-gradient-to-r from-sugar-fuchsia via-[#EB5E9F] to-sugar-fuchsia text-white shadow-[0_-6px_24px_rgba(233,75,145,0.28)] border-t border-white/20"
    >
      <div className="grid grid-cols-5 h-16 items-center text-[11px] font-bold">
        <Link
          href="/"
          className={`flex flex-col items-center justify-center gap-0.5 h-full transition-opacity ${
            pathname === "/" ? "opacity-100" : "opacity-85"
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Inicio</span>
        </Link>

        <Link
          href="/productos"
          className={`flex flex-col items-center justify-center gap-0.5 h-full transition-opacity ${
            pathname.startsWith("/productos") || pathname.startsWith("/categoria")
              ? "opacity-100"
              : "opacity-85"
          }`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span>Productos</span>
        </Link>

        <Link
          href="/favoritos"
          className={`relative flex flex-col items-center justify-center gap-0.5 h-full transition-opacity ${
            pathname === "/favoritos" ? "opacity-100" : "opacity-85"
          }`}
        >
          <div className="relative">
            <Heart className="w-5 h-5" />
            {favorites.length > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-sugar-turquoise text-white text-[9px] flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </div>
          <span>Favoritos</span>
        </Link>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex flex-col items-center justify-center gap-0.5 h-full opacity-95"
        >
          <div className="relative">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-white text-sugar-fuchsia text-[9px] font-extrabold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
          <span>Carrito</span>
        </button>

        <Link
          href="/contacto"
          className={`flex flex-col items-center justify-center gap-0.5 h-full transition-opacity ${
            pathname === "/contacto" ? "opacity-100" : "opacity-85"
          }`}
        >
          <MessageCircle className="w-5 h-5" />
          <span>Contacto</span>
        </Link>
      </div>
    </nav>
  );
}
