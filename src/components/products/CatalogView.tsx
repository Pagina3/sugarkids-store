"use client";

import React, { useMemo, useState } from "react";
import { Filter, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { getEffectiveUnitPrice } from "@/lib/format";
import { AvailabilityStatus } from "@/types/store";
import { ProductCard } from "./ProductCard";

interface CatalogViewProps {
  initialCategorySlug?: string;
  onlyCustomizable?: boolean;
  title: string;
  subtitle?: string;
}

export function CatalogView({
  initialCategorySlug = "todas",
  onlyCustomizable = false,
  title,
  subtitle,
}: CatalogViewProps) {
  const { products, categories } = useStore();

  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug);
  const [availability, setAvailability] = useState<"todas" | AvailabilityStatus>(
    "todas"
  );
  const [priceRange, setPriceRange] = useState<
    "todos" | "hasta-50000" | "sobre-50000" | "consultar"
  >("todos");
  const [searchText, setSearchText] = useState("");

  const activeCategories = categories
    .filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!p.isActive) return false;
      if (onlyCustomizable && !p.isCustomizable) return false;
      if (
        selectedCategory !== "todas" &&
        p.categorySlug !== selectedCategory
      ) {
        return false;
      }
      if (availability !== "todas" && p.availability !== availability) {
        return false;
      }

      const eff = getEffectiveUnitPrice(p.priceClp, p.salePriceClp, p.hidePrice);
      if (priceRange === "consultar" && eff !== null) return false;
      if (priceRange === "hasta-50000" && (eff === null || eff > 50000)) {
        return false;
      }
      if (priceRange === "sobre-50000" && (eff === null || eff <= 50000)) {
        return false;
      }

      if (searchText.trim()) {
        const q = searchText.trim().toLowerCase();
        const match =
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });
  }, [
    products,
    onlyCustomizable,
    selectedCategory,
    availability,
    priceRange,
    searchText,
  ]);

  const resetFilters = () => {
    setSelectedCategory(initialCategorySlug);
    setAvailability("todas");
    setPriceRange("todos");
    setSearchText("");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      {/* Cabecera */}
      <div className="bg-sugar-banner rounded-4xl p-6 sm:p-10 border border-sugar-pink/35 shadow-sm text-center space-y-2">
        <h1 className="font-display font-bold text-2xl sm:text-4xl text-sugar-ink">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-sugar-muted max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      {/* Barra de filtros */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-sugar-card border border-sugar-pink/30 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-sugar-ink">
            <SlidersHorizontal className="w-4 h-4 text-sugar-fuchsia" />
            Filtros del catálogo
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sugar-turquoise-dark hover:text-sugar-fuchsia transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Limpiar filtros
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Buscar por nombre..."
            className="px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filtrar por categoría"
            className="px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
          >
            <option value="todas">Todas las categorías</option>
            {activeCategories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={priceRange}
            onChange={(e) =>
              setPriceRange(
                e.target.value as
                  | "todos"
                  | "hasta-50000"
                  | "sobre-50000"
                  | "consultar"
              )
            }
            aria-label="Filtrar por precio"
            className="px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
          >
            <option value="todos">Todos los precios</option>
            <option value="hasta-50000">Hasta $50.000 CLP</option>
            <option value="sobre-50000">Sobre $50.000 CLP</option>
            <option value="consultar">Consultar precio</option>
          </select>

          <select
            value={availability}
            onChange={(e) =>
              setAvailability(e.target.value as "todas" | AvailabilityStatus)
            }
            aria-label="Filtrar por disponibilidad"
            className="px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
          >
            <option value="todas">Cualquier disponibilidad</option>
            <option value="disponible">Disponible entrega rápida</option>
            <option value="a_pedido">Confección a pedido</option>
            <option value="agotado">Agotado</option>
          </select>
        </div>
      </div>

      {/* Resultados */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-sugar-pink/30 space-y-3">
          <Filter className="w-8 h-8 text-sugar-pink mx-auto" />
          <h2 className="font-display font-bold text-xl text-sugar-ink">
            No encontramos productos con esos filtros
          </h2>
          <p className="text-sm text-sugar-muted">
            Prueba cambiando la categoría, rango de precio o disponibilidad.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
          >
            Ver todos los productos
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
