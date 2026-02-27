"use client";

import Link from "next/link";
import { WhatsappLogo, InstagramLogo, MapPin, Phone } from "@phosphor-icons/react";
import { categories } from "@/data/categories";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold tracking-tight">
                <span className="text-foreground">Print</span>
                <span className="text-[#d4a843]">X</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Empaques premium para repostería en Riobamba, Ecuador. 
              Cajas, bases MDF, toppers 3D y más.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/593985482535"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-full text-muted-foreground hover:text-[#d4a843] hover:bg-muted/80 transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com/printx_ec"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-muted rounded-full text-muted-foreground hover:text-[#d4a843] hover:bg-muted/80 transition-colors"
                aria-label="Instagram"
              >
                <InstagramLogo weight="fill" className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Categorías
            </h3>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/catalogo/${cat.slug}`}
                    className="text-sm text-muted-foreground hover:text-[#d4a843] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Enlaces
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-[#d4a843] transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/catalogo"
                  className="text-sm text-muted-foreground hover:text-[#d4a843] transition-colors"
                >
                  Catálogo
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-sm text-muted-foreground hover:text-[#d4a843] transition-colors"
                >
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#d4a843] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">
                  Riobamba, Ecuador
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#d4a843] flex-shrink-0" />
                <a
                  href="tel:+593985482535"
                  className="text-sm text-muted-foreground hover:text-[#d4a843] transition-colors"
                >
                  098 548 2535
                </a>
              </li>
              <li className="flex items-center gap-3">
                <WhatsappLogo className="w-5 h-5 text-[#d4a843] flex-shrink-0" />
                <a
                  href="https://wa.me/593985482535"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-[#d4a843] transition-colors"
                >
                  095 927 2361
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            © {currentYear} PrintX EC. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
