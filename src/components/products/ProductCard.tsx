"use client";

import React from "react";
import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { formatClp, getEffectiveUnitPrice } from "@/lib/format";
import { Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
}

const AVAILABILITY_BADGE: Record<
  Product["availability"],
  { label: string; className: string }
> = {
  disponible: {
    label: "Disponible",
    className: "bg-sugar-turquoise-light text-sugar-turquoise-dark",
  },
  a_pedido: {
    label: "A pedido",
    className: "bg-sugar-lilac-light text-sugar-ink",
  },
  agotado: {
    label: "Agotado",
    className: "bg-gray-100 text-gray-500",
  },
};

export function ProductCard({ product }: ProductCardProps) {
  const { isFavorite, toggleFavorite } = useStore();
  const fav = isFavorite(product.id);
  const effectivePrice = getEffectiveUnitPrice(
    product.priceClp,
    product.salePriceClp,
    product.hidePrice
  );
  const hasOffer =
    !product.hidePrice &&
    product.salePriceClp !== null &&
    product.priceClp !== null &&
    product.salePriceClp < product.priceClp;

  const badge = AVAILABILITY_BADGE[product.availability];

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sugar-card hover:shadow-sugar border border-sugar-pink/25 flex flex-col"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-sugar-cream">
        <Link href={`/productos/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0] || "/images/categories/teepees.jpg"}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges superiores */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-1 rounded-full bg-sugar-turquoise text-white text-[11px] font-bold shadow-sm">
              Nuevo
            </span>
          )}
          {hasOffer && (
            <span className="px-2.5 py-1 rounded-full bg-sugar-fuchsia text-white text-[11px] font-bold shadow-sm">
              Oferta
            </span>
          )}
          {product.isDemoData && (
            <span className="px-2.5 py-1 rounded-full bg-white/90 text-sugar-muted text-[10px] font-bold border border-sugar-pink/40">
              Demo editable
            </span>
          )}
        </div>

        {/* Favorito */}
        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label={fav ? "Quitar de favoritos" : "Agregar a favoritos"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-all ${
            fav
              ? "bg-sugar-fuchsia text-white scale-105"
              : "bg-white/90 text-sugar-muted hover:text-sugar-fuchsia"
          }`}
        >
          <Heart className={`w-4 h-4 ${fav ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wide text-sugar-turquoise-dark">
              {product.categoryName}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${badge.className}`}
            >
              {badge.label}
            </span>
          </div>

          <Link href={`/productos/${product.slug}`}>
            <h3 className="font-display font-bold text-base sm:text-lg text-sugar-ink group-hover:text-sugar-fuchsia transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-sugar-muted mt-1 line-clamp-2">
            {product.shortDescription}
          </p>
        </div>

        <div className="pt-2 border-t border-sugar-pink/15 flex items-center justify-between gap-2">
          <div>
            {product.hidePrice || effectivePrice === null ? (
              <span className="text-sm font-bold text-sugar-fuchsia">
                Consultar precio
              </span>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="font-display font-bold text-lg text-sugar-fuchsia">
                  {formatClp(effectivePrice)}
                </span>
                {hasOffer && (
                  <span className="text-xs text-sugar-muted line-through">
                    {formatClp(product.priceClp)}
                  </span>
                )}
              </div>
            )}
          </div>

          <Link
            href={`/productos/${product.slug}`}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-sugar-pink-light hover:bg-sugar-fuchsia text-sugar-fuchsia hover:text-white text-xs font-bold transition-colors"
          >
            {product.isCustomizable && <Sparkles className="w-3.5 h-3.5" />}
            Personalizar
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
