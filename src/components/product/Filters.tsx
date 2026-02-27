"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagnifyingGlass, Faders, X } from "@phosphor-icons/react";
import { categories } from "@/data/categories";
import { products, getAllTags } from "@/data/products";

interface FiltersProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
  selectedUsage: string | null;
  onUsageChange: (usage: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const usageFilters = [
  { id: "pequeña", label: "Tortas pequeñas", icon: "🧁" },
  { id: "mediana", label: "Tortas medianas", icon: "🎂" },
  { id: "grande", label: "Tortas grandes", icon: "🎉" },
  { id: "galletas", label: "Galletas", icon: "🍪" },
  { id: "toppers", label: "Toppers", icon: "✨" },
  { id: "guaguas", label: "Guaguas", icon: "🥖" },
];

export function Filters({
  selectedCategory,
  onCategoryChange,
  selectedUsage,
  onUsageChange,
  searchQuery,
  onSearchChange,
}: FiltersProps) {
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  
  const allTags = useMemo(() => getAllTags(), []);
  
  const hasActiveFilters = selectedCategory || selectedUsage || searchQuery;

  const clearFilters = () => {
    onCategoryChange(null);
    onUsageChange(null);
    onSearchChange("");
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <MagnifyingGlass className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Buscar por nombre, código o dimensión..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#d4a843] transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Desktop Filters */}
      <div className="hidden lg:flex items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => onCategoryChange(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === null
                ? "bg-[#d4a843] text-background"
                : "bg-card border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Todas
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => onCategoryChange(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === cat.slug
                  ? "bg-[#d4a843] text-background"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Usage Pills */}
        <div className="flex items-center gap-2">
          {usageFilters.map((usage) => (
            <button
              key={usage.id}
              onClick={() => onUsageChange(selectedUsage === usage.id ? null : usage.id)}
              className={`px-3 py-1.5 rounded-full text-sm transition-all duration-200 ${
                selectedUsage === usage.id
                  ? "bg-muted text-foreground border border-[#d4a843]"
                  : "bg-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {usage.label}
            </button>
          ))}
        </div>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-[#d4a843] hover:text-[#e4c470] transition-colors"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Mobile Filters Toggle */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
          className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium"
        >
          <Faders className="w-4 h-4" />
          Filtros
          {hasActiveFilters && (
            <span className="w-2 h-2 bg-[#d4a843] rounded-full" />
          )}
        </button>
      </div>

      {/* Mobile Filters Panel */}
      <AnimatePresence>
        {isMobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden space-y-4 overflow-hidden"
          >
            {/* Categories */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                Categorías
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onCategoryChange(null)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    selectedCategory === null
                      ? "bg-[#d4a843] text-background"
                      : "bg-card border border-border text-muted-foreground"
                  }`}
                >
                  Todas
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => onCategoryChange(cat.slug)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      selectedCategory === cat.slug
                        ? "bg-[#d4a843] text-background"
                        : "bg-card border border-border text-muted-foreground"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Usage */}
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
                Uso
              </p>
              <div className="flex flex-wrap gap-2">
                {usageFilters.map((usage) => (
                  <button
                    key={usage.id}
                    onClick={() => onUsageChange(selectedUsage === usage.id ? null : usage.id)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      selectedUsage === usage.id
                        ? "bg-muted text-foreground border border-[#d4a843]"
                        : "bg-card border border-border text-muted-foreground"
                    }`}
                  >
                    {usage.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="w-full py-2 text-sm text-[#d4a843] hover:text-[#e4c470] transition-colors"
              >
                Limpiar todos los filtros
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filters Summary */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Mostrando:</span>
          {selectedCategory && (
            <span className="px-2 py-0.5 bg-muted rounded text-foreground">
              {categories.find(c => c.slug === selectedCategory)?.name}
            </span>
          )}
          {selectedUsage && (
            <span className="px-2 py-0.5 bg-muted rounded text-foreground">
              {usageFilters.find(u => u.id === selectedUsage)?.label}
            </span>
          )}
          {searchQuery && (
            <span className="px-2 py-0.5 bg-muted rounded text-foreground">
              Busqueda: {searchQuery}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
