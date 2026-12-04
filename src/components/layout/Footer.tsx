"use client";

import React from "react";
import Link from "next/link";
import { Heart, Instagram, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/format";
import { SugarLogo } from "./SugarLogo";

export function Footer() {
  const { categories, settings } = useStore();
  const activeCategories = categories
    .filter((c) => c.isActive)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <footer className="bg-white border-t border-sugar-pink/30 pt-14 pb-24 md:pb-10 text-sugar-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-sugar-pink/25">
          {/* Marca */}
          <div className="space-y-4">
            <SugarLogo />
            <p className="text-sm text-sugar-muted leading-relaxed">
              {settings.aboutDescription}
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sugar-pink-light text-sugar-fuchsia text-xs font-bold hover:bg-sugar-pink hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {settings.instagramHandle}
              </a>
              <a
                href={buildWhatsAppUrl(
                  settings.whatsappNumber,
                  "¡Hola SugarKids! Me gustaría consultar por un producto."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-sugar-turquoise-light text-sugar-turquoise-dark text-xs font-bold hover:bg-sugar-turquoise hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Categorías */}
          <div>
            <h3 className="font-display font-bold text-base text-sugar-ink mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sugar-fuchsia" />
              Categorías
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold text-sugar-muted">
              <li>
                <Link href="/productos" className="hover:text-sugar-fuchsia transition-colors">
                  Todos los productos
                </Link>
              </li>
              {activeCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categoria/${cat.slug}`}
                    className="hover:text-sugar-fuchsia transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/personalizados" className="hover:text-sugar-fuchsia transition-colors">
                  Productos Personalizados
                </Link>
              </li>
            </ul>
          </div>

          {/* Información y Seguridad */}
          <div>
            <h3 className="font-display font-bold text-base text-sugar-ink mb-4 flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-sugar-lilac" />
              Información y Seguridad
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold text-sugar-muted">
              <li>
                <Link
                  href="/informacion/cuidados-y-seguridad"
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  Cuidados y uso seguro
                </Link>
              </li>
              <li>
                <Link
                  href="/informacion/despacho"
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  Políticas de despacho
                </Link>
              </li>
              <li>
                <Link
                  href="/informacion/cambios-y-devoluciones"
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  Cambios y devoluciones
                </Link>
              </li>
              <li>
                <Link
                  href="/informacion/privacidad"
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  Políticas de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/informacion/terminos"
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  Términos y condiciones
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-display font-bold text-base text-sugar-ink mb-4">
              Contacto
            </h3>
            <ul className="space-y-3 text-sm text-sugar-muted">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sugar-turquoise shrink-0 mt-0.5" />
                <span>{settings.contactLocation}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sugar-fuchsia shrink-0" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-sugar-fuchsia transition-colors"
                >
                  {settings.contactEmail}
                </a>
              </li>
              <li className="pt-2">
                <Link
                  href="/contacto"
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-sugar-turquoise text-white text-xs font-bold hover:bg-sugar-turquoise-dark transition-colors shadow-sm"
                >
                  Ir a Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior y crédito NEXO Studio */}
        <div className="pt-6 md:pr-36 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sugar-muted">
          <p>
            © {new Date().getFullYear()} {settings.brandName} – {settings.brandTagline}. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1.5">
            <span>{settings.nexoCreditText}</span>
            {settings.nexoCreditUrl && (
              <a
                href={settings.nexoCreditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-sugar-ink/80 hover:text-sugar-fuchsia transition-colors underline decoration-sugar-pink/60 underline-offset-2"
              >
                {settings.nexoCreditHandle || "NEXO Studio"}
              </a>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
