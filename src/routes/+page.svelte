<!--
  src/routes/+page.svelte
  Home page. Replaces the old root route — the products page has moved to
  src/routes/products/+page.svelte (see that file's comment header).
-->
<svelte:head>
  <title>Lūmen — Sculptural Light, Made by Hand</title>
</svelte:head>

<section class="hero">
  <p class="eyebrow">Lūmen</p>
  <h1>Light, shaped by hand.</h1>
  <p class="subhead">
    Sculptural lighting designed to hold shadow and warmth in equal measure —
    each piece crafted to bring atmosphere, not just illumination, into a room.
  </p>

  <div class="actions">
    <a href="/products" class="btn-primary">Explore the Catalog</a>
    <a href="/login" class="btn-secondary">Log In</a>
  </div>
</section>

<style>
  .hero {
    max-width: 1280px;
    margin: 0 auto;
    padding: var(--space-4xl) var(--space-lg);
    text-align: left;
    background: var(--background);
    color: var(--foreground);
  }

  .eyebrow {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: var(--muted-foreground);
    margin-bottom: var(--space-md);
  }

  h1 {
    font-family: var(--font-display);
    font-style: italic;
    font-weight: 700;
    font-size: 6rem;
    line-height: 0.9;
    letter-spacing: -0.02em;
    margin-bottom: var(--space-lg);
  }

  .subhead {
    font-family: var(--font-body);
    font-size: 1.125rem;
    line-height: 1.6;
    color: var(--muted-foreground);
    max-width: 40ch;
    margin-bottom: var(--space-xl);
  }

  .actions {
    display: flex;
    gap: var(--space-md);
    flex-wrap: wrap;
  }

  .btn-primary,
  .btn-secondary {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 12px 32px;
    text-decoration: none;
    transition: all 300ms ease;
  }

  .btn-primary {
    background: var(--primary);
    color: var(--background);
    border: 1px solid var(--primary);
  }

  .btn-primary:hover {
    opacity: 0.9;
  }

  .btn-secondary {
    background: transparent;
    color: var(--foreground);
    border: 1px solid var(--foreground);
  }

  .btn-secondary:hover {
    background: var(--foreground);
    color: var(--background);
  }

  @media (max-width: 768px) {
    h1 {
      font-size: 2.75rem;
    }
  }
</style>