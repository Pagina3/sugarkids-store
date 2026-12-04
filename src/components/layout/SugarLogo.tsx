"use client";

import React from "react";

interface SugarLogoProps {
  compact?: boolean;
}

export function SugarLogo({ compact = false }: SugarLogoProps) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Paleta de caramelo SugarKids */}
      <svg
        width={compact ? 38 : 46}
        height={compact ? 38 : 46}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-hidden="true"
      >
        <circle cx="30" cy="26" r="20" fill="#FFF9F4" stroke="#F4B6D2" strokeWidth="2.5" />
        <path
          d="M30 6C41.0457 6 50 14.9543 50 26C50 37.0457 41.0457 46 30 46C18.9543 46 10 37.0457 10 26C10 14.9543 18.9543 6 30 6Z"
          fill="#FCE8F2"
        />
        {/* Espiral multicolor pastel */}
        <path
          d="M30 26C30 23.5 32.5 22 34.5 23.5C37 25.5 36.5 30 33.5 31.5C29.5 33.5 24.5 30.5 24 26C23.4 20.5 28.5 16 34 16.5C40.5 17 44.5 23.5 43.5 30C42.3 37.5 34.5 42.5 27 41C18.5 39.3 13.5 30.5 15.5 22"
          stroke="#E94B91"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M30 26C28 26 27 24 28 22.5C29.5 20.5 33 20.5 35.5 22.5C39 25.2 39 31.5 35 34.5C30 38.2 22.5 36.2 20 30.5"
          stroke="#59C5C6"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M21 15C25 11.5 31.5 10.5 37 12.8"
          stroke="#C5A0D8"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Palito */}
        <rect
          x="33"
          y="42"
          width="4.5"
          height="18"
          rx="2.25"
          transform="rotate(-14 33 42)"
          fill="#59C5C6"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight ${
            compact ? "text-xl" : "text-2xl sm:text-[26px]"
          }`}
        >
          <span className="text-sugar-fuchsia">Sugar</span>
          <span className="text-sugar-turquoise">Kids</span>
        </span>
        <span className="text-[11px] sm:text-xs font-semibold text-sugar-muted flex items-center gap-1 mt-0.5">
          Dulce Infancia
          <span className="text-sugar-lilac text-[10px]" aria-hidden="true">
            ♥
          </span>
        </span>
      </div>
    </div>
  );
}
