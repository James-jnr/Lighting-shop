# Lūmen — Project Status & Architecture Overview

> **Last Updated**: July 26, 2026  
> **Repository**: `lighting-shop`  
> **Brand Name**: **Lūmen** (Sculptural & Modern Lighting E-Commerce)

---

## 1. Executive Summary

**Lūmen** is a modern e-commerce web application built for browsing and purchasing premium, sculptural lighting objects. The application features a sleek, minimal luxury aesthetic with warm tones, responsive grid layouts, dynamic typography, and price formatting in Kenyan Shillings (KES).

---

## 2. Technology Stack

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | [SvelteKit 2](https://svelte.dev/) | `@sveltejs/kit` v2.63 with Svelte 5 (`^5.56.1`) utilizing Runes mode |
| **Build Tool** | [Vite 8](https://vitejs.dev/) | `@sveltejs/vite-plugin-svelte` v7.1.2 |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | `@tailwindcss/vite` v4.3.0 with custom `@theme` fonts & colors |
| **Database & ORM** | [Drizzle ORM](https://orm.drizzle.team/) | `drizzle-orm` v0.45.2 & `drizzle-kit` v0.31.10 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Strict TS setup (`tsconfig.json`) |
| **Package Manager** | Bun / npm | `bun.lock` lockfile present |

---

## 3. Directory & File Structure

```text
lighting-shop/
├── .vscode/                 # Editor workspace settings
├── .svelte-kit/             # Auto-generated SvelteKit build artifacts
├── node_modules/            # Installed dependencies
├── static/                  # Static assets
│   └── robots.txt
├── src/
│   ├── app.css              # Tailwind v4 configuration, font family & theme variables
│   ├── app.d.ts             # SvelteKit global type declarations
│   ├── app.html             # HTML layout shell
│   ├── lib/
│   │   ├── assets/          # Shared media (favicon.svg)
│   │   ├── components/      # Reusable UI components
│   │   │   └── ProductCard.svelte  # Responsive product card with KES formatting & hover state
│   │   ├── server/          # Backend & database logic
│   │   │   ├── db.ts        # Database client initialization (stub)
│   │   │   └── schema.ts    # Drizzle ORM database tables definition (stub)
│   │   ├── index.ts         # Module entrypoint
│   │   └── products.js      # Mock dataset of 50+ lighting products
│   └── routes/              # SvelteKit app routes
│       ├── +layout.svelte   # Main layout with glassmorphic top navigation bar
│       ├── +page.svelte     # Homepage with hero section & featured product grid
│       └── layout.css       # Tailwind CSS import
├── fearutures.md            # Feature roadmap (frontend, backend, API goals)
├── Process.md               # Tooling notes (Lucia auth, shadcn-svelte, superforms)
├── PROJECT_STATUS.md        # Current project status (this file)
├── README.md                # Default SvelteKit creation documentation
├── package.json             # Scripts & dependency definitions
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite plugin setup (Tailwind + SvelteKit runes)
```

---

## 4. Current State ("Where It's At")

### ✅ Completed & Functional
1. **Core Infrastructure**:
   - Modern Svelte 5 + SvelteKit 2 + Vite 8 boilerplate set up with TypeScript.
   - Tailwind CSS v4 setup integrated with Vite.
   - Font family configurations (`Inter`, `Playfair Display`, `JetBrains Mono`) and custom accent theme (`#f8b878`).

2. **UI & Layout**:
   - **Navigation Bar (`+layout.svelte`)**: Sticky glassmorphism header featuring logo (`LŪMEN`), navigation links (`Shop`, `Collections`, `Atelier`), and cart counter stub.
   - **Homepage (`+page.svelte`)**: Minimalist hero banner ("Atmosphere by Design") with CTA button and a 3-column responsive product grid.
   - **Product Card (`ProductCard.svelte`)**: Image zoom hover animation, category label, title, and formatted price (`Intl.NumberFormat` for `KES`).

3. **Mock Data**:
   - `src/lib/products.js`: Loaded with 50+ curated lighting items with Unsplash image URLs and prices.

---

### 🚧 In Progress / Planned Next

Based on `Process.md` and `fearutures.md`:

1. **Backend & Database Integration**:
   - Populate `src/lib/server/schema.ts` with Drizzle ORM table schemas (`products`, `categories`, `orders`, `users`).
   - Configure database client in `src/lib/server/db.ts` (e.g. SQLite / PostgreSQL / Turso).

2. **Routing & Pages**:
   - `/products`: Full product listing page with view mode toggles (grid, list, gallery).
   - `/products/[id]`: Individual product details page.
   - `/cart`: Interactive cart management state.
   - `/collections`: Curated product groupings.
   - `/about`: Atelier brand story.

3. **Interactivity & Features**:
   - **Search & Filtering**: Filter by category, price range, and search tags.
   - **Cart & Checkout State**: Local state / store for adding items, updating quantities, and computing order totals.
   - **Authentication**: User accounts powered by [Lucia Auth](https://lucia-auth.com/).
   - **Form Handling**: Integration with [Superforms](https://superforms.rocks/).
   - **UI Component Library**: Integration of [`shadcn-svelte`](https://shadcn-svelte.com/).

---

## 5. Development Commands

```bash
# Start local development server
npm run dev

# Run Svelte & TypeScript check
npm run check

# Build for production
npm run build

# Preview production build
npm run preview
```
