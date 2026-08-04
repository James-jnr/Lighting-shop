# Styling — Global Variables Setup

Reference for how Lūmen's design tokens (colors, spacing, typography) are implemented as global CSS variables, wired into Tailwind, and used across the SvelteKit app. Pairs with `lumen-design-guidelines.md`, which documents *what* the values mean; this file documents *how* they're set up in code.

---

## 1. Define the variables in `src/app.css`

```css
:root {
  /* Primary */
  --foreground: #221812;
  --primary: #221812;

  /* Secondary */
  --accent: #f6922e;
  --secondary: #ece3d6;

  /* Neutral */
  --background: #f9f3e6;
  --muted-foreground: #625245;
  --border: #2218121f;

  /* Spacing scale (4px base) */
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 4rem;     /* 64px */
  --space-3xl: 6rem;     /* 96px */
  --space-4xl: 8rem;     /* 128px */

  /* Typography */
  --font-display: 'Playfair Display', serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
}

.dark {
  --background: #020618;
  --foreground: #f8fafc;
  --primary: #e2e8f0;
  --secondary: #1d293d;
  --accent: #1d293d;
}
```

Because `.dark` overrides the same variable names, every component that references `var(--background)`, `var(--foreground)`, etc. automatically re-themes — no per-component dark-mode logic needed.

---

## 2. Wire them into Tailwind

Map the CSS variables to Tailwind's color tokens so you can use `bg-background`, `text-foreground`, `border-border`, etc. directly in markup, instead of writing raw `var(...)` calls in class attributes:

```css
@theme {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
  --color-secondary: var(--secondary);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
}
```

This is what makes classes like `class="bg-background text-foreground"` resolve correctly — Tailwind reads your CSS variables under the hood rather than using its own default palette.

---

## 3. Import once, globally

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import '../app.css';
  let { children } = $props();
</script>
```

`app.css` is only imported in the root layout, so every route inherits the variables. Never re-import it per-page or per-component.

---

## 4. Toggling dark mode

Flip the `.dark` class on `<html>` based on app state:

```svelte
<script lang="ts">
  let isDark = $state(false);

  $effect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  });
</script>
```

`$effect` re-runs whenever `isDark` changes, keeping the DOM class in sync with app state without manual DOM manipulation elsewhere.

---

## Core Rule

Never hardcode a hex value or raw pixel spacing value inside a component. Always reference the variable:

- In CSS: `color: var(--accent);`
- In Tailwind classes: `text-accent`, `bg-background`, `p-(--space-lg)`

This is what makes a future rebrand, contrast fix, or spacing adjustment a one-line change in `app.css` instead of a find-and-replace across every component.