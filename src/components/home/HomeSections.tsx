"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  CreditCard,
  Heart,
  Instagram,
  Leaf,
  MessageCircle,
  Palette,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/products/ProductCard";
import { buildWhatsAppUrl } from "@/lib/format";

const ACCENT_BG: Record<string, string> = {
  turquoise: "from-sugar-turquoise-light to-white border-sugar-turquoise/35",
  pink: "from-sugar-pink-light to-white border-sugar-pink/45",
  lilac: "from-sugar-lilac-light to-white border-sugar-lilac/40",
  fuchsia: "from-sugar-pink-soft to-white border-sugar-fuchsia/30",
};

export function HomeSections() {
  const { categories, products, reviews, settings } = useStore();
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    settings.faqs[0]?.id ?? null
  );

  const activeCategories = categories
    .filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const activeProducts = products.filter((p) => p.isActive);
  const featuredProducts = activeProducts.filter((p) => p.isFeatured).slice(0, 4);
  const newProducts = activeProducts.filter((p) => p.isNew).slice(0, 4);
  const customizableProducts = activeProducts
    .filter((p) => p.isCustomizable)
    .slice(0, 4);

  // Opiniones reales de clientes: ocultas mientras no existan opiniones publicadas
  const publishedReviews = reviews.filter((r) => r.isPublished);

  const galleryImages = activeProducts
    .flatMap((p) =>
      p.images.map((img) => ({ src: img, alt: p.name, slug: p.slug }))
    )
    .slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-20 pb-16">
      {/* 1. Barra de confianza */}
      <section className="bg-white border-b border-sugar-pink/25 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 text-center">
          {[
            { icon: Truck, label: "Envíos a todo Chile", color: "text-sugar-fuchsia" },
            { icon: ShieldCheck, label: "Compra segura", color: "text-sugar-turquoise-dark" },
            { icon: CreditCard, label: "Productos personalizados", color: "text-sugar-lilac" },
            { icon: Heart, label: "Hecho con amor", color: "text-sugar-fuchsia" },
            { icon: Leaf, label: "Materiales de calidad", color: "text-sugar-turquoise-dark" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-sugar-ink"
              >
                <Icon className={`w-5 h-5 shrink-0 ${item.color}`} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Nuestras Categorías */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink inline-flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-sugar-pink fill-sugar-pink/40" />
            Nuestras Categorías
            <Heart className="w-5 h-5 text-sugar-pink fill-sugar-pink/40" />
          </h2>
          <p className="text-sm sm:text-base text-sugar-muted mt-1.5">
            Explora nuestras creaciones artesanales pensadas para cada etapa
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {activeCategories.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={`/categoria/${cat.slug}`}
                className={`group block rounded-3xl p-3 sm:p-4 bg-gradient-to-b ${
                  ACCENT_BG[cat.accentColor] || ACCENT_BG.pink
                } border shadow-sugar-card hover:shadow-sugar transition-all h-full`}
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-white mb-3.5 border border-white">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="font-display font-bold text-sm sm:text-lg text-sugar-ink leading-snug">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-sugar-muted font-semibold mt-0.5">
                      {cat.subtitle}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white text-sugar-turquoise-dark group-hover:bg-sugar-turquoise group-hover:text-white flex items-center justify-center shadow-sm shrink-0 transition-colors">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Productos Destacados */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-sugar-fuchsia">
                Favoritos SugarKids
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
                Productos Destacados
              </h2>
            </div>
            <Link
              href="/productos"
              className="inline-flex items-center gap-1 text-sm font-bold text-sugar-turquoise-dark hover:text-sugar-fuchsia transition-colors"
            >
              Ver catálogo completo
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* 4. Novedades */}
      {newProducts.length > 0 && (
        <section className="bg-sugar-pink-soft/70 py-14 border-y border-sugar-pink/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sugar-turquoise-dark">
                  Recién salidos del taller
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
                  Novedades
                </h2>
              </div>
              <Link
                href="/productos"
                className="inline-flex items-center gap-1 text-sm font-bold text-sugar-fuchsia hover:underline"
              >
                Explorar novedades
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Productos Personalizados */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-4xl bg-gradient-to-r from-sugar-lilac-light via-white to-sugar-turquoise-light border border-sugar-pink/30 p-6 sm:p-10 shadow-sugar">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-sugar-fuchsia text-xs font-bold shadow-sm">
                <Palette className="w-3.5 h-3.5" />
                Hecho a tu medida
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
                Personaliza cada detalle a tu gusto
              </h2>
              <p className="text-sm sm:text-base text-sugar-muted leading-relaxed">
                Elige colores pastel o vibrantes, selecciona telas estampadas, agrega el nombre de tu bebé o niño y suma accesorios combinados.
              </p>
              <Link
                href="/personalizados"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sugar-fuchsia hover:bg-sugar-fuchsia-dark text-white font-bold text-sm shadow-sm transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                Ver productos personalizables
              </Link>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {customizableProducts.slice(0, 2).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Beneficios & Cómo realizar un pedido */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Beneficios */}
        <div className="bg-white rounded-4xl p-6 sm:p-8 shadow-sugar-card border border-sugar-pink/30 space-y-5">
          <h2 className="font-display font-bold text-2xl text-sugar-ink">
            ¿Por qué elegir SugarKids?
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "Confección artesanal chilena",
                desc: "Cada pieza es confeccionada a mano con dedicación y cuidado en los terminados.",
              },
              {
                title: "Personalización real",
                desc: "Combinas colores, telas, nombre bordado y accesorios según el estilo de tu hogar.",
              },
              {
                title: "Atención cercana por WhatsApp",
                desc: "Resolvemos tus dudas sobre telas, medidas y tiempos antes de confeccionar.",
              },
              {
                title: "Despachos a todo Chile",
                desc: "Llegamos a todas las regiones del país con seguimiento de envío.",
              },
            ].map((b, i) => (
              <div key={b.title} className="flex items-start gap-3.5">
                <span className="w-7 h-7 rounded-full bg-sugar-pink-light text-sugar-fuchsia font-display font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-sugar-ink">
                    {b.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-sugar-muted">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cómo realizar un pedido */}
        <div className="bg-white rounded-4xl p-6 sm:p-8 shadow-sugar-card border border-sugar-turquoise/35 space-y-5">
          <h2 className="font-display font-bold text-2xl text-sugar-ink">
            ¿Cómo realizar tu pedido?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                step: "Paso 1",
                title: "Elige tu producto",
                desc: "Explora teepees, BabySwing, SensorialKids o Babynest.",
                color: "bg-sugar-pink-light text-sugar-fuchsia",
              },
              {
                step: "Paso 2",
                title: "Personalízalo",
                desc: "Selecciona colores, tela, accesorios y escribe el nombre.",
                color: "bg-sugar-turquoise-light text-sugar-turquoise-dark",
              },
              {
                step: "Paso 3",
                title: "Completa tus datos",
                desc: "Ingresa tu región, comuna y datos de despacho en el carrito.",
                color: "bg-sugar-lilac-light text-sugar-ink",
              },
              {
                step: "Paso 4",
                title: "Envía por WhatsApp",
                desc: "Se genera tu resumen ordenado para coordinar pago y entrega.",
                color: "bg-green-50 text-green-700",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-3xl p-4 bg-sugar-cream border border-sugar-pink/20 space-y-1.5"
              >
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${item.color}`}
                >
                  {item.step}
                </span>
                <h3 className="font-display font-bold text-base text-sugar-ink">
                  {item.title}
                </h3>
                <p className="text-xs text-sugar-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Opiniones reales de clientes (OCULTAS mientras no existan opiniones publicadas) */}
      {publishedReviews.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
              Lo que dicen las familias
            </h2>
            <p className="text-sm text-sugar-muted mt-1">
              Experiencias reales de clientes en todo Chile
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {publishedReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-3xl p-6 shadow-sugar-card border border-sugar-pink/25 space-y-3"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-sugar-ink leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
                <div className="pt-2 border-t border-sugar-pink/15 text-xs text-sugar-muted">
                  <span className="font-bold text-sugar-ink">{rev.authorName}</span>
                  {rev.commune ? ` · ${rev.commune}` : ""}
                  {rev.productName ? ` · ${rev.productName}` : ""}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Galería & Instagram */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
              Galería SugarKids
            </h2>
            <p className="text-sm text-sugar-muted">
              Síguenos en Instagram {settings.instagramHandle} para ver confecciones recientes
            </p>
          </div>
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-sugar-fuchsia to-sugar-lilac text-white font-bold text-sm shadow-sm hover:opacity-95 transition-opacity w-fit"
          >
            <Instagram className="w-4 h-4" />
            Seguir a {settings.instagramHandle}
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {galleryImages.map((img, i) => (
            <Link
              key={`${img.slug}-${i}`}
              href={`/productos/${img.slug}`}
              className="group aspect-square rounded-3xl overflow-hidden bg-white border border-sugar-pink/30 shadow-sm"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 9. Preguntas Frecuentes */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
            Preguntas Frecuentes
          </h2>
          <p className="text-sm text-sugar-muted mt-1">
            Resolvemos las dudas más comunes sobre pedidos, envíos y uso seguro
          </p>
        </div>

        <div className="space-y-3">
          {settings.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-3xl border border-sugar-pink/30 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-sm sm:text-base text-sugar-ink hover:bg-sugar-cream/60 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-sugar-fuchsia shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-sugar-muted leading-relaxed border-t border-sugar-pink/15 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 10. Contacto CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="rounded-4xl bg-gradient-to-r from-sugar-pink-light via-white to-sugar-turquoise-light border border-sugar-pink/40 p-7 sm:p-10 text-center shadow-sugar space-y-4">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-sugar-ink">
            ¿Quieres cotizar un diseño especial?
          </h2>
          <p className="text-sm sm:text-base text-sugar-muted max-w-xl mx-auto">
            Escríbenos directamente y te ayudamos a combinar telas, colores y medidas para crear un regalo inolvidable.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={buildWhatsAppUrl(
                settings.whatsappNumber,
                "¡Hola SugarKids! Quiero consultar por un producto personalizado."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Escribir por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-sugar-ink border border-sugar-pink/40 hover:bg-sugar-pink-light font-bold text-sm transition-colors"
            >
              Ir al formulario de contacto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
