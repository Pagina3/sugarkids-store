"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/products/ProductCard";

export default function FavoritosPage() {
  const { products, favorites } = useStore();
  const favProducts = products.filter(
    (p) => p.isActive && favorites.includes(p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-sugar-banner rounded-4xl p-6 sm:p-10 text-center border border-sugar-pink/35 space-y-2">
        <div className="w-12 h-12 mx-auto rounded-full bg-white text-sugar-fuchsia flex items-center justify-center shadow-sm">
          <Heart className="w-6 h-6 fill-current" />
        </div>
        <h1 className="font-display font-bold text-2xl sm:text-4xl text-sugar-ink">
          Tus Favoritos
        </h1>
        <p className="text-sm sm:text-base text-sugar-muted">
          Guarda aquí los productos SugarKids que más te gusten para personalizarlos cuando quieras.
        </p>
      </div>

      {favProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-sugar-pink/30 space-y-4">
          <p className="text-sugar-muted text-sm sm:text-base">
            Aún no has guardado productos en favoritos.
          </p>
          <Link
            href="/productos"
            className="inline-flex px-6 py-3 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
          >
            Explorar productos
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {favProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
