"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WhatsappLogo, Ruler, Tag } from "@phosphor-icons/react";
import { Product } from "@/data/types";
import { getCategoryName } from "@/data/categories";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const whatsappMessage = `Hola, me interesa cotizar ${product.name} (${product.id})`;
  const whatsappUrl = `https://wa.me/593985482535?text=${encodeURIComponent(whatsappMessage)}`;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-EC", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(price);
  };

  // Usar picsum con seed basado en el ID del producto como fallback
  const imageUrl = product.image?.startsWith("/") 
    ? `https://picsum.photos/seed/${product.id}/400/400`
    : product.image || `https://picsum.photos/seed/${product.id}/400/400`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group bg-card border border-border rounded-xl overflow-hidden hover:border-[#d4a843]/50 transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-background/90 backdrop-blur-sm text-xs font-medium text-muted-foreground rounded-full">
            {getCategoryName(product.category)}
          </span>
        </div>

        {/* Customizable Badge */}
        {product.customizable && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 bg-[#d4a843]/90 backdrop-blur-sm text-xs font-medium text-background rounded-full">
              Personalizable
            </span>
          </div>
        )}

        {/* Min Order Badge */}
        {product.minOrder && product.minOrder > 1 && (
          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-1 bg-background/90 backdrop-blur-sm text-xs text-muted-foreground rounded-full flex items-center gap-1">
              <Tag className="w-3 h-3" />
              Min. {product.minOrder} uds
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Header */}
        <div>
          <p className="text-xs text-muted-foreground font-mono mb-1">{product.id}</p>
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-[#d4a843] transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Dimensions */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Ruler className="w-3 h-3" />
          <span>{product.dimensions}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="pt-2 border-t border-border">
          {product.priceVariants ? (
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Desde:</p>
              <p className="text-xl font-bold text-[#d4a843] font-mono">
                {formatPrice(product.price)}
              </p>
              <p className="text-xs text-muted-foreground">
                Varias medidas disponibles
              </p>
            </div>
          ) : (
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-xs text-muted-foreground mb-1">
                  {product.windowExtra ? "Precio base:" : "Precio:"}
                </p>
                <p className="text-xl font-bold text-[#d4a843] font-mono">
                  {formatPrice(product.price)}
                </p>
                {product.windowExtra && (
                  <p className="text-xs text-muted-foreground">
                    +{formatPrice(product.windowExtra)} ventana
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* CTA Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#d4a843] text-background font-medium text-sm rounded-lg hover:bg-[#e4c470] transition-all duration-200"
        >
          <WhatsappLogo weight="fill" className="w-4 h-4" />
          Cotizar
        </a>
      </div>
    </motion.div>
  );
}
