/**
 * PrintX EC - Categories Data
 * Las 4 categorías principales del catálogo real 2025
 */

import { Category } from "./types";

export const categories: Category[] = [
  {
    id: "cat-001",
    name: "Cajas Cartulina",
    slug: "cajas",
    description: "Cajas de cartulina 260g para tortas, brownies, galletas y postres. Con opción de ventana personalizada.",
    image: "https://picsum.photos/seed/cajas/600/400",
  },
  {
    id: "cat-002",
    name: "Toppers 3D",
    slug: "toppers",
    description: "Toppers en PLA+ para tortas y cupcakes. Happy Birthday, números corona y personalizados.",
    image: "https://picsum.photos/seed/toppers/600/400",
  },
  {
    id: "cat-003",
    name: "Bases de Tortas",
    slug: "bases",
    description: "Bases de MDF 3mm en redondo y cuadrado. Colores: dorado, plateado, blanco, negro. Con opción de logo marcado.",
    image: "https://picsum.photos/seed/bases/600/400",
  },
  {
    id: "cat-004",
    name: "Cajas Guaguas",
    slug: "guaguas",
    description: "Cajas especiales para guaguas de pan. Modelos: con tapa, flip y desplazable. Incluyen sticker personalizado.",
    image: "https://picsum.photos/seed/guaguas/600/400",
  },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find((cat) => cat.slug === slug);
};

export const getCategoryName = (slug: string): string => {
  const category = getCategoryBySlug(slug);
  return category?.name || slug;
};
