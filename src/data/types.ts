/**
 * PrintX EC - Type Definitions
 * Interfaces para productos, categorías y variantes de precio
 */

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image?: string;
}

export interface PriceVariant {
  size: string;
  price: number;
}

export interface Product {
  id: string;                    // Código único: "CA-001", "BA-002"
  name: string;                  // Nombre del producto
  category: Category["slug"];    // Slug de la categoría
  price: number;                 // Precio base
  priceVariants?: PriceVariant[]; // Variantes de precio (bases MDF por medida)
  dimensions: string;            // Ej: "11x6x6 cm"
  description: string;           // Descripción del producto
  windowExtra?: number;          // Precio adicional por ventana
  minOrder?: number;             // Cantidad mínima para descuento
  image?: string;                // URL de la imagen
  tags: string[];                // Tags para filtros: ["tortas", "pequeña", "galletas"]
  customizable?: boolean;        // Si se puede personalizar el diseño
}

export type ProductFilter = {
  category?: string;
  usage?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
};
