"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const SLUG_TO_KEY: Record<string, string> = {
  privacidad: "privacidad",
  terminos: "terminos",
  despacho: "despacho",
  "cambios-y-devoluciones": "cambios",
  "cuidados-y-seguridad": "cuidados",
};

export default function LegalInfoPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const { settings } = useStore();

  const key = SLUG_TO_KEY[slug] || slug;
  const page = settings.legalPages[key];

  if (!page) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-sugar-ink">
          Página informativa no encontrada
        </h1>
        <Link
          href="/"
          className="inline-flex px-6 py-3 rounded-full bg-sugar-fuchsia text-white font-bold text-sm"
        >
          Volver al inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="bg-sugar-banner rounded-4xl p-7 sm:p-10 border border-sugar-pink/35 text-center space-y-2">
        <h1 className="font-display font-bold text-2xl sm:text-4xl text-sugar-ink">
          {page.title}
        </h1>
        <p className="text-xs font-bold text-sugar-muted">
          Última actualización: {page.updatedAt}
        </p>
      </div>

      {key === "cuidados" && (
        <div className="rounded-3xl p-5 bg-amber-50 border border-amber-200 flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-sm text-amber-950 leading-relaxed">
            <p className="font-bold">Aviso importante de uso seguro</p>
            <p>
              Los Babynest no son superficies seguras para dormir sin supervisión ni aptos para colecho. Los columpios infantiles y sensoriales requieren instalación estructural segura y supervisión adulta continua.
            </p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-4xl p-6 sm:p-10 border border-sugar-pink/30 shadow-sugar-card space-y-6">
        {page.sections.map((sec, i) => (
          <section key={i} className="space-y-2">
            <h2 className="font-display font-bold text-xl text-sugar-ink">
              {sec.heading}
            </h2>
            <p className="text-sm sm:text-base text-sugar-muted leading-relaxed">
              {sec.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}
