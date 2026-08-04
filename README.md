# Lūmen — Sculptural Lighting Shop

> **Atmosphere by Design**  
> An e-commerce web application for browsing and discovering premium, sculptural lighting objects.

---

## 💡 About the Project

**Lūmen** is a modern e-commerce platform built with **SvelteKit 2** and **Svelte 5 Runes** running natively on **Bun**. It provides a high-end shopping experience featuring responsive grid layouts, custom typography, image hover interactions, and localized pricing in **Kenyan Shillings (KES)**.

---

## 🛠️ Tech Stack

* **Runtime & Package Manager**: [Bun](https://bun.sh/)
* **Framework**: [SvelteKit 2](https://svelte.dev/) (`@sveltejs/kit` v2.63) powered by **Svelte 5** (`v5.56.1` with Runes)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` v4.3.0) with custom theme tokens & Google Fonts (`Playfair Display`, `Inter`, `JetBrains Mono`)
* **Database & ORM**: [Drizzle ORM](https://orm.drizzle.team/) (`drizzle-orm` v0.45.2) with native `bun:sqlite` (`drizzle-orm/bun-sqlite`)
* **Build System**: [Vite 8](https://vitejs.dev/)
* **Language**: TypeScript (`tsconfig.json`)

---

## 📁 Project Structure

```text
lighting-shop/
├── src/
│   ├── app.css              # Global styles, fonts & Tailwind v4 theme settings
│   ├── lib/
│   │   ├── components/      # Reusable UI components (ProductCard.svelte, etc.)
│   │   ├── server/          # Drizzle ORM database client & table schemas using bun:sqlite
│   │   └── products.js      # Curated lighting products dataset
│   └── routes/              # SvelteKit pages & layouts
│       ├── +layout.svelte   # Glassmorphic header & navigation
│       └── +page.svelte     # Homepage & featured product catalog
├── AUTH.md                  # Detailed authentication & session architecture guide
├── fearutures.md            # Feature roadmap & specs
├── Process.md               # Tooling & architecture notes
├── PROJECT_STATUS.md        # Detailed status snapshot
├── bun.lock                 # Bun dependency lockfile
├── package.json             # Project dependencies & scripts
└── vite.config.ts           # Vite plugin configuration
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Bun](https://bun.sh/) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/James-jnr/Lighting-shop.git
   cd Lighting-shop
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Start the development server:
   ```bash
   bun dev
   ```
   Open `http://localhost:5173` in your browser.

---

## ⚙️ Available Scripts

| Script | Action |
| :--- | :--- |
| `bun dev` | Starts the Vite development server |
| `bun run check` | Runs Svelte & TypeScript type checks |
| `bun run build` | Builds the app for production |
| `bun run preview` | Previews the production build locally |

---

## 🗺️ Roadmap & Upcoming Features

- [ ] **Database Setup**: Configure Drizzle ORM schemas and database connection with `bun:sqlite`.
- [ ] **Catalog Navigation**: Add pages for `/products`, `/products/[id]`, `/collections`, `/about`, and `/cart`.
- [ ] **Search & Filtering**: Search bar, category filter pills, and grid/list view toggles.
- [ ] **Authentication**: User account management with native Lucia session architecture.
- [ ] **Shopping Cart & Checkout**: Interactive client state & order summary computation.
