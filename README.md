# Lumière — Premium E-Commerce

A fully functional, production-quality e-commerce experience for a fictional luxury
DTC brand. Built with the Next.js App Router, TypeScript, Tailwind CSS, Framer
Motion, GSAP + ScrollTrigger, Lenis smooth scrolling, and Zustand for global
state.

The design direction sits between Apple, Nike, and Aesop — quiet typography,
generous spacing, refined animation, soft shadows, and restrained use of
glassmorphism.

---

## Tech Stack

| Layer            | Tool |
| ---------------- | ---- |
| Framework        | Next.js 14 (App Router) + TypeScript |
| Styling          | Tailwind CSS with a custom design system |
| Animation        | Framer Motion + GSAP + ScrollTrigger |
| Smooth scrolling | Lenis |
| Global state     | Zustand (persisted cart + wishlist) |
| Icons            | `lucide-react` |

---

## Pages

1. `/` — Landing page with hero, scroll storytelling, featured pieces, category grid, craft feature, trust row, testimonials, and newsletter
2. `/shop` — Listing page with category filter, price filter, sort options, skeletons, and hover interactions
3. `/shop/[slug]` — Product details with gallery, sticky info, specs, features, related pieces, and animated add-to-cart
4. `/cart` — Full bag with quantity controls, totals, subtotal & shipping logic
5. `/checkout` — Multi-section form with contact, shipping, and payment validation plus a confirmation state
6. `/about` — Brand story, manifesto, values, craft, timeline, sustainability, and testimonials
7. `/wishlist` — Saved pieces (persisted)

---

## Folder structure

```
lumiere-commerce/
├── app/                    # App Router routes
│   ├── about/
│   ├── cart/
│   ├── checkout/
│   ├── shop/
│   │   └── [slug]/
│   ├── wishlist/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── about/              # About-page sections
│   ├── checkout/           # Checkout form client
│   ├── layout/             # Navbar, Footer, MobileMenu, CartDrawer, PageTransition
│   ├── product/            # ProductCard, ProductGallery, AddToCart
│   ├── providers/          # SmoothScroll (Lenis) provider
│   ├── sections/           # Home-page sections (Hero, Featured, etc.)
│   ├── shop/               # ShopClient (filters/sort/grid)
│   └── ui/                 # Primitives (Button, Badge, Container, Skeleton, SectionLabel)
├── data/                   # Mock products, categories, testimonials
├── hooks/                  # useMounted, useScrollReveal
├── lib/                    # utils + Zustand stores
├── types/                  # Shared TypeScript types
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## Getting Started

```bash
# 1. Install
npm install

# 2. Run the dev server
npm run dev
# → http://localhost:3000

# 3. Production build (optional)
npm run build
npm run start
```

### Exact dependencies used

```
npm install next react react-dom \
  @studio-freight/lenis \
  clsx tailwind-merge \
  framer-motion gsap \
  lucide-react \
  zustand

npm install -D typescript @types/node @types/react @types/react-dom \
  tailwindcss postcss autoprefixer \
  eslint eslint-config-next
```

All versions are pinned in `package.json`.

---

## Features

### Commerce
- Fully working **Add to Cart** (persisted to `localStorage`)
- Cart drawer + full `/cart` page with quantity stepping
- **Wishlist** with persistent storage and dedicated page
- **Search** (inside the navbar) matches name, tagline, and category
- **Filters & sort** on the shop page (category, price range, sort direction)
- **Related products** on the product details page
- Mock **checkout** with input validation, formatting, loading state, and success screen

### Motion
- **Lenis** smooth scrolling across the app
- **GSAP ScrollTrigger** for word-by-word manifesto reveals and parallax hero / story imagery
- **Framer Motion** for page transitions, staggered grid reveals, cart drawer, mobile menu, and hover interactions
- Skeleton shimmer states while the shop loads

### UI
- Fully responsive from 360px to ultra-wide
- Mobile menu with large display-type links
- Sticky product info on desktop
- Announcement bar marquee
- Rich multi-column footer with newsletter field
- Accessible: focus rings, semantic markup, aria labels, prefers-reduced-motion friendly

---

## Notes

- Product imagery is loaded from Unsplash — swap these URLs in `data/products.ts`
  and `data/categories.ts` to use your own imagery.
- Payment, search, and checkout are fully mocked and contain no real network
  integrations — they can be wired up to Stripe, Algolia, or a headless CMS by
  replacing the mock data modules.
