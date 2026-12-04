"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { CHILE_REGIONS } from "@/data/chile-regions";
import { formatClp } from "@/lib/format";
import { PAYMENT_GATEWAYS } from "@/lib/payments/gateway";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotalClp,
    hasConsultItems,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    submitWhatsAppOrder,
  } = useStore();

  const [checkoutStep, setCheckoutStep] = useState<"cart" | "form" | "done">("cart");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [region, setRegion] = useState("Región Metropolitana de Santiago");
  const [commune, setCommune] = useState("Santiago");
  const [address, setAddress] = useState("");
  const [deliveryNotes, setDeliveryNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState<{
    orderNumber: string;
    whatsappUrl: string;
  } | null>(null);

  const availableCommunes = useMemo(() => {
    const found = CHILE_REGIONS.find((r) => r.name === region);
    return found ? found.communes : [];
  }, [region]);

  const handleRegionChange = (nextRegion: string) => {
    setRegion(nextRegion);
    const found = CHILE_REGIONS.find((r) => r.name === nextRegion);
    setCommune(found?.communes[0] || "");
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim() || !region || !commune) {
      setErrorMsg("Por favor completa tu nombre, teléfono, región y comuna.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitWhatsAppOrder({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        region,
        commune,
        address: address.trim(),
        deliveryNotes: deliveryNotes.trim(),
      });

      setLastOrder({
        orderNumber: result.order.orderNumber,
        whatsappUrl: result.whatsappUrl,
      });
      setCheckoutStep("done");
      clearCart();
      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
    } catch {
      setErrorMsg("No pudimos generar el pedido. Intenta nuevamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsCartOpen(false);
    if (checkoutStep === "done") {
      setCheckoutStep("cart");
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-sugar-ink/45 backdrop-blur-sm flex justify-end"
          onClick={handleClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-sugar-cream h-full flex flex-col shadow-2xl border-l border-sugar-pink/40"
          >
            {/* Header del carrito */}
            <div className="px-5 py-4 bg-white border-b border-sugar-pink/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-2xl bg-sugar-pink-light text-sugar-fuchsia">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-lg text-sugar-ink leading-tight">
                    Tu Carrito SugarKids
                  </h2>
                  <p className="text-xs text-sugar-muted">
                    {cartCount} {cartCount === 1 ? "producto" : "productos"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="p-2 rounded-full hover:bg-sugar-pink-light text-sugar-muted"
                aria-label="Cerrar carrito"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Contenido */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {checkoutStep === "done" && lastOrder ? (
                <div className="bg-white rounded-3xl p-6 text-center shadow-sugar-card border border-sugar-turquoise/30 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-sugar-turquoise-light text-sugar-turquoise-dark flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-sugar-ink">
                    ¡Pedido {lastOrder.orderNumber} generado!
                  </h3>
                  <p className="text-sm text-sugar-muted leading-relaxed">
                    Si WhatsApp no se abrió automáticamente, presiona el botón de abajo para enviar tu resumen de pedido directamente a SugarKids.
                  </p>
                  <a
                    href={lastOrder.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-md transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Abrir WhatsApp con mi pedido
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setCheckoutStep("cart");
                      setIsCartOpen(false);
                    }}
                    className="text-xs font-bold text-sugar-fuchsia hover:underline"
                  >
                    Seguir explorando la tienda
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-14 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-sugar-pink-light text-sugar-fuchsia flex items-center justify-center">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-sugar-ink">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-sm text-sugar-muted max-w-xs mx-auto">
                    Explora nuestros teepees, BabySwing, columpios sensoriales y Babynest hechos a mano.
                  </p>
                  <Link
                    href="/productos"
                    onClick={() => setIsCartOpen(false)}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-sugar-turquoise text-white font-bold text-sm hover:bg-sugar-turquoise-dark transition-colors shadow-sm"
                  >
                    Ver productos
                  </Link>
                </div>
              ) : checkoutStep === "cart" ? (
                <div className="space-y-3.5">
                  {cart.map((item) => {
                    const accSum = item.customization.accessories.reduce(
                      (s, a) => s + (a.priceClp ?? 0),
                      0
                    );
                    const lineUnit =
                      item.hidePrice || item.unitPriceClp === null
                        ? null
                        : item.unitPriceClp + accSum;

                    return (
                      <div
                        key={item.cartItemId}
                        className="bg-white rounded-3xl p-4 shadow-sugar-card border border-sugar-pink/25 space-y-3"
                      >
                        <div className="flex gap-3">
                          <img
                            src={item.imageUrl}
                            alt={item.productName}
                            className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-sugar-pink/30"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/productos/${item.productSlug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="font-bold text-sm text-sugar-ink hover:text-sugar-fuchsia line-clamp-2"
                              >
                                {item.productName}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.cartItemId)}
                                className="text-sugar-muted hover:text-sugar-fuchsia p-1"
                                aria-label="Eliminar producto"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>

                            <p className="text-sm font-bold text-sugar-fuchsia mt-1">
                              {lineUnit !== null
                                ? formatClp(lineUnit * item.quantity)
                                : "Consultar precio"}
                            </p>

                            {/* Controles de cantidad */}
                            <div className="flex items-center gap-2 mt-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.cartItemId, item.quantity - 1)
                                }
                                className="w-7 h-7 rounded-full bg-sugar-pink-light text-sugar-ink flex items-center justify-center hover:bg-sugar-pink hover:text-white transition-colors"
                                aria-label="Disminuir cantidad"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="text-sm font-bold w-6 text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.cartItemId, item.quantity + 1)
                                }
                                className="w-7 h-7 rounded-full bg-sugar-pink-light text-sugar-ink flex items-center justify-center hover:bg-sugar-pink hover:text-white transition-colors"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Personalizaciones seleccionadas */}
                        {(item.customization.colorName ||
                          item.customization.patternName ||
                          item.customization.variant ||
                          item.customization.childName ||
                          item.customization.accessories.length > 0 ||
                          item.customization.additionalNotes) && (
                          <div className="bg-sugar-cream rounded-2xl p-3 text-xs text-sugar-muted space-y-1">
                            <p className="font-bold text-sugar-ink">Personalización:</p>
                            {item.customization.colorName && (
                              <p>• Color: {item.customization.colorName}</p>
                            )}
                            {item.customization.patternName && (
                              <p>• Estampado: {item.customization.patternName}</p>
                            )}
                            {item.customization.variant && (
                              <p>• Variante: {item.customization.variant}</p>
                            )}
                            {item.customization.childName && (
                              <p>
                                • Nombre:{" "}
                                <span className="font-bold text-sugar-fuchsia">
                                  {item.customization.childName}
                                </span>
                              </p>
                            )}
                            {item.customization.accessories.length > 0 && (
                              <p>
                                • Accesorios:{" "}
                                {item.customization.accessories
                                  .map((a) => a.name)
                                  .join(", ")}
                              </p>
                            )}
                            {item.customization.additionalNotes && (
                              <p>• Indicaciones: {item.customization.additionalNotes}</p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <form
                  id="whatsapp-checkout-form"
                  onSubmit={handleSubmitOrder}
                  className="space-y-3.5 bg-white rounded-3xl p-4 sm:p-5 shadow-sugar-card border border-sugar-pink/30"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-base text-sugar-ink">
                      Datos para coordinar tu pedido
                    </h3>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("cart")}
                      className="text-xs font-bold text-sugar-fuchsia hover:underline"
                    >
                      Volver al carrito
                    </button>
                  </div>

                  {errorMsg && (
                    <div className="p-3 rounded-2xl bg-red-50 text-red-700 text-xs font-semibold">
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-sugar-ink mb-1">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: Camila González"
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-sugar-ink mb-1">
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+56 9 1234 5678"
                        className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-sugar-ink mb-1">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="camila@ejemplo.cl"
                        className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sugar-ink mb-1">
                      Región de Chile *
                    </label>
                    <select
                      value={region}
                      onChange={(e) => handleRegionChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                    >
                      {CHILE_REGIONS.map((r) => (
                        <option key={r.name} value={r.name}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sugar-ink mb-1">
                      Comuna *
                    </label>
                    <select
                      value={commune}
                      onChange={(e) => setCommune(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                    >
                      {availableCommunes.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sugar-ink mb-1">
                      Dirección o sucursal de retiro
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Calle, número, depto / sucursal Starken o Chilexpress"
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-sugar-ink mb-1">
                      Información adicional de despacho
                    </label>
                    <textarea
                      rows={2}
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="Horarios, fecha especial o referencias..."
                      className="w-full px-3.5 py-2 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
                    />
                  </div>

                  {/* Pasarelas de pago futuras */}
                  <div className="pt-2 border-t border-sugar-pink/20 space-y-1.5">
                    <p className="text-[11px] font-bold text-sugar-muted flex items-center gap-1">
                      <CreditCard className="w-3.5 h-3.5" />
                      Método de finalización:
                    </p>
                    <div className="text-xs bg-sugar-turquoise-light/70 text-sugar-turquoise-dark font-bold px-3 py-2 rounded-xl">
                      ✓ {PAYMENT_GATEWAYS.whatsapp.label}
                    </div>
                    <p className="text-[11px] text-sugar-muted">
                      Arquitectura lista para integrar Webpay Plus y Mercado Pago próximamente.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Footer del carrito */}
            {cart.length > 0 && checkoutStep !== "done" && (
              <div className="p-5 bg-white border-t border-sugar-pink/30 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-sugar-muted">Subtotal estimado</span>
                  <span className="font-display font-bold text-lg text-sugar-ink">
                    {formatClp(subtotalClp)}
                  </span>
                </div>
                {hasConsultItems && (
                  <p className="text-[11px] text-sugar-fuchsia font-semibold">
                    * Incluye productos con precio a consultar vía WhatsApp.
                  </p>
                )}

                {checkoutStep === "cart" ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("form")}
                    className="w-full py-3.5 rounded-full bg-sugar-fuchsia hover:bg-sugar-fuchsia-dark text-white font-bold text-sm shadow-sugar transition-all"
                  >
                    Continuar al despacho y WhatsApp
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="whatsapp-checkout-form"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] disabled:opacity-60 text-white font-bold text-sm shadow-md transition-all"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {submitting ? "Generando pedido..." : "Enviar pedido por WhatsApp"}
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
