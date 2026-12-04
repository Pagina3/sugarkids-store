"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShieldCheck,
  ShoppingCart,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { SugarLogo } from "./SugarLogo";

export function Header() {
  const pathname = usePathname();
  const {
    categories,
    cartCount,
    favorites,
    setIsCartOpen,
    setIsSearchOpen,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  const activeCategories = categories
    .filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-sugar-cream/95 backdrop-blur-md border-b border-sugar-pink/30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          className="lg:hidden p-2 rounded-full text-sugar-ink hover:bg-sugar-pink-light transition-colors"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <Link href="/" className="shrink-0" aria-label="SugarKids Inicio">
          <SugarLogo compact />
        </Link>

        {/* Navegación Desktop */}
        <nav className="hidden lg:flex items-center gap-1.5 text-sm font-bold">
          <Link
            href="/"
            className={`px-4 py-2 rounded-full transition-all ${
              isActiveLink("/")
                ? "bg-sugar-pink text-white shadow-sm"
                : "text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia"
            }`}
          >
            Inicio
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setProductsDropdownOpen(true)}
            onMouseLeave={() => setProductsDropdownOpen(false)}
          >
            <Link
              href="/productos"
              className={`px-4 py-2 rounded-full inline-flex items-center gap-1 transition-all ${
                isActiveLink("/productos") || isActiveLink("/categoria")
                  ? "bg-sugar-pink text-white shadow-sm"
                  : "text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia"
              }`}
            >
              Productos
              <ChevronDown className="w-4 h-4" />
            </Link>

            <AnimatePresence>
              {productsDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-white rounded-3xl shadow-sugar-lg border border-sugar-pink/30 p-2.5">
                    <Link
                      href="/productos"
                      className="block px-3.5 py-2.5 rounded-2xl text-sm font-bold text-sugar-fuchsia hover:bg-sugar-pink-light transition-colors"
                    >
                      Ver todo el catálogo
                    </Link>
                    <div className="my-1 border-t border-sugar-pink/20" />
                    {activeCategories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/categoria/${cat.slug}`}
                        className="block px-3.5 py-2 rounded-2xl hover:bg-sugar-cream transition-colors"
                      >
                        <div className="text-sm font-bold text-sugar-ink">
                          {cat.name}
                        </div>
                        <div className="text-xs text-sugar-muted font-medium">
                          {cat.subtitle}
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/personalizados"
            className={`px-4 py-2 rounded-full transition-all ${
              isActiveLink("/personalizados")
                ? "bg-sugar-pink text-white shadow-sm"
                : "text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia"
            }`}
          >
            Personalizados
          </Link>

          <Link
            href="/sobre-sugarkids"
            className={`px-4 py-2 rounded-full transition-all ${
              isActiveLink("/sobre-sugarkids")
                ? "bg-sugar-pink text-white shadow-sm"
                : "text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia"
            }`}
          >
            Sobre SugarKids
          </Link>

          <Link
            href="/contacto"
            className={`px-4 py-2 rounded-full transition-all ${
              isActiveLink("/contacto")
                ? "bg-sugar-pink text-white shadow-sm"
                : "text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia"
            }`}
          >
            Contacto
          </Link>
        </nav>

        {/* Acciones: Buscador, Favoritos, Admin, Carrito */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2.5 rounded-full text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia transition-colors"
            aria-label="Buscar productos"
            title="Buscar productos"
          >
            <Search className="w-5 h-5" />
          </button>

          <Link
            href="/favoritos"
            className="hidden sm:inline-flex relative p-2.5 rounded-full text-sugar-ink hover:bg-sugar-pink-light hover:text-sugar-fuchsia transition-colors"
            aria-label="Favoritos"
            title="Favoritos"
          >
            <Heart className="w-5 h-5" />
            {favorites.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-sugar-lilac text-white text-[10px] font-bold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </Link>

          <Link
            href="/admin"
            className="hidden sm:inline-flex p-2.5 rounded-full text-sugar-ink hover:bg-sugar-turquoise-light hover:text-sugar-turquoise-dark transition-colors"
            aria-label="Panel de administración"
            title="Panel de administración"
          >
            <ShieldCheck className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 rounded-full bg-sugar-pink-light text-sugar-fuchsia hover:bg-sugar-pink hover:text-white transition-colors"
            aria-label="Abrir carrito de compras"
            title="Carrito de compras"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] px-1 rounded-full bg-sugar-fuchsia text-white text-[11px] font-bold flex items-center justify-center shadow-sm">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-sugar-pink/30"
          >
            <div className="px-4 py-4 space-y-1.5">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl font-bold text-sugar-ink hover:bg-sugar-pink-light"
              >
                Inicio
              </Link>
              <Link
                href="/productos"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl font-bold text-sugar-ink hover:bg-sugar-pink-light"
              >
                Todos los productos
              </Link>
              <div className="pl-4 space-y-1">
                {activeCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/categoria/${cat.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-1.5 rounded-xl text-sm font-semibold text-sugar-muted hover:text-sugar-fuchsia hover:bg-sugar-cream"
                  >
                    • {cat.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/personalizados"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl font-bold text-sugar-ink hover:bg-sugar-pink-light"
              >
                Personalizados
              </Link>
              <Link
                href="/sobre-sugarkids"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl font-bold text-sugar-ink hover:bg-sugar-pink-light"
              >
                Sobre SugarKids
              </Link>
              <Link
                href="/contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-2xl font-bold text-sugar-ink hover:bg-sugar-pink-light"
              >
                Contacto
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sugar-turquoise-dark hover:bg-sugar-turquoise-light"
              >
                <ShieldCheck className="w-4 h-4" />
                Panel Admin
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
