<!--
  src/routes/admin/+layout.svelte
  Admin Atelier Shell — Styled per DESIGN_GUIDELINES.md (Cream Canvas Light Theme)
-->
<script lang="ts">
  import type { LayoutData } from './$types';
  import { page } from '$app/state';

  let { data, children }: { data: LayoutData; children: any } = $props();
</script>

<div class="admin-shell">
  <header class="admin-header">
    <div class="header-inner">
      <div class="brand-group">
        <a href="/admin" class="brand-link">
          <span class="brand-logo">Lūmen<span>°</span></span>
          <span class="admin-badge">Admin Atelier</span>
        </a>
      </div>

      <nav class="admin-nav" aria-label="Admin Navigation">
        <a href="/admin" class="nav-link" class:active={page.url.pathname === '/admin'}>
          Dashboard
        </a>
        <a href="/products" class="nav-link" target="_blank" rel="noopener noreferrer">
          View Store ↗
        </a>
      </nav>

      <div class="user-meta">
        <div class="user-pill">
          <span class="role-tag">Admin</span>
          <span class="user-email">{data.user.email}</span>
        </div>

        <form method="POST" action="/logout">
          <button type="submit" class="logout-btn">Logout</button>
        </form>
      </div>
    </div>
  </header>

  <main class="admin-main">
    {@render children()}
  </main>
</div>

<style>
  :global(body) {
    background-color: var(--background, #f9f3e6);
    color: var(--foreground, #221812);
    font-family: var(--font-sans, 'Inter', sans-serif);
    margin: 0;
  }

  .admin-shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: var(--background, #f9f3e6);
  }

  .admin-header {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(249, 243, 230, 0.9);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(34, 24, 18, 0.12);
  }

  .header-inner {
    max-width: 1360px;
    margin: 0 auto;
    padding: 0 24px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .brand-group {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .brand-link {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: inherit;
  }

  .brand-logo {
    font-family: var(--font-display, 'Playfair Display', serif);
    font-style: italic;
    font-weight: 700;
    font-size: 1.5rem;
    color: var(--foreground, #221812);
    letter-spacing: -0.02em;
  }

  .brand-logo span {
    color: var(--accent, #f6922e);
  }

  .admin-badge {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    background: rgba(246, 146, 46, 0.15);
    color: #c05c00;
    border: 1px solid rgba(246, 146, 46, 0.4);
    padding: 2px 8px;
    border-radius: 4px;
  }

  .admin-nav {
    display: flex;
    align-items: center;
    gap: 24px;
  }

  .nav-link {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted-foreground, #625245);
    text-decoration: none;
    transition: color 150ms ease;
  }

  .nav-link:hover, .nav-link.active {
    color: var(--foreground, #221812);
  }

  .user-meta {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .user-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--secondary, #ece3d6);
    border: 1px solid rgba(34, 24, 18, 0.12);
    padding: 4px 10px;
    border-radius: 20px;
  }

  .role-tag {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.625rem;
    font-weight: 600;
    text-transform: uppercase;
    color: #c05c00;
  }

  .user-email {
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.75rem;
    color: var(--foreground, #221812);
  }

  .logout-btn {
    background: transparent;
    border: 1px solid rgba(34, 24, 18, 0.25);
    color: var(--foreground, #221812);
    font-family: var(--font-mono, 'JetBrains Mono', monospace);
    font-size: 0.6875rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 6px 14px;
    cursor: pointer;
    transition: all 150ms ease;
  }

  .logout-btn:hover {
    background: var(--foreground, #221812);
    color: var(--background, #f9f3e6);
  }

  .admin-main {
    flex: 1;
    max-width: 1360px;
    width: 100%;
    margin: 0 auto;
    padding: 32px 24px 64px;
    box-sizing: border-box;
  }
</style>
