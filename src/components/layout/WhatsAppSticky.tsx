"use client";

import { WhatsappLogo } from "@phosphor-icons/react";

export function WhatsAppSticky() {
  return (
    <a
      href="https://wa.me/593985482535?text=Hola, me interesan los productos de PrintX"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 md:hidden flex items-center gap-2 px-4 py-3 bg-[#d4a843] text-background font-medium rounded-full shadow-lg hover:bg-[#e4c470] transition-colors"
      aria-label="Contactar por WhatsApp"
    >
      <WhatsappLogo weight="fill" className="w-5 h-5" />
      <span className="text-sm">Cotizar</span>
    </a>
  );
}
