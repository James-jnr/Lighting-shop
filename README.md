# Lūmen — Sculptural Lighting Shop

> **Atmosphere by Design**  
> An e-commerce web application for browsing and discovering premium, sculptural lighting objects.

---

## 💡 About the Project

**Lūmen** is a modern e-commerce platform built with **SvelteKit 2** and **Svelte 5 Runes**. It provides a high-end shopping experience featuring responsive grid layouts, custom typography, image hover interactions, and localized pricing in **Kenyan Shillings (KES)**.

---

## 🛠️ Tech Stack

* **Framework**: [SvelteKit 2](https://svelte.dev/) (`@sveltejs/kit` v2.63) powered by **Svelte 5** (`v5.56.1` with Runes)
* **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` v4.3.0) with custom theme tokens & Google Fonts (`Playfair Display`, `Inter`, `JetBrains Mono`)
* **Database & ORM**: [Drizzle ORM](https://orm.drizzle.team/) (`drizzle-orm` v0.45.2 & `drizzle-kit` v0.31.10)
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
│   │   ├── server/          # Drizzle ORM database client & table schemas
│   │   └── products.js      # Curated lighting products dataset
│   └── routes/              # SvelteKit pages & layouts
│       ├── +layout.svelte   # Glassmorphic header & navigation
│       └── +page.svelte     # Homepage & featured product catalog
├── fearutures.md            # Feature roadmap & specs
├── Process.md               # Tooling & architecture notes
├── PROJECT_STATUS.md        # Detailed status snapshot
├── package.json             # Project dependencies & scripts
└── vite.config.ts           # Vite plugin configuration
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+) or [Bun](https://bun.sh/) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/James-jnr/Lighting-shop.git
   cd Lighting-shop
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## ⚙️ Available Scripts

| Script | Action |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run check` | Runs Svelte & TypeScript type checks |
| `npm run build` | Builds the app for production |
| `npm run preview` | Previews the production build locally |

---

## 🗺️ Roadmap & Upcoming Features

- [ ] **Database Setup**: Configure Drizzle ORM schemas and database connection.
- [ ] **Catalog Navigation**: Add pages for `/products`, `/products/[id]`, `/collections`, `/about`, and `/cart`.
- [ ] **Search & Filtering**: Search bar, category filter pills, and grid/list view toggles.
- [ ] **Authentication**: User account management with Lucia Auth.
- [ ] **Shopping Cart & Checkout**: Interactive client state & order summary computation.
