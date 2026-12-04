"use client";

import React, { useEffect, useState } from "react";
import Script from "next/script";
import { Cookie, X } from "lucide-react";

const CONSENT_KEY = "sugarkids_cookie_consent_v1";

export function CookieConsentAndAnalytics() {
  const [consent, setConsent] = useState<"accepted" | "rejected" | null>(null);
  const [visible, setVisible] = useState(false);

  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "rejected") {
        setConsent(saved);
      } else {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: "accepted" | "rejected") => {
    setConsent(choice);
    setVisible(false);
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <>
      {consent === "accepted" && gaId && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
            `}
          </Script>
        </>
      )}

      {consent === "accepted" && pixelId && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {visible && (
        <div className="fixed bottom-20 md:bottom-5 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-50 bg-white rounded-3xl shadow-sugar-lg border border-sugar-pink/40 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-2xl bg-sugar-pink-light text-sugar-fuchsia shrink-0">
              <Cookie className="w-5 h-5" />
            </div>
            <div className="flex-1 text-xs text-sugar-muted leading-relaxed">
              <p className="font-bold text-sugar-ink text-sm mb-1">
                Cookies y privacidad
              </p>
              Usamos almacenamiento local para guardar tu carrito y favoritos. Puedes aceptar cookies de analítica para ayudarnos a mejorar SugarKids.
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleChoice("accepted")}
                  className="px-4 py-1.5 rounded-full bg-sugar-fuchsia text-white font-bold text-xs hover:bg-sugar-fuchsia-dark transition-colors"
                >
                  Aceptar
                </button>
                <button
                  type="button"
                  onClick={() => handleChoice("rejected")}
                  className="px-4 py-1.5 rounded-full bg-sugar-cream text-sugar-ink font-bold text-xs border border-sugar-pink/40 hover:bg-sugar-pink-light transition-colors"
                >
                  Solo esenciales
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleChoice("rejected")}
              className="text-sugar-muted hover:text-sugar-ink p-1"
              aria-label="Cerrar aviso de cookies"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
