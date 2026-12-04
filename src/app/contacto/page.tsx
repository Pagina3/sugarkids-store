"use client";

import React, { useState } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/format";

export default function ContactoPage() {
  const { settings } = useStore();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleWhatsAppContact = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `¡Hola SugarKids! Soy ${
      name.trim() || "un/a cliente"
    }. ${message.trim() || "Me gustaría hacer una consulta."}`;
    window.open(
      buildWhatsAppUrl(settings.whatsappNumber, text),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="bg-sugar-banner rounded-4xl p-7 sm:p-10 text-center border border-sugar-pink/35 space-y-2">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-sugar-ink">
          Contacto SugarKids
        </h1>
        <p className="text-sm sm:text-base text-sugar-muted max-w-xl mx-auto">
          ¿Tienes dudas sobre medidas, telas disponibles o tiempos de confección? Escríbenos y te asesoramos encantadas.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 bg-white rounded-4xl p-6 sm:p-8 border border-sugar-pink/30 shadow-sugar-card space-y-5">
          <h2 className="font-display font-bold text-xl text-sugar-ink">
            Canales directos
          </h2>
          <div className="space-y-4 text-sm text-sugar-muted">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-sugar-turquoise shrink-0 mt-0.5" />
              <span>{settings.contactLocation}</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-sugar-fuchsia shrink-0" />
              <a
                href={`mailto:${settings.contactEmail}`}
                className="hover:text-sugar-fuchsia font-semibold"
              >
                {settings.contactEmail}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Instagram className="w-5 h-5 text-sugar-lilac shrink-0" />
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sugar-fuchsia font-semibold"
              >
                {settings.instagramHandle}
              </a>
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              settings.whatsappNumber,
              "¡Hola SugarKids! Tengo una consulta."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold text-sm shadow-sm transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Abrir WhatsApp directo
          </a>
        </div>

        <form
          onSubmit={handleWhatsAppContact}
          className="md:col-span-7 bg-white rounded-4xl p-6 sm:p-8 border border-sugar-pink/30 shadow-sugar-card space-y-4"
        >
          <h2 className="font-display font-bold text-xl text-sugar-ink">
            Envíanos tu consulta
          </h2>
          <div>
            <label className="block text-xs font-bold text-sugar-ink mb-1">
              Tu nombre
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Valentina Pérez"
              className="w-full px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-sugar-ink mb-1">
              Mensaje o consulta
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Cuéntanos qué producto te interesa, colores o fecha en que lo necesitas..."
              className="w-full px-4 py-2.5 rounded-2xl border border-sugar-pink/40 bg-sugar-cream/50 text-sm focus:outline-none focus:border-sugar-fuchsia"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sugar-fuchsia hover:bg-sugar-fuchsia-dark text-white font-bold text-sm shadow-sm transition-colors"
          >
            <Send className="w-4 h-4" />
            Enviar consulta por WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
