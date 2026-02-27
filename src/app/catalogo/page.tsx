"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Package, WhatsappLogo } from "@phosphor-icons/react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Filters } from "@/components/product/Filters";
import { products, searchProducts } from "@/data/products";

export default function CatalogoPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedUsage, setSelectedUsage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search query
    if (searchQuery) {
      result = searchProducts(searchQuery);
    }

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by usage tag
    if (selectedUsage) {
      result = result.filter((p) =>
        p.tags.some((tag) => tag.toLowerCase().includes(selectedUsage.toLowerCase()))
      );
    }

    return result;
  }, [selectedCategory, selectedUsage, searchQuery]);

  return (
    <div className="min-h-screen">
      {/* Header Section */}
      <section className="bg-card border-b border-border">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-[#d4a843] font-medium tracking-wide uppercase text-sm mb-4">
              Nuestros Productos
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Catálogo <span className="text-[#d4a843]">completo</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-[60ch]">
              Explora nuestra colección de empaques premium para repostería. 
              Todos los productos son personalizables.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8 lg:py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="mb-8">
            <Filters
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedUsage={selectedUsage}
              onUsageChange={setSelectedUsage}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{filteredProducts.length}</span>{" "}
              producto{filteredProducts.length !== 1 ? "s" : ""} encontrado
              {filteredProducts.length !== 1 ? "s" : ""}
            </p>
          </div>

          {/* Products Grid */}
          <ProductGrid products={filteredProducts} />

          {/* Empty State CTA */}
          {filteredProducts.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground mb-4">
                No encontraste lo que buscas?
              </p>
              <a
                href="https://wa.me/593985482535?text=Hola, no encontré el producto que busco en el catálogo. Me pueden ayudar?"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#d4a843] text-background font-medium rounded-full hover:bg-[#e4c470] transition-colors"
              >
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                Consultar por WhatsApp
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="bg-card border-t border-border py-12 lg:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#d4a843]/10 rounded-full flex items-center justify-center flex-shrink-0">
                <Package className="w-6 h-6 text-[#d4a843]" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">No encuentras el tamaño que necesitas?</h3>
                <p className="text-sm text-muted-foreground">
                  Hacemos productos a medida. Consulta sin compromiso.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/593985482535?text=Hola, necesito un producto personalizado. Me pueden ayudar?"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#d4a843] text-background font-medium rounded-full hover:bg-[#e4c470] transition-colors whitespace-nowrap"
            >
              <WhatsappLogo weight="fill" className="w-5 h-5" />
              Cotizar personalizado
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
