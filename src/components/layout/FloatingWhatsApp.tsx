"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { buildWhatsAppUrl } from "@/lib/format";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const { settings } = useStore();

  if (pathname.startsWith("/admin")) return null;

  const url = buildWhatsAppUrl(
    settings.whatsappNumber,
    "¡Hola SugarKids! Tengo una consulta sobre sus productos."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold px-4 py-3 rounded-full shadow-lg hover:scale-105 transition-all"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span className="hidden sm:inline text-sm">WhatsApp</span>
    </a>
  );
}
