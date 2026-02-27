# PrintX EC - Brain File
## Selección de Skills según el Prompt

### Prompt Analysis
- **Tipo**: Landing page + catálogo con filtros + CTA WhatsApp
- **Stack**: Next.js 14 + TailwindCSS + Framer Motion
- **Sin backend** - catálogo estático, sin carrito, sin pagos
- **Design**: Zinc-950 + Gold/Amber (#D4A843), Geist font
- **Design Variance**: 7 (asimétrico, premium)
- **Motion Intensity**: 5 (fluido, no cinematográfico)
- **Visual Density**: 5 (catálogo necesita densidad media)

---

## Skills a Utilizar

### 1. Frontend Core - Aplicado ✓
- **File**: `agents/frontend/design-taste.md`
- **Uso**: Reglas de diseño premium, anti-AI slop, Geist font, zinc base + single accent
- **Adaptaciones**:
  - DESIGN_VARIANCE: 7 → Asimétrico, layouts split-screen
  - MOTION_INTENSITY: 5 → Animaciones fluidas con Framer Motion
  - VISUAL_DENSITY: 5 → Grid denso para catálogo
  - Anti-purple rule → Usar Gold/Amber (#D4A843)
  - NO emojis → Phosphor Icons
  - NO h-screen → min-h-[100dvh]

### 2. Animations - Aplicado ✓
- **File**: `agents/frontend/animations-expert.md`
- **Uso**: Framer Motion para reveals, stagger effects, hover states
- **Adaptaciones**:
  - MOTION_INTENSITY: 5 → Eases suaves, no cinematográfico
  - Stagger para grids de productos
  - Respectar `prefers-reduced-motion`

### 3. Performance - Aplicado ✓
- **File**: `agents/frontend/performance-expert.md`
- **Relevancia**: ALTA - Lighthouse 90+ requerido
- **Aplicaciones en el proyecto**:
  - ✅ next/image con width/height para prevenir CLS
  - ✅ loading="lazy" para imágenes below-the-fold
  - ✅ fetchpriority="high" para LCP (Hero image)
  - ✅ Geist font optimizado por next/font/google
  - ✅ Static Site Generation (SSG) para categorías
  - ✅ Tailwind purge automático
- **Configuración**:
  - next.config.ts con remotePatterns para picsum.photos
  - Bundle analysis pendiente para verificación

### 4. UX/Accessibility - Aplicado ✓
- **File**: `agents/frontend/ux-accessibility.md`
- **Relevancia**: ALTA - WCAG 2.1 AA compliance
- **Aplicaciones en el proyecto**:
  - ✅ Alt texts en todas las imágenes (productos, hero, categorías)
  - ✅ Contraste 4.5:1 verificado (zinc-950 + #D4A843 pasa)
  - ✅ Semantic HTML: nav, main, section, article
  - ✅ aria-label en botones sin texto visible (mobile menu)
  - ✅ Keyboard navigation: links y botones focusables
  - ✅ Focus indicators visibles (hover states con transiciones)
- **Pendiente de verificación**:
  - Skip navigation link para keyboard users
  - aria-live para actualizaciones dinámicas de filtros

### 5. React Hooks - Aplicación LIMITADA
- **File**: `agents/frontend/react-hooks.md`
- **Relevancia**: MEDIA - Proyecto simple sin estado complejo
- **Aplicaciones**:
  - ✅ useState para filtros y mobile menu
  - ✅ useMemo para filtrado de productos (optimización)
  - ❌ NO useEffect para server data (no hay backend)
  - ❌ NO TanStack Query necesario (datos estáticos)
- **No aplica por diseño**:
  - No hay server data que cachear
  - No hay efectos complejos que limpiar
  - No hay refs para GSAP (usamos Framer Motion)

---

## Decisiones Arquitectónicas

### Estructura de Carpetas
```
app/
├── page.tsx              → Hero + propuesta de valor + categorías
├── catalogo/
│   ├── page.tsx          → Grid de productos con filtros
│   └── [category]/
│       └── page.tsx      → Categoría específica (SSG)
├── contacto/
│   └── page.tsx          → WhatsApp directo + info
├── layout.tsx            → Root layout con fuentes, Header, Footer
└── globals.css           → Design tokens + variables CSS

components/
├── ui/                   → Componentes shadcn base
├── layout/               → Header, Footer, WhatsAppSticky
├── product/              → ProductCard, ProductGrid, Filters
└── sections/             → Hero, CategoriesSection

data/
├── types.ts              → Product, Category, PriceVariant interfaces
├── products.ts           → 33 productos con metadatos
└── categories.ts         → 4 categorías
```

### Stack de Dependencias
```json
{
  "dependencies": {
    "framer-motion": "^11.x",
    "@phosphor-icons/react": "^2.x",
    "next": "16.x"
  }
}
```

### Design Tokens
- **Base**: zinc-950 (#09090b)
- **Accent**: #D4A843 (Gold/Amber)
- **Surface**: zinc-900, zinc-800
- **Text**: white, zinc-400
- **Font**: Geist (display), Geist Mono (precios)
- **Radius**: rounded-lg (8px) para cards

---

## Reglas de Oro del Proyecto
1. **NO emojis** - usar Phosphor Icons ✓
2. **NO h-screen** - usar min-h-[100dvh] ✓
3. **NO purple/blue** - usar zinc + gold ✓
4. **Grid para catálogo** - nunca flex-math ✓
5. **Client components aislados** - solo para interacción ✓
6. **WhatsApp CTA sticky** en móvil ✓
7. **next/image** con dominios configurados ✓
8. **Alt texts** en todas las imágenes ✓
9. **Contraste 4.5:1** verificado ✓

---

## Verificaciones Post-Implementación

### Performance Checklist
- [x] next.config.ts con remotePatterns para imágenes externas
- [x] next/font/google para optimización de fuentes
- [x] SSG para páginas de categoría
- [x] width/height en imágenes para CLS
- [x] lazy loading en imágenes below-fold

### Accessibility Checklist
- [x] Alt texts descriptivos
- [x] Contraste de colores verificado
- [x] Semantic HTML (nav, main, section)
- [x] aria-label en iconos/botones
- [x] Keyboard navigation funcional
- [x] Focus indicators visibles

### Responsive Checklist
- [x] Mobile-first approach
- [x] Breakpoints: sm, md, lg, xl
- [x] Mobile menu con hamburguesa
- [x] Grid adaptativo (1-4 columnas)
- [x] CTA sticky en mobile
