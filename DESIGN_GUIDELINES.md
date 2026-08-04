# Lūmen Design Guidelines

A comprehensive reference for maintaining visual consistency, accessibility, and user experience across the Lūmen lighting e-commerce website built with **SvelteKit 2** & **Svelte 5**.

*Last revised: consolidated review pass — corrected color values, added missing tokens, hierarchy process, and depth/elevation rules.*

---

## 1. Brand Identity

### 1.1 Logo Usage

**Primary Logo: "Lūmen" wordmark**

- **Usage:** The wordmark appears in the top-left of every page in `src/routes/+layout.svelte`, in the footer, and on transactional emails.
- **Minimum size:** 96 px wide on desktop, 72 px wide on mobile.
- **Clear space:** Maintain a clear space around the logo equal to the height of the "L" character on all sides.
- **Acceptable variations:**
  - Full wordmark: "Lūmen" (default)
  - Short form: "Lūmen" without tagline
- **Incorrect usage:**
  - Do not stretch, rotate, or distort the wordmark.
  - Do not change the letter spacing.
  - Do not place the logo over busy photography without sufficient contrast.
  - Do not use all-caps "LŪMEN"; the macron over the "u" is part of the identity and must remain.

### 1.2 Color Palette

Colors are defined as CSS custom properties in `src/app.css` (imported globally via `src/routes/+layout.svelte`). Use the semantic token names in code, not hard-coded values.

#### Primary Colors

| Token | Name | Hex | RGB | CMYK | Usage |
|-------|------|-----|-----|------|-------|
| `--foreground` | Espresso Ink | `#221812` | `RGB(34, 24, 18)` | `CMYK(0, 29, 47, 87)` | Headings, primary text, primary buttons, borders |
| `--primary` | Espresso Ink | `#221812` | `RGB(34, 24, 18)` | `CMYK(0, 29, 47, 87)` | Button backgrounds, active states |

#### Secondary Colors

| Token | Name | Hex | RGB | CMYK | Usage |
|-------|------|-----|-----|------|-------|
| `--accent` | Amber Glow | `#f6922e` | `RGB(246, 146, 46)` | `CMYK(0, 41, 81, 4)` | Hover accents, focus rings, highlights, CTAs on dark backgrounds |
| `--secondary` | Warm Sand | `#ece3d6` | `RGB(236, 227, 214)` | `CMYK(0, 4, 9, 8)` | Subtle backgrounds, hover states, secondary buttons |

#### Neutral Colors

| Token | Name | Hex | RGB | CMYK | Usage |
|-------|------|-----|-----|------|-------|
| `--background` | Cream Canvas | `#f9f3e6` | `RGB(249, 243, 230)` | `CMYK(0, 2, 8, 2)` | Page background, cards, popovers |
| `--muted-foreground` | Warm Gray | `#625245` | `RGB(98, 82, 69)` | `CMYK(0, 16, 30, 62)` | Secondary text, captions, metadata, footer links |
| `--border` | Espresso at 12% | `#2218121f` | — | — | Dividers, input borders, card outlines |

#### Dark Mode

When `.dark` is applied to the document root:

| Token | Name | Hex | RGB | Usage |
|-------|------|-----|-----|-------|
| `--background` | Midnight | `#020618` | `RGB(2, 6, 24)` | Page background |
| `--foreground` | Soft White | `#f8fafc` | `RGB(248, 250, 252)` | Primary text |
| `--primary` | Slate Mist | `#e2e8f0` | `RGB(226, 232, 240)` | Primary buttons, links |
| `--secondary` | Deep Slate | `#1d293d` | `RGB(29, 41, 61)` | Secondary surfaces |
| `--accent` | Deep Slate | `#1d293d` | `RGB(29, 41, 61)` | Accents, focus rings |

#### Accessibility

- All text must meet **WCAG AA** contrast ratios.
- Espresso Ink (`#221812`) on Cream Canvas (`#f9f3e6`) exceeds **AAA** for body text.
- Amber Glow (`#f6922e`) is reserved for large text, icons, and focus indicators; do not use it for small body text on light backgrounds.
- Always test dark-mode combinations with an automated contrast checker before release.
- Never rely on color alone to convey state (error, success, active); pair with text, icons, or patterns.

### 1.3 Typography

**Font Sources**

- **Display / Headings:** Playfair Display (Google Fonts) — italic, weights 600–700.
- **Body / UI:** Inter (Google Fonts) — weights 400–500.
- **Monospace / Labels:** JetBrains Mono (Google Fonts) — weight 400.

Loaded via `src/app.css` or `src/app.html`:

```html
https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&family=Playfair+Display:ital,wght@1,600;1,700&display=swap
```

**Headings**

| Level | Font | Size (desktop) | Weight | Line Height | Letter Spacing | Usage |
|-------|------|----------------|--------|-------------|----------------|-------|
| H1 | Playfair Display Italic | `6rem` / 96 px | 700 | 0.9 | `-0.02em` | Hero headline |
| H2 | Playfair Display Italic | `2.25rem` / 36 px | 600 | 1.1 | `-0.01em` | Section titles |
| H3 | Inter | `1.125rem` / 18 px | 500 | 1.3 | `-0.01em` | Product names, card titles |
| H4 | Inter | `1rem` / 16 px | 500 | 1.4 | `0` | Footer headings, small labels |

> **Note on tag sizing:** the sizes above are sitewide defaults, not absolute rules. Visual hierarchy should follow context, not tag name — a product card's H3 may occasionally need to read larger than a nearby H2 if the layout demands it. Treat exceptions as deliberate decisions (see §3.6), not defaults, and keep the semantic tag order correct regardless of visual size (see §5.3).

**Body Text**

- **Font:** Inter
- **Size:** `1rem` / 16 px
- **Weight:** 400
- **Line height:** 1.6
- **Letter spacing:** 0

**Monospace / Meta Labels**

- **Font:** JetBrains Mono
- **Size:** `0.625rem`–`0.75rem` / 10–12 px
- **Weight:** 400
- **Line height:** 1.4
- **Letter spacing:** `0.1em`–`0.2em`
- **Transform:** uppercase
- **Usage:** Category tags, prices, collection metadata, footer links, button labels.

**Line Height & Spacing Relationship**

- Line height is inversely proportional to font size: smaller text needs relatively more line height for legibility. This is why body text uses `1.6` while the H1 uses `0.9`.
- Generous line height also functions as implicit vertical spacing between wrapped lines and stacked text elements. Adjust line height first before adding extra margin between text elements to compensate.

**Text Alignment**

- Body copy, paragraphs, and any text below ~18px must be left-aligned. Never use `text-align: center` for paragraph or small text — centered text is harder to scan and breaks reading rhythm.
- Centered alignment is only acceptable for short, large-scale display text (hero headlines, standalone callouts) where line length is short enough not to affect readability.

**Links**

- Default: `color: var(--foreground)` with no underline.
- Hover: underline or color shift to `var(--accent)`.
- Focus: `outline: 2px solid var(--ring)` with `outline-offset: 2px`.

---

## 2. Layout and Spacing

### 2.1 Grid System

- **Framework:** Tailwind CSS with a flexible 12-column implicit grid.
- **Max content width:** `1280px` (`max-w-7xl`).
- **Gutter width:** `32px` (`gap-8`) for desktop, `16px` (`gap-4`) for mobile.
- **Page padding:** `24px` horizontal (`px-6`) on all screen sizes.
- **Responsive breakpoints:** Tailwind defaults — `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`.

### 2.2 Spacing Scale

Use Tailwind spacing utilities based on a `4px` base unit.

| Token | Value | Tailwind | Usage |
|-------|-------|----------|-------|
| XS | 4 px | `1` | Tight inline gaps, icon margins |
| SM | 8 px | `2` | Button padding-y, small gaps |
| MD | 16 px | `4` | Card gaps, section internal spacing |
| LG | 24 px | `6` | Section padding, grid gaps |
| XL | 32 px | `8` | Major section margins |
| 2XL | 64 px | `16` | Large section separations |
| 3XL | 96 px | `24` | Hero section padding, major vertical rhythm |
| 4XL | 128 px | `32` | Full-page section breaks |

**Usage rules**

- Apply spacing only from this scale; avoid arbitrary pixel values.
- Vertical rhythm between major sections should be `96px` (`py-24`) or `128px` (`py-32`).
- Horizontal page gutters remain `24px` (`px-6`) at all breakpoints.

### 2.3 Z-Index Scale

> Added — previously only the sticky header's `z-50` was specified, leaving stacking order for dropdowns, modals, and toasts undefined.

| Layer | Value | Usage |
|-------|-------|-------|
| Base | `0` | Default page content |
| Sticky header | `50` | Header nav (see §3.3) |
| Dropdown | `100` | Select menus, filter dropdowns, popovers |
| Overlay scrim | `150` | Modal backdrop |
| Modal | `200` | Modal/dialog content |
| Toast | `300` | Notifications, always above modals |

---

## 3. UI Elements

### 3.1 Buttons

**Primary Button**

- Background: `var(--primary)` (`#221812`)
- Text: `var(--primary-foreground)` (`#f9f3e6`)
- Padding: `12px 32px`
- Border radius: `0` (sharp corners) for standalone CTAs (e.g. "Add to Cart," "Explore the Catalog"); `6px` for icon-only or toolbar utility buttons (e.g. quantity steppers, filter toggles)
- Font: JetBrains Mono, `0.75rem`, uppercase, tracking `0.1em`
- Hover: background lightens to `var(--primary) / 90%`
- Active: scale to `0.98`
- Focus: `ring-2 ring-accent`

**Secondary Button**

- Background: transparent
- Border: `1px solid var(--foreground)`
- Text: `var(--foreground)`
- Padding: `12px 32px`
- Hover: background fills with `var(--foreground)`, text inverts to `var(--background)`
- Transition duration: `300ms`

**Disabled Button**

- Opacity: `0.5`
- Cursor: `not-allowed`
- No hover transformation

**Link Button**

- Text only with underline on hover
- Font: JetBrains Mono uppercase
- Color: `var(--foreground)` or `var(--accent)` on dark backgrounds

### 3.2 Forms

**Input Fields**

- Background: transparent
- Border: bottom-only `1px solid var(--foreground) / 20%`
- Text: `var(--foreground)`
- Placeholder: `var(--muted-foreground)` / `60%`
- Focus: bottom border transitions to `var(--accent)`
- Error: bottom border `var(--destructive)` with supporting error text below in `var(--destructive)`

**Labels**

- Font: JetBrains Mono, `0.625rem`, uppercase, tracking `0.1em`
- Color: `var(--muted-foreground)`
- Positioned above the input with `8px` (`mb-2`) margin

**Dropdowns**

- Background: `var(--popover)`
- Border: `1px solid var(--border)`
- Border radius: `6px`
- Shadow: `0 10px 30px -10px color-mix(in oklab, var(--primary) 30%, transparent)`
- Z-index: `100` (see §2.3)

**Checkboxes & Radio Buttons**

- Use native controls styled with `accent-color: var(--accent)`.
- Minimum touch target: `24px × 24px`.

### 3.3 Navigation

**Header Navigation**

- Implemented in `src/routes/+layout.svelte`
- Position: sticky top, `z-index: 50`
- Background: `var(--background) / 80%` with `backdrop-blur-md`
- Border bottom: `1px solid var(--border)`
- Height: `64px`
- Layout: logo left, primary links center-left, account/cart right
- Links: uppercase, tracking `0.1em`, `var(--foreground) / 60%`; hover to `var(--foreground)`
- Active link: `var(--foreground)` with no underline

**Footer Navigation**

- Implemented in `src/routes/+layout.svelte`
- Background: `var(--background)`
- Top border: `1px solid var(--border)`
- Padding: `80px` top, `24px` bottom
- Link style: JetBrains Mono uppercase, `var(--foreground)`; hover to `var(--accent)`

**Breadcrumbs**

- Font: JetBrains Mono, `0.625rem`, uppercase
- Separator: `/`
- Current page: `var(--muted-foreground)`

### 3.4 Modals & Overlays

**Modal Structure**

- Scrim: `var(--foreground) / 30%` with `backdrop-blur-sm`, `z-index: 150`
- Container: `var(--background)`, `1px solid var(--border)`, `6px` radius, `z-index: 200`
- Max width: `512px` for confirmations, `896px` for product quick-view
- Padding: `24px`–`32px`
- Close button: top-right, `24px` icon, hover `var(--accent)`

**Content Layout**

- Title: H3 or H4
- Body: body text with `16px` line height
- Actions: right-aligned, primary action last

### 3.5 Icons

- **Icon Library:** `lucide-svelte` (configured for Svelte 5 / `shadcn-svelte`).
- **Default sizes:**
  - UI controls: `16px` (`size-4`)
  - Navigation: `20px`–`24px`
  - Feature highlights: `32px`
- **Color:** inherit from parent text color; use `var(--accent)` for emphasis only.
- **Default style:** outlined, single-weight. Filled icons may be used within a section to indicate an active/selected state (e.g. a filled heart for "favorited"), but don't mix filled and outlined styles for the same semantic purpose within one page section.

### 3.6 Establishing Visual Hierarchy

> Added — a repeatable process for deciding what to emphasize on a new page or component, since tokens alone don't dictate hierarchy decisions.

When designing or reviewing a new page or component, follow this order:

1. **Identify the single primary action or piece of information** on the page (e.g., product title, "Add to Cart," a form's submit button). Only one primary focus per view.
2. **De-emphasize competing elements first** — reduce secondary text to `var(--muted-foreground)` before increasing the primary element's weight or size. Subtracting emphasis from secondary content is usually more effective than adding emphasis to primary content.
3. **Escalate emphasis in this order** if step 2 isn't enough: color contrast → font weight → font size → spacing. Make the smallest change that achieves clear hierarchy; avoid changing all four at once.
4. **Zoom out and check scannability.** The primary element should be identifiable within 1–2 seconds without reading body text. If it isn't, repeat step 3.

### 3.7 Depth & Elevation

> Added — clarifies when shadows/gradients are appropriate versus the default flat aesthetic.

The base Lūmen aesthetic is flat and minimal by default. Shadows, gradients, and elevation are used deliberately, not decoratively:

- **Shadows:** reserved for elements that float above content — modals, dropdowns, popovers (see §3.2, §3.4). Don't add shadows to static in-flow elements like product cards unless they're interactive (hoverable/draggable).
- **Gradients:** a subtle gradient may replace a solid `--accent` fill on hero CTAs or featured product highlights to add warmth, consistent with the Amber Glow atmosphere. Never use on body text backgrounds or large surfaces where it could reduce text contrast.
- **Elevation implies interactivity.** If something has a shadow or lifted appearance, it should be clickable or hoverable. Don't apply elevation styling to purely decorative elements — it misleads users into expecting an interaction.

### 3.8 Loading & Empty States

> Added — previously undocumented, but standard for an e-commerce product catalog.

**Loading states**

- Use skeleton placeholders (matching the shape/size of the final content) for product grids, cards, and images while data loads. Background: `var(--secondary)` with a subtle shimmer animation.
- Avoid spinners for content that has a predictable shape (product cards, text blocks); reserve spinners for indeterminate actions (form submission, checkout processing).

**Empty states**

- Empty cart, no search results, and empty wishlist states must include: a short, warm explanatory line (see §6.1 voice), and one clear next action (e.g., "Browse the Catalog").
- Avoid bare "No results found" with no path forward.

**Error / 404 pages**

- Follow the same brand voice as other error messaging (§6.2): explain what happened, offer a way back (link to homepage or catalog), avoid technical jargon.

---

## 4. Imagery and Media

### 4.1 Photography Style

- **Style:** Sculptural, atmospheric, and minimal.
- **Lighting:** Low-key, dramatic lighting that shows the product form and glow.
- **Backgrounds:** Muted architectural surfaces — concrete, plaster, warm interiors.
- **Color treatment:** Warm, slightly desaturated tones that harmonize with the cream palette.
- **Product framing:** Centered or slightly off-center; generous negative space.
- **Avoid:** cluttered lifestyle scenes, harsh direct flash, neon or unrelated colors.

### 4.2 Illustrations

- Not used as a primary visual language.
- If needed, prefer simple line drawings or single-weight monoline icons in `var(--foreground)`.

### 4.3 Videos

- **Aspect ratios:** `16:9` for hero/atelier stories, `1:1` or `4:5` for product loops.
- **Autoplay:** Allowed only when muted and below the fold or as a subtle ambient background.
- **Controls:** Native HTML5 controls, styled minimally if custom controls are required.
- **Accessibility:** Provide captions for narrative video and a pause control.

---

## 5. Accessibility & Svelte Architecture

### 5.1 Color Contrast

- All text and interactive elements must meet **WCAG AA** (4.5:1 for normal text, 3:1 for large text).
- Verify combinations with a contrast checker during design review.
- Never rely on color alone to convey state; pair with text, icons, or patterns.

### 5.2 Keyboard Navigation

- All interactive elements — links, buttons, form fields, product cards — must be focusable and operable with a keyboard.
- Visible focus indicator: `2px solid var(--ring)` with `2px` offset.
- Tab order follows visual order.
- Modal traps focus while open; `Esc` closes the modal.

### 5.3 Svelte 5 Component & Page Structure

Use the following layout structure in SvelteKit:

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  let { children } = $props();
  import '../app.css';
</script>

<div class="min-h-screen bg-background text-foreground">
  <header>
    <nav aria-label="Main Navigation">…</nav>
  </header>

  <main>
    {@render children()}
  </main>

  <footer>…</footer>
</div>
```

```svelte
<!-- src/routes/+page.svelte or component -->
<article class="product-card">
  <!-- Content -->
</article>
```

- One `<h1>` per page.
- Product cards use `<article>`.
- Navigation uses `<nav>` with an `aria-label`.

**Contextual heading sizing component**

Since heading *visual size* may need to deviate from tag defaults for hierarchy reasons (§1.3, §3.6) while the *semantic tag* must stay correct for accessibility, encode this as a reusable component with a separate `size` prop rather than hardcoding classes per instance:

```svelte
<!-- src/lib/components/Heading.svelte -->
<script lang="ts">
  let { level = 2, size = null, children } = $props();
</script>

<svelte:element
  this={`h${level}`}
  class={size ? `text-${size}` : undefined}
>
  {@render children()}
</svelte:element>
```

This keeps `<h1>`–`<h4>` semantically correct and in document order, while letting visual size flex per context — satisfying both the accessibility rule below and the contextual-hierarchy principle in §1.3/§3.6.

### 5.4 ARIA Roles

- Cart button: `aria-label="Open cart"`
- Product grid: `role="list"` with items as `role="listitem"`
- Filters: `aria-pressed` for active filter buttons
- Modals: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to the title

### 5.5 Responsive Design

| Breakpoint | Behavior |
|------------|----------|
| `< 768px` | Single-column product grid, stacked footer, hamburger menu, full-width hero image |
| `768px–1024px` | Two-column product grid, condensed navigation |
| `≥ 1024px` | Three-column product grid, full horizontal navigation, max-width `1280px` container |

- Touch targets must be at least `44px × 44px`.
- Images use `srcset` or responsive `img` with `loading="lazy"` below the fold.

---

## 6. Tone of Voice & Formatting

### 6.1 Brand Voice

- **Atmospheric:** Write about light as an experience, not just a specification.
- **Refined:** Confident and minimal; avoid hype or hard-sell language.
- **Craft-focused:** Highlight materials, process, and the human hand behind each object.
- **Welcoming:** Polite, clear, and helpful — especially in checkout, support, and empty-state copy.

### 6.2 Wording & Formatting Guidelines

- Use sentence case for headings and body text; reserve uppercase for monospace labels and navigation.
- Prefer "object" or "piece" over "fixture" or "luminaire" in customer-facing copy.
- **Price Formatting:** All prices are formatted as `KSh 54,000` (symbol prefix, comma thousands separator, no decimals for whole amounts) using `Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES' })`. This is the single canonical format — do not use the `54,000 KES` suffix style anywhere in the product.
- Button labels: short, action-oriented — "Explore the Catalog", "Add to Cart", "Join".
- Error messages: explain what happened and how to fix it — e.g., "Enter a valid email address."
- Avoid: exclamation marks in excess, all-caps body copy, and vague placeholder text like "Click here."

---

## Living Document

These guidelines should be reviewed and updated whenever new pages, components, or brand materials are introduced. All design decisions should prioritize clarity, accessibility, and the Lūmen commitment to sculptural, atmosphere-defining light.