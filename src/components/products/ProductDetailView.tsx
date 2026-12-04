"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  Clock,
  Heart,
  MessageCircle,
  Ruler,
  ShoppingCart,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import {
  buildWhatsAppUrl,
  formatClp,
  getEffectiveUnitPrice,
} from "@/lib/format";
import { AccessoryOption } from "@/types/store";
import { ProductCard } from "./ProductCard";

interface ProductDetailViewProps {
  slug: string;
}

export function ProductDetailView({ slug }: ProductDetailViewProps) {
  const {
    products,
    fabricsAndColors,
    settings,
    addToCart,
    isFavorite,
    toggleFavorite,
  } = useStore();

  const product = products.find((p) => p.slug === slug && p.isActive);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const productColors = useMemo(
    () =>
      fabricsAndColors.filter(
        (f) => f.isActive && f.kind === "color" && product?.colorIds.includes(f.id)
      ),
    [fabricsAndColors, product]
  );

  const productPatterns = useMemo(
    () =>
      fabricsAndColors.filter(
        (f) =>
          f.isActive &&
          f.kind === "estampado" &&
          product?.patternIds.includes(f.id)
      ),
    [fabricsAndColors, product]
  );

  const [selectedColorId, setSelectedColorId] = useState<string>("");
  const [selectedPatternId, setSelectedPatternId] = useState<string>("");
  const [selectedVariant, setSelectedVariant] = useState<string>("");
  const [childName, setChildName] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [selectedAccessories, setSelectedAccessories] = useState<AccessoryOption[]>([]);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-bold text-3xl text-sugar-ink">
          Producto no encontrado
        </h1>
        <p className="text-sugar-muted">
          Es posible que este producto ya no esté disponible o haya cambiado de enlace.
        </p>
        <Link
          href="/productos"
          className="inline-flex px-6 py-3 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
        >
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const effectiveColor =
    productColors.find((c) => c.id === selectedColorId) || productColors[0];
  const effectivePattern =
    productPatterns.find((p) => p.id === selectedPatternId) || productPatterns[0];
  const effectiveVariant =
    selectedVariant || product.customizationConfig.variants?.[0] || "";

  const unitPrice = getEffectiveUnitPrice(
    product.priceClp,
    product.salePriceClp,
    product.hidePrice
  );

  const hasOffer =
    !product.hidePrice &&
    product.salePriceClp !== null &&
    product.priceClp !== null &&
    product.salePriceClp < product.priceClp;

  const accessoriesTotal = selectedAccessories.reduce(
    (sum, a) => sum + (a.priceClp ?? 0),
    0
  );

  const toggleAccessory = (acc: AccessoryOption) => {
    setSelectedAccessories((prev) =>
      prev.some((item) => item.id === acc.id)
        ? prev.filter((item) => item.id !== acc.id)
        : [...prev, acc]
    );
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      imageUrl: product.images[0] || "/images/categories/teepees.jpg",
      unitPriceClp: unitPrice,
      hidePrice: product.hidePrice,
      quantity,
      craftingTime: product.craftingTime,
      customization: {
        colorName: product.customizationConfig.allowColors
          ? effectiveColor?.name
          : undefined,
        colorHex: product.customizationConfig.allowColors
          ? effectiveColor?.hexColor
          : undefined,
        patternName: product.customizationConfig.allowPatterns
          ? effectivePattern?.name
          : undefined,
        variant: effectiveVariant || undefined,
        childName: product.customizationConfig.allowChildName
          ? childName.trim() || undefined
          : undefined,
        additionalNotes: additionalNotes.trim() || undefined,
        accessories: selectedAccessories,
      },
    });
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    `¡Hola SugarKids! Quiero consultar por el producto: *${product.name}*${
      effectiveColor ? ` | Color: ${effectiveColor.name}` : ""
    }${effectivePattern ? ` | Estampado: ${effectivePattern.name}` : ""}${
      childName.trim() ? ` | Nombre: ${childName.trim()}` : ""
    }.`
  );

  const relatedProducts = products
    .filter(
      (p) =>
        p.isActive &&
        p.id !== product.id &&
        (p.categoryId === product.categoryId || p.isFeatured)
    )
    .slice(0, 4);

  const fav = isFavorite(product.id);
  const currentImg =
    product.images[activeImgIdx] ||
    product.images[0] ||
    "/images/categories/teepees.jpg";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-14">
      {/* Breadcrumb */}
      <nav className="text-xs sm:text-sm font-semibold text-sugar-muted flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-sugar-fuchsia">
          Inicio
        </Link>
        <span>/</span>
        <Link
          href={`/categoria/${product.categorySlug}`}
          className="hover:text-sugar-fuchsia"
        >
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="text-sugar-ink">{product.name}</span>
      </nav>

      {/* Principal: Galería + Configurador */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Galería ampliable */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[3/4] sm:aspect-[4/4] rounded-4xl overflow-hidden bg-white border border-sugar-pink/35 shadow-sugar flex items-center justify-center p-2">
            <img
              src={currentImg}
              alt={product.name}
              className="w-full h-full object-contain rounded-3xl cursor-zoom-in"
              onClick={() => setZoomOpen(true)}
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Ampliar fotografía"
              className="absolute bottom-4 right-4 px-3.5 py-2 rounded-full bg-white/90 text-sugar-ink text-xs font-bold inline-flex items-center gap-1.5 shadow-sm hover:bg-white"
            >
              <ZoomIn className="w-4 h-4 text-sugar-fuchsia" />
              Ampliar
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    idx === activeImgIdx
                      ? "border-sugar-fuchsia shadow-sm scale-105"
                      : "border-sugar-pink/30 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} vista ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info y Personalización */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-sugar-turquoise-light text-sugar-turquoise-dark text-xs font-bold">
                {product.categoryName}
              </span>
              {product.isDemoData && (
                <span className="px-3 py-1 rounded-full bg-sugar-lilac-light text-sugar-ink text-xs font-bold">
                  Datos demo · Configurable en /admin
                </span>
              )}
            </div>

            <h1 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-sugar-ink">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              {product.hidePrice || unitPrice === null ? (
                <span className="font-display font-bold text-2xl text-sugar-fuchsia">
                  Consultar precio
                </span>
              ) : (
                <>
                  <span className="font-display font-bold text-3xl text-sugar-fuchsia">
                    {formatClp(unitPrice + accessoriesTotal)}
                  </span>
                  {hasOffer && (
                    <span className="text-base text-sugar-muted line-through">
                      {formatClp(product.priceClp)}
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="text-sm sm:text-base text-sugar-muted leading-relaxed pt-1">
              {product.description}
            </p>
          </div>

          {/* Tiempos y dimensiones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-3.5 border border-sugar-pink/30 flex items-center gap-3">
              <Clock className="w-5 h-5 text-sugar-fuchsia shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-sugar-muted uppercase">
                  Tiempo de confección
                </p>
                <p className="text-xs sm:text-sm font-bold text-sugar-ink">
                  {product.craftingTime || "A coordinar"}
                </p>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-3.5 border border-sugar-pink/30 flex items-center gap-3">
              <Ruler className="w-5 h-5 text-sugar-turquoise-dark shrink-0" />
              <div>
                <p className="text-[11px] font-bold text-sugar-muted uppercase">
                  Dimensiones
                </p>
                <p className="text-xs sm:text-sm font-bold text-sugar-ink">
                  {product.dimensions || "Consultar medidas"}
                </p>
              </div>
            </div>
          </div>

          {/* Panel de Personalización */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 border border-sugar-pink/35 shadow-sugar-card space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sugar-fuchsia" />
              <h2 className="font-display font-bold text-lg text-sugar-ink">
                Personaliza tu producto
              </h2>
            </div>

            {/* Colores */}
            {product.customizationConfig.allowColors && productColors.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-sugar-ink">
                  Color principal:{" "}
                  <span className="text-sugar-fuchsia">{effectiveColor?.name}</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {productColors.map((col) => {
                    const selected = effectiveColor?.id === col.id;
                    return (
                      <button
                        key={col.id}
                        type="button"
                        onClick={() => setSelectedColorId(col.id)}
                        title={col.name}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-bold transition-all ${
                          selected
                            ? "border-sugar-fuchsia bg-sugar-pink-light text-sugar-fuchsia shadow-sm"
                            : "border-sugar-pink/30 bg-sugar-cream text-sugar-ink hover:border-sugar-pink"
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: col.hexColor || "#F4B6D2" }}
                        />
                        {col.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Estampados de tela */}
            {product.customizationConfig.allowPatterns &&
              productPatterns.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-sugar-ink">
                    Estampado / Tela:{" "}
                    <span className="text-sugar-turquoise-dark">
                      {effectivePattern?.name}
                    </span>
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {productPatterns.map((pat) => {
                      const selected = effectivePattern?.id === pat.id;
                      return (
                        <button
                          key={pat.id}
                          type="button"
                          onClick={() => setSelectedPatternId(pat.id)}
                          className={`p-2 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                            selected
                              ? "border-sugar-turquoise bg-sugar-turquoise-light/60 shadow-sm"
                              : "border-sugar-pink/30 bg-sugar-cream/50 hover:border-sugar-turquoise/60"
                          }`}
                        >
                          {pat.imageUrl ? (
                            <img
                              src={pat.imageUrl}
                              alt={pat.name}
                              className="w-9 h-9 rounded-xl object-cover shrink-0 border border-white"
                            />
                          ) : (
                            <span
                              className="w-9 h-9 rounded-xl shrink-0 border border-sugar-pink/40"
                              style={{
                                background: pat.patternCss || "#FCE8F2",
                              }}
                            />
                          )}
                          <span className="text-xs font-bold text-sugar-ink leading-tight">
                            {pat.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            {/* Variantes */}
            {product.customizationConfig.variants &&
              product.customizationConfig.variants.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-sugar-ink">Variante:</p>
                  <div className="flex flex-wrap gap-2">
                    {product.customizationConfig.variants.map((v) => {
                      const selected = effectiveVariant === v;
                      return (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setSelectedVariant(v)}
                          className={`px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                            selected
                              ? "border-sugar-fuchsia bg-sugar-pink-light text-sugar-fuchsia"
                              : "border-sugar-pink/30 bg-sugar-cream/50 text-sugar-ink"
                          }`}
                        >
                          {v}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            {/* Nombre del niño/bebé */}
            {product.customizationConfig.allowChildName && (
              <div>
                <label className="block text-xs font-bold text-sugar-ink mb-1.5">
                  {product.customizationConfig.childNameLabel ||
                    "Nombre del niño o bebé (opcional)"}
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="Ej: Bruno, Sofía, Mateo..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                />
              </div>
            )}

            {/* Accesorios complementarios */}
            {product.customizationConfig.accessories &&
              product.customizationConfig.accessories.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-sugar-ink">
                    Accesorios complementarios:
                  </p>
                  <div className="space-y-2">
                    {product.customizationConfig.accessories.map((acc) => {
                      const checked = selectedAccessories.some(
                        (item) => item.id === acc.id
                      );
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => toggleAccessory(acc)}
                          className={`w-full px-3.5 py-2.5 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all ${
                            checked
                              ? "border-sugar-fuchsia bg-sugar-pink-light/70 text-sugar-ink"
                              : "border-sugar-pink/30 bg-sugar-cream/40 text-sugar-muted hover:text-sugar-ink"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={`w-4 h-4 rounded flex items-center justify-center border ${
                                checked
                                  ? "bg-sugar-fuchsia border-sugar-fuchsia text-white"
                                  : "border-sugar-pink"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            {acc.name}
                          </span>
                          <span className="text-sugar-fuchsia">
                            {acc.priceClp !== null
                              ? `+${formatClp(acc.priceClp)}`
                              : "A consultar"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            {/* Indicaciones adicionales */}
            {product.customizationConfig.allowAdditionalNotes && (
              <div>
                <label className="block text-xs font-bold text-sugar-ink mb-1.5">
                  Instrucciones adicionales (opcional)
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Cuéntanos detalles de combinación, fecha especial o dudas..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                />
              </div>
            )}

            {/* Cantidad + Botones de acción */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-sugar-pink/40 bg-sugar-cream px-2 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-8 rounded-full font-bold text-sugar-ink hover:bg-sugar-pink-light"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-sm">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-8 rounded-full font-bold text-sugar-ink hover:bg-sugar-pink-light"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.availability === "agotado"}
                  onClick={handleAddToCart}
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-sugar-fuchsia hover:bg-sugar-fuchsia-dark disabled:opacity-50 text-white font-display font-bold text-base shadow-sugar transition-all"
                >
                  <ShoppingCart className="w-5 h-5" />
                  {product.availability === "agotado"
                    ? "Temporalmente agotado"
                    : "Agregar al carrito"}
                </button>

                <button
                  type="button"
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Guardar en favoritos"
                  className={`p-3.5 rounded-full border transition-colors ${
                    fav
                      ? "bg-sugar-pink-light border-sugar-fuchsia text-sugar-fuchsia"
                      : "bg-white border-sugar-pink/40 text-sugar-muted hover:text-sugar-fuchsia"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${fav ? "fill-current" : ""}`} />
                </button>
              </div>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar por WhatsApp
              </a>
            </div>
          </div>

          {/* Características, Materiales, Cuidados y Advertencias */}
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-5 border border-sugar-pink/30 space-y-3">
              <h3 className="font-display font-bold text-base text-sugar-ink">
                Características y Materiales
              </h3>
              <ul className="list-disc pl-5 text-sm text-sugar-muted space-y-1">
                {product.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
              <p className="text-xs text-sugar-ink pt-1">
                <span className="font-bold">Materiales:</span>{" "}
                {product.materials.join(" · ")}
              </p>
              <p className="text-xs text-sugar-muted">
                <span className="font-bold text-sugar-ink">Cuidados:</span>{" "}
                {product.careInstructions}
              </p>
            </div>

            {product.safetyWarning && (
              <div className="rounded-3xl p-4 sm:p-5 bg-amber-50 border border-amber-200 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                  <p className="font-bold mb-0.5">
                    Recomendación importante de seguridad
                  </p>
                  <p>{product.safetyWarning}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Productos Relacionados */}
      {relatedProducts.length > 0 && (
        <section className="pt-6 border-t border-sugar-pink/25 space-y-6">
          <h2 className="font-display font-bold text-2xl text-sugar-ink">
            También te puede gustar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Zoom */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              className="absolute top-5 right-5 p-2.5 rounded-full bg-white text-sugar-ink"
              aria-label="Cerrar vista ampliada"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={currentImg}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] rounded-3xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
