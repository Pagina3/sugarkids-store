"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { formatClp, getEffectiveUnitPrice } from "@/lib/format";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, products } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const active = products.filter((p) => p.isActive);
    if (!q) return active.slice(0, 4);
    return active.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query, products]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-sugar-ink/40 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.96, y: -12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: -12, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-white rounded-3xl shadow-sugar-lg border border-sugar-pink/40 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-sugar-pink/25">
              <Search className="w-5 h-5 text-sugar-fuchsia shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar teepees, BabySwing, columpios, Babynest..."
                className="w-full text-sm sm:text-base text-sugar-ink placeholder:text-sugar-muted/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 rounded-full hover:bg-sugar-pink-light text-sugar-muted"
                aria-label="Cerrar buscador"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 max-h-96 overflow-y-auto space-y-2">
              {results.length === 0 ? (
                <p className="text-center text-sm text-sugar-muted py-8">
                  No encontramos productos con &ldquo;{query}&rdquo;.
                </p>
              ) : (
                results.map((prod) => {
                  const eff = getEffectiveUnitPrice(
                    prod.priceClp,
                    prod.salePriceClp,
                    prod.hidePrice
                  );
                  return (
                    <Link
                      key={prod.id}
                      href={`/productos/${prod.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-3.5 p-2.5 rounded-2xl hover:bg-sugar-cream transition-colors"
                    >
                      <img
                        src={prod.images[0] || "/images/categories/teepees.jpg"}
                        alt={prod.name}
                        className="w-14 h-14 rounded-xl object-cover shrink-0 border border-sugar-pink/30"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-sugar-turquoise-dark">
                          {prod.categoryName}
                        </p>
                        <p className="font-bold text-sm text-sugar-ink truncate">
                          {prod.name}
                        </p>
                      </div>
                      <span className="text-sm font-bold text-sugar-fuchsia shrink-0">
                        {formatClp(eff)}
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
